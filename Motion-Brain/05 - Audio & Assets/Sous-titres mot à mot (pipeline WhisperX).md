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
words = [w for s in data["segments"] for w in s.get("words", [])]

# combler les mots non alignés
for i, w in enumerate(words):
    if "start" not in w:
        w["start"] = words[i-1]["end"] if i and "end" in words[i-1] else 0.0
        nxt = next((x["start"] for x in words[i+1:] if "start" in x), w["start"] + 0.3)
        w["end"] = max(w["start"] + 0.05, nxt)

MAX_WORDS, MAX_CHARS, GAP = 3, 18, 0.4
pages, cur = [], []
for i, w in enumerate(words):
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

# ---- ASS karaoké : \k = durée en centisecondes, couleur Secondary → Primary au passage
def ts(t):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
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
    txt = "".join(f"{{\\k{max(1, round((w['end'] - w['start']) * 100))}}}{w['word']} " for w in p)
    lines.append(f"Dialogue: 0,{ts(p[0]['start'])},{ts(p[-1]['end'])},Cap,,0,0,0,,{{\\fad(60,0)}}{txt.strip()}")
open("captions.ass", "w").write(head + "\n".join(lines) + "\n")
```
Couleurs ASS en `&HAABBGGRR` : `&H0000E6FF` = jaune (R=FF, G=E6, B=00), opaque. `\k` remplit le mot avec PrimaryColour (jaune) au moment où il est prononcé ; les mots à venir sont en SecondaryColour (blanc). (complément : syntaxe ASS/libass.)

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
  const page = caps.find((p, i) => t >= p.start && t < (caps[i + 1]?.start ?? p.end + 0.5));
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
- Mots sans `start` (nombres, `%`, `€`) → `KeyError` si non traités. `--suppress_numerals` les fait écrire en lettres.
- Diarization approximative : relire les changements de locuteur, sinon les pages se coupent au mauvais endroit.
- Le texte Whisper peut contenir des espaces en tête (`" Bonjour"`) : `strip()` avant affichage.
- Ponctuation collée au mot (`tous.`) : la garder ou la retirer de façon cohérente pour le style.
- Le bord de l'écran vertical est masqué par l'UI des apps : garder une marge de sécurité.
- `fontsdir` / police manquante → libass remplace silencieusement par une autre police.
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
