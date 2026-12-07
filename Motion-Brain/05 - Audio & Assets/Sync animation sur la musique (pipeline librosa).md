---
type: workflow
source: librosa/librosa
url: https://github.com/librosa/librosa
licence: ISC
tags: [motion, audio, librosa, beat, sync, remotion, manim, after-effects, json, python]
---
# Sync animation sur la musique (pipeline librosa)

> Recette complète : **musique → `beats.json` (beats, downbeats approximés, onsets, énergie par frame) → animation** dans [[Remotion]], [[Manim]] ou [[After Effects]]. Le script Python fait l'analyse une fois ; le moteur d'animation ne fait que lire des nombres.

## Quand l'utiliser
- Reels/clips où les coupes et pulses doivent tomber sur la musique.
- Templates réutilisables : changer la musique = relancer le script, l'animation suit.

## Règles clés
- Préparer un **WAV** unique (le même pour l'analyse et le rendu) : `ffmpeg -i music.mp3 -ac 1 -ar 22050 music_analysis.wav` (et garder le mix stéréo d'origine pour le rendu, **même découpe/offset**).
- Exporter tout en **secondes** + en **frames vidéo** au fps final.
- Paramètres de départ : `hop_length=512`, `start_bpm=120`, `tightness=100`, `trim=False` si la musique ne finit pas en silence.
- Hiérarchie : downbeats → coupes ; beats → pulses ; onsets filtrés → accents ; énergie → intensité continue (cf. [[Rythme et sync audio]]).

## Patterns / Code

### 1. Script d'analyse (`analyze.py`)
```python
import json, sys, numpy as np, librosa

path, FPS = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 30
y, sr = librosa.load(path, sr=22050, mono=True)
dur = len(y) / sr
HOP = 512

# beats (sur la composante percussive = plus stable)
y_perc = librosa.effects.percussive(y)
onset_env = librosa.onset.onset_strength(y=y_perc, sr=sr, hop_length=HOP)
tempo, beats = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr,
                                       hop_length=HOP, units="time", trim=False)
bpm = float(np.atleast_1d(tempo)[0])

# downbeats approximés : phase (0..3) dont les beats ont la plus forte attaque moyenne
beat_fr = librosa.time_to_frames(beats, sr=sr, hop_length=HOP)
phase = int(np.argmax([onset_env[beat_fr[p::4]].mean() if len(beat_fr[p::4]) else 0
                       for p in range(4)]))
downbeats = beats[phase::4]

# accents : onsets espacés d'au moins 150 ms, seuil relevé
onsets = librosa.onset.onset_detect(y=y, sr=sr, hop_length=HOP, units="time",
                                    backtrack=False, delta=0.2,
                                    wait=int(0.15 * sr / HOP))

# énergie : une valeur par frame vidéo, normalisée 0..1
rms = librosa.feature.rms(y=y, hop_length=HOP)[0]
t_audio = librosa.times_like(rms, sr=sr, hop_length=HOP)
t_video = np.arange(0, dur, 1 / FPS)
energy = np.interp(t_video, t_audio, rms)
energy = (energy - energy.min()) / (np.ptp(energy) + 1e-9)

to_f = lambda ts: [int(round(t * FPS)) for t in ts]
json.dump({
    "fps": FPS, "duration": dur, "durationInFrames": int(np.ceil(dur * FPS)),
    "bpm": round(bpm, 2),
    "beats": to_f(beats), "downbeats": to_f(downbeats), "accents": to_f(onsets),
    "beatsSec": [round(float(t), 4) for t in beats],
    "energy": [round(float(e), 3) for e in energy],
}, open("beats.json", "w"), indent=1)
print(f"{bpm:.1f} BPM, {len(beats)} beats, {len(onsets)} accents")
```
```bash
python analyze.py music_analysis.wav 30
```
Résultat de test (clics à 120 BPM, 20 s) : `117.5 BPM, 40 beats, 39 accents` ; `beats` = 15, 31, 45, 61, 76, 91… pour une vérité à 15, 30, 45, 60, 75, 90 → **gigue de ±1 image**, normale (résolution d'un hop = 23 ms). Le `bpm` affiché est quantifié (117,45 pour 120 réels) : il sert d'indication, pas à reconstruire une grille — voir [[librosa]] pour le BPM précis par régression sur `beatsSec`.

### 2. Vérifier à l'oreille (indispensable)
```python
clicks = librosa.clicks(times=beats, sr=sr, length=len(y))
import soundfile as sf; sf.write("check.wav", librosa.to_stereo(left=y, right=clicks).T, sr)
```
Si les clicks tombent à mi-temps → tempo ×2/÷2 : relancer avec `start_bpm` proche du bon tempo ou un `prior`.

### 3a. Consommer dans Remotion (TSX)
```tsx
import data from './beats.json';
import {useCurrentFrame, interpolate, Audio, staticFile} from 'remotion';

const lastBefore = (arr: number[], f: number) => {
  let r = -Infinity; for (const b of arr) { if (b <= f) r = b; else break; } return r;
};

export const Pulse: React.FC = () => {
  const f = useCurrentFrame();
  const since = f - lastBefore(data.beats, f);               // frames depuis le dernier beat
  const pulse = interpolate(since, [0, 2, 10], [1, 1.08, 1], {extrapolateRight: 'clamp'});
  const glow = data.energy[f] ?? 0;                          // 0..1
  return (<>
    <Audio src={staticFile('music.mp3')} />
    <div style={{transform: `scale(${pulse})`, filter: `drop-shadow(0 0 ${8 + 30 * glow}px #fff)`}}>BEAT</div>
  </>);
};
// <Composition durationInFrames={data.durationInFrames} fps={data.fps} … />
```
Coupes : un `<Sequence from={d} durationInFrames={next - d}>` par downbeat (ou toutes les 2 mesures).
L'import de `beats.json` demande `resolveJsonModule` dans `tsconfig.json` (déjà actif dans le template `create-video --blank`). `Audio` de `remotion` compile toujours en 4.0.548 ; les skills officielles récentes préfèrent `import {Audio} from '@remotion/media'` (même usage).

### 3b. Manim
```python
import json
from manim import *
data = json.load(open("beats.json"))

class BeatScene(Scene):
    def construct(self):
        self.add_sound("music.wav")
        dot = Dot(radius=0.5)
        self.add(dot)
        for t in data["beatsSec"]:
            if t - self.time > 0.15:                 # laisser la place à l'anim
                self.wait(t - 0.15 - self.time)      # anticipation 0,15 s
            self.play(dot.animate.scale(1.3), rate_func=there_and_back, run_time=0.3)
```
Rendre au même fps que celui de l'analyse (`--fps 30`). Testé : `manim -ql --fps 30 scene.py BeatScene` → MP4 de 20,1 s avec la piste audio mixée (AAC).

### 3c. After Effects (complément)
Importer les beats en **marqueurs de calque** via un script ExtendScript qui lit `beats.json` (`layer.property("Marker").setValueAtTime(t, new MarkerValue("b"))`), puis piloter avec une expression type : `n = marker.nearestKey(time).index; t = time - marker.key(n).time; t>=0 ? 100+8*Math.exp(-t*12) : 100`. Ou utiliser « Convert Audio to Keyframes » pour l'énergie (natif AE).

### 4. Rendu final
Monter **l'audio original** (pas le WAV mono d'analyse), même point de départ, CFR, puis [[Pipeline - Export final multi-formats avec FFmpeg]].

## Pièges à éviter
- Décalage constant de quelques frames : audio coupé/offset différent entre analyse et rendu, ou padding MP3. Analyser un WAV extrait du master.
- `trim=True` par défaut supprime les derniers beats si la musique ne finit pas en silence.
- Trop d'accents : monter `delta` (0,2–0,4) et `wait` (≥ 150 ms), ou ne garder que les onsets coïncidant avec des beats.
- Downbeats « approximés » : la phase heuristique peut se tromper (intro sans batterie) → vérifier et corriger à la main (décaler `phase`). Testé : temps fort marqué par un clic **plus fort de même timbre** → phase correcte ; temps fort marqué par un **kick grave** (80 Hz) parmi des clics aigus → phase fausse (l'`onset_strength` favorise les aigus). Toujours contrôler sur une vraie batterie.
- Énergie trop nerveuse : lisser (moyenne mobile 3–5 frames, ou attaque rapide/relâche lente).

## Liens
- Principes : [[Rythme et sync audio]], [[Easing]], [[Timing et durées]]
- Outils : [[librosa]], [[FFmpeg]], [[Remotion]], [[Manim]], [[After Effects]]
- Workflows : [[Pipeline - Audio vers vidéo synchronisée]], [[Pipeline - Export final multi-formats avec FFmpeg]]
- Assets : [[Banques d'assets libres]], [[Openverse API]]

## 💎 À retenir
- Un script Python → un `beats.json` (beats/downbeats/accents en frames + énergie par frame) → n'importe quel moteur lit des nombres.
- Analyser un WAV extrait du master ; rendre avec le même audio, même offset, CFR.
- Toujours écouter le click track avant d'animer (erreurs ×2/÷2).
- Pulse type : 1 → 1,08 en 2 frames → 1 en 10 frames.

> ✅ Testé le 2026-12-07 : librosa 1.0.1 (Python 3.13), Remotion 4.0.548, Manim 0.22.1, FFmpeg 6.1.1 — `analyze.py` exécuté tel quel sur un clic synthétique 120 BPM (40 beats, ±1 image à 30 fps, énergie 600 valeurs) ; click track `check.wav` écrit en stéréo ; composant `Pulse` rendu (pulse 1,04 une image après le beat) ; `BeatScene` Manim rendue avec le son. Ajouté : résultats de test, limites du BPM et de l'heuristique de downbeats. Non testé : musique réelle, script After Effects (3c).
