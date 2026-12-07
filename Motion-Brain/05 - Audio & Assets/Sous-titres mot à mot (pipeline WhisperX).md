---
type: workflow
source: m-bain/whisperX
url: https://github.com/m-bain/whisperX
licence: BSD-2-Clause
tags: [motion, sous-titres, captions, whisperx, karaoke, ass, remotion, typographie, reels]
---
# Sous-titres mot à mot (pipeline WhisperX)

> Recette : **voix → JSON WhisperX (mots horodatés) → « pages » de 1–4 mots → captions animées** (highlight du mot courant, pop-in, couleur par locuteur), rendues soit en **ASS** incrusté par [[FFmpeg]], soit en composant [[Remotion]].

## Quand l'utiliser
- Reels / TikTok / Shorts (captions centrées, 1–3 mots, mot actif surligné).
- Interviews multi-locuteurs (couleur par `speaker`).
- Kinetic typography calée sur une voix off.

## Règles clés
### Typographie (complément, conventions réseaux)
- Vertical 1080×1920 : 1–3 mots par page, police grasse 60–90 px, centrée dans le **tiers inférieur-milieu** (y ≈ 60–70 % de la hauteur), hors des zones d'UI des plateformes (bas ~20 %, droite ~15 %).
- 16:9 : 2 lignes max, ≤ 42 caractères/ligne, 15–20 caractères/s de lecture.
- Durée minimale d'affichage d'une page ≈ 0,7–1 s ; d'un mot isolé ≈ 0,3 s.
- Mot actif : changement de couleur (ex. jaune `#FFE600`) et/ou scale 1 → 1,1 en 2–3 frames ; les autres mots à 100 %, opacité 0,7–1.
- Entrée de page : pop (scale 0,8 → 1, `ease-out-back`, 6–8 frames) ou slide-up 10–20 px + fade, 4–6 frames.

### Règles de découpe en pages
1. Nouvelle page si : ponctuation forte (`. ! ?`), pause > 0,4 s entre deux mots, changement de `speaker`, ou nombre max de mots/caractères atteint.
2. Une page dure de `start(premier mot)` à `start(premier mot de la page suivante)` (pas de trou) sauf longue pause.
3. Combler les mots **sans timing** (nombres, symboles) avant tout.

## Patterns / Code

### 1. Transcrire
```bash
ffmpeg -i video.mp4 -vn -ac 1 -ar 16000 voix.wav
whisperx voix.wav --model large-v3 --language fr -f json -o out/ --suppress_numerals
# multi-locuteurs : + --diarize --hf_token $HF_TOKEN --min_speakers 2 --max_speakers 2
```

### 2. Pages + export JSON (pour Remotion) et ASS (pour FFmpeg)
```python
import json, re
data = json.load(open("out/voix.json"))
words = []
for s in data["segments"]:
    for w in s.get("words", []):
        w["word"] = w["word"].strip()
        w["_seg"] = (s["start"], s["end"])
        words.append(w)

# combler les mots non alignés (nombres, %, €) : répartir chaque série de mots
# sans timing entre la fin du mot aligné précédent et le début du suivant
i = 0
while i < len(words):
    if "start" in words[i] and "end" in words[i]:
        i += 1; continue
    j = i
    while j < len(words) and not ("start" in words[j] and "end" in words[j]): j += 1
    seg0, seg1 = words[i]["_seg"]
    t0 = max(words[i-1]["end"], seg0) if i else seg0
    t1 = words[j]["start"] if j < len(words) else max(seg1, t0 + 0.3 * (j - i))
    t1 = min(max(t1, t0 + 0.05 * (j - i)), t0 + 0.6 * (j - i))     # 0,05–0,6 s par mot
    step = (t1 - t0) / (j - i)
    for k in range(i, j):
        words[k]["start"] = round(t0 + step * (k - i), 3)
        words[k]["end"] = round(t0 + step * (k - i + 1), 3)
    i = j

MAX_WORDS, MAX_CHARS, GAP = 3, 18, 0.4
pages, cur = [], []
for w in words:
    prev = cur[-1] if cur else None
    brk = prev and (
        len(cur) >= MAX_WORDS
        or len(" ".join(x["word"] for x in cur + [w])) > MAX_CHARS
        or w["start"] - prev["end"] > GAP
        or w.get("speaker") != prev.get("speaker")
        or re.search(r"[.!?…]$", prev["word"]))
    if brk: pages.append(cur); cur = []
    cur.append(w)
if cur: pages.append(cur)

json.dump([{"start": p[0]["start"], "end": p[-1]["end"], "speaker": p[0].get("speaker"),
            "words": [{"t": w["word"], "s": w["start"], "e": w["end"]} for w in p]}
           for p in pages], open("captions.json", "w"), ensure_ascii=False)

# ---- SRT (une entrée par page)
def ts_srt(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
open("captions.srt", "w").write("".join(
    f"{n}\n{ts_srt(p[0]['start'])} --> {ts_srt(p[-1]['end'])}\n{' '.join(w['word'] for w in p)}\n\n"
    for n, p in enumerate(pages, 1)))

# ---- ASS karaoké : \k = durée en centisecondes, couleur Secondary → Primary au passage
def ts(t):
    cs = round(t * 100)
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"
head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Montserrat,84,&H0000E6FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,6,0,2,60,60,620,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
lines = []
for p in pages:
    txt = ""
    for k, w in enumerate(p):
        # durée \k = jusqu'au début du mot suivant (les \k s'enchaînent sans trou depuis le début de la ligne)
        nxt = p[k + 1]["start"] if k + 1 < len(p) else w["end"]
        txt += f"{{\\k{max(1, round((nxt - w['start']) * 100))}}}{w['word']} "
    lines.append(f"Dialogue: 0,{ts(p[0]['start'])},{ts(p[-1]['end'])},Cap,,0,0,0,,{{\\fad(60,0)}}{txt.strip()}")
open("captions.ass", "w").write(head + "\n".join(lines) + "\n")
```
Couleurs ASS en `&HAABBGGRR` : `&H0000E6FF` = jaune (R=FF, G=E6, B=00), opaque. `\k` remplit le mot avec PrimaryColour (jaune) au moment où il est prononcé ; les mots à venir sont en SecondaryColour (blanc) et les mots **déjà dits restent jaunes** (remplissage cumulatif, pas « mot courant seul » — pour ça, utiliser le composant Remotion). (complément : syntaxe ASS/libass.)

Points vérifiés au rendu (libass 0.17) :
- Les `\k` s'enchaînent **sans trou** depuis le début de la ligne : la durée de chaque mot doit donc aller jusqu'au **début du mot suivant** (pas `end − start`), sinon les mots s'allument en avance dès qu'il y a une pause dans la page (0,3 s d'avance constaté avec l'ancienne formule).
- Mots sans timing : une **série** (« 30 », « % ») est répartie entre le mot aligné précédent et le suivant (0,05–0,6 s par mot) ; en tête de segment on part du `start` du segment.
- Horodatage en centisecondes entières (évite `0:00:60.00` à 59,996 s).
- `captions.srt` (une entrée par page) est accepté par `ffmpeg -vf subtitles=captions.srt`.

### 3a. Incruster avec FFmpeg
```bash
ffmpeg -i video.mp4 -vf "ass=captions.ass" -c:a copy video_captions.mp4
```
(Police installée ou `ass=captions.ass:fontsdir=./fonts`.)

### 3b. Composant Remotion
```tsx
import caps from './captions.json';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';

export const Captions: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / fps;
  // la page reste jusqu'à la suivante, mais au plus 0,5 s après son dernier mot (sinon elle traîne pendant les longues pauses)
  const page = caps.find((p, i) => t >= p.start && t < Math.min(caps[i + 1]?.start ?? Infinity, p.end + 0.5));
  if (!page) return null;
  const pop = spring({frame: frame - Math.round(page.start * fps), fps, config: {damping: 12, stiffness: 200}});
  return (
    <div style={{position: 'absolute', top: '62%', width: '100%', textAlign: 'center',
                 transform: `scale(${0.8 + 0.2 * pop})`, fontSize: 84, fontWeight: 900}}>
      {page.words.map((w, i) => {
        const active = t >= w.s && t < w.e + 0.05;
        return <span key={i} style={{color: active ? '#FFE600' : '#fff', margin: '0 0.15em',
                display: 'inline-block', transform: `scale(${active ? 1.1 : 1})`}}>{w.t}</span>;
      })}
    </div>
  );
};
```

### Variante sans code : SRT avec mot souligné
`whisperx voix.wav --language fr -f srt --highlight_words True --max_line_width 42 --max_line_count 2` → SRT où le mot courant est entouré de `<u>…</u>`.

## Pièges à éviter
- Mots sans `start` (nombres, `%`, `€`) → `KeyError` si non traités. `--suppress_numerals` les fait écrire en lettres. Le script ci-dessus les comble (y compris plusieurs à la suite, en début ou en fin de transcription).
- Diarization approximative : relire les changements de locuteur, sinon les pages se coupent au mauvais endroit.
- Le texte Whisper peut contenir des espaces en tête (`" Bonjour"`) : `strip()` avant affichage.
- Ponctuation collée au mot (`tous.`) : la garder ou la retirer de façon cohérente pour le style.
- Le bord de l'écran vertical est masqué par l'UI des apps : garder une marge de sécurité.
- `fontsdir` / police manquante → libass remplace silencieusement par une autre police (vérifié : `Montserrat` absente → rendu sans erreur dans une autre police).
- La découpe à `MAX_WORDS` peut séparer un nombre de son unité (« 30 » / « % ») : relire les pages, ou fusionner ces jetons avant la découpe.
- Fps de la composition ≠ fps de la vidéo source : toujours raisonner en secondes.

## Liens
- Principes : [[Typographie animée]], [[Rythme et sync audio]], [[Easing]], [[Timing et durées]]
- Outils : [[WhisperX]], [[FFmpeg]], [[Remotion]], [[After Effects]]
- Workflows : [[Pipeline - Audio vers vidéo synchronisée]], [[Pipeline - Export final multi-formats avec FFmpeg]], [[Remotion - Sous-titres animés TikTok]]

## 💎 À retenir
- WhisperX JSON → pages de ≤ 3 mots (coupure sur ponctuation, pause > 0,4 s, changement de locuteur).
- Deux sorties : ASS `\k` (karaoké, incrusté par `ffmpeg -vf ass=`) ou JSON lu par un composant Remotion.
- Mot actif = couleur + scale 1,1 ; page = pop 6–8 frames.
- Toujours combler les mots non alignés avant de calculer les pages.

> ⚠️ Testé le 2026-12-07 : Python 3.13, FFmpeg 6.1.1 (libass 0.17.1), Remotion 4.0.548 — conversion testée sur un **faux JSON** au format WhisperX (3 segments, 2 locuteurs, mots sans `start`/`end` en tête, en série et en fin) : `captions.json`, `captions.srt` et `captions.ass` générés, ASS et SRT incrustés par FFmpeg sur une vidéo 1080×1920 (contrôle visuel du karaoké), composant `Captions` compilé et rendu (mot actif en jaune). Corrigé : durées `\k` (dérive en cas de pause), comblement des séries de mots non alignés (chevauchement avec le mot suivant), horodatage ASS, page Remotion qui restait affichée pendant les pauses ; ajouté : export SRT. **Non testé** : WhisperX lui-même (`whisperx …`, `--diarize`, `--highlight_words` : modèles Hugging Face non téléchargeables ici) — le format réel du JSON (clés `segments[].words[].word/start/end/speaker`) est repris de la doc, pas d'une sortie réelle.
