---
type: principe
source: synthèse (librosa/librosa, m-bain/whisperX, FFmpeg/FFmpeg, ManimCommunity/manim) + complément
url: https://librosa.org/doc/latest/
licence: —
tags: [motion, principe, rythme, audio, sync, bpm, beat, montage, timing]
---
# Rythme et sync audio

> Le son donne le tempo, l'image le rend visible. Synchroniser une animation sur la musique ou la voix, c'est **convertir du temps audio (secondes, BPM, mots) en frames**, puis **choisir quels événements montrer**. Cette note donne les conversions, les hiérarchies et les tolérances ; les outils sont [[librosa]] (musique) et [[WhisperX]] (voix).

## Quand l'utiliser
- Clips, reels, pubs musicales, lyric videos, explainers avec voix off, captions animées, logos « sound-design ».
- Dès qu'une musique est choisie : **l'audio se verrouille avant l'animation** (picture lock inversé).

## Règles clés

### Conversions de base
- Durée d'un temps : `T = 60 / BPM` s. Frames par temps : `F = fps × 60 / BPM`.
- Frame d'un événement : `frame = round(t_secondes × fps)`.

| BPM | 1 temps | à 24 fps | à 25 fps | à 30 fps | à 60 fps |
|---|---|---|---|---|---|
| 60 | 1,000 s | 24 | 25 | 30 | 60 |
| 90 | 0,667 s | 16 | 16,7 | 20 | 40 |
| 100 | 0,600 s | 14,4 | 15 | 18 | 36 |
| 120 | 0,500 s | 12 | 12,5 | 15 | 30 |
| 128 | 0,469 s | 11,25 | 11,7 | 14,06 | 28,1 |
| 140 | 0,429 s | 10,3 | 10,7 | 12,9 | 25,7 |

Les tempos « non ronds » (128 BPM à 30 fps) **dérivent** si l'on arrondit la durée d'un temps et qu'on l'additionne : toujours calculer chaque beat depuis son timestamp absolu (`round(n × T × fps)`), jamais `n × round(T × fps)`. (complément)

### Hiérarchie musicale → hiérarchie visuelle (complément)
| Niveau audio | Fréquence | Ce qu'on anime |
|---|---|---|
| Section (intro, couplet, drop) | 8–30 s | changement de scène, palette, layout |
| Mesure / downbeat (4 temps) | ~2 s à 120 BPM | coupe, nouveau plan, gros mouvement |
| Temps (beat) | 0,5 s à 120 BPM | pulse d'échelle, flash, apparition |
| Contretemps / onsets (charley, snare) | < 0,25 s | micro-détails (particules, jitter), **avec parcimonie** |
| Énergie continue (RMS) | chaque frame | intensité : glow, taille, vitesse, blur |

Règle : un seul niveau « dominant » à la fois ; animer chaque onset rend l'image épileptique et illisible.

### Placement fin et tolérances (complément)
- L'œil pardonne mieux une image **légèrement en avance** que **en retard** sur le son (fenêtre de détectabilité ITU-R BT.1359 ≈ +45 ms audio en avance / −125 ms audio en retard). En pratique : le **pic** visuel (impact, apex du scale, flash) sur la frame du beat, ou **1 frame avant** ; l'anticipation commence 2–6 frames avant.
- Un « hit » visuel = attaque rapide (1–3 frames, `ease-out` fort) + relâche plus lente (6–12 frames). Voir [[Easing]] et [[12 principes de l'animation]] (anticipation, follow-through).
- Pulse d'échelle sur beat : 100 % → 104–110 % → 100 % ; au-delà, réservé aux drops.
- Coupes : couper **sur** le beat (ou le downbeat) ; une coupe hors temps se remarque.
- Voix off : faire apparaître le mot clé **au moment où il est prononcé** (start WhisperX), le garder au moins 0,3–0,5 s ; captions : 1–3 mots par « page » en vertical, 2 lignes max en 16:9.
- Respiration : laisser 0,5–1 s de calme avant un drop/une révélation importante pour que l'impact compte (contraste, cf. [[Timing et durées]]).

### Sources de vérité temporelle
- Musique → `beat_track`, `onset_detect`, `rms` ([[librosa]]).
- Voix → `segments[].words[].start/end` ([[WhisperX]]).
- Toujours analyser **le même fichier audio** que celui monté/rendu (WAV), sinon décalage (padding MP3, rééchantillonnage). Extraire avec [[FFmpeg]].

## Patterns / Code

### Beat → frame sans dérive
```python
fps, bpm, first_beat = 30, 128, 0.42            # first_beat : 1er beat détecté (s)
beat_frames = [round((first_beat + n * 60 / bpm) * fps) for n in range(64)]
# mieux : utiliser directement les timestamps détectés (tempo réel, pas idéal)
```

### Pulse paramétrique (pseudo-code, n'importe quel moteur)
```
for chaque beat b (en frames):
    scale(t) = 1 + A * env((t - b) / D)   # A = 0.06, D = 10 frames
    env(x) = 0 si x<0 ; (1-x)^3 si 0<=x<1 ; 0 sinon   # attaque instantanée, decay ease-out
```
Remotion : `interpolate(frame, [b, b+2, b+10], [1, 1.08, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})`. Manim : `self.wait(t_beat - self.time)` puis `self.play(mob.animate.scale(1.08), rate_func=there_and_back, run_time=0.3)`.

## Pièges à éviter
- Confondre frames d'analyse audio (librosa ~23 ms) et frames vidéo.
- Arrondir la durée d'un temps puis la cumuler → dérive de plusieurs frames en 30 s.
- Tempo détecté au double/à la moitié (70 ↔ 140 BPM) : vérifier à l'oreille avec un click track.
- Fps de rendu ≠ fps de l'analyse/du calage (24 vs 30) : tout recalculer depuis les secondes.
- Sync parfaite mais rien ne « respire » : manque de hiérarchie (tout sur chaque beat) ou d'anticipation.
- Exporter en VFR → désync progressive ; forcer CFR (`-fps_mode cfr` dans [[FFmpeg]]).

## Liens
- Principes : [[Timing et durées]], [[Easing]], [[12 principes de l'animation]], [[Typographie animée]]
- Outils : [[librosa]], [[WhisperX]], [[FFmpeg]], [[Remotion]], [[Manim]], [[After Effects]], [[GSAP]]
- Workflows : [[Sync animation sur la musique (pipeline librosa)]], [[Sous-titres mot à mot (pipeline WhisperX)]], [[Pipeline - Audio vers vidéo synchronisée]]

## 💎 À retenir
- `frames/temps = fps × 60 / BPM` (120 BPM @30 fps = 15 frames) ; calculer chaque beat depuis son timestamp absolu.
- Hiérarchie : sections → scènes, downbeats → coupes, beats → pulses, onsets → détails, RMS → intensité.
- Pic visuel sur la frame du beat ou 1 frame avant ; jamais après.
- Attaque 1–3 frames, relâche 6–12 frames ; pulse 4–10 %.
- Même fichier WAV pour l'analyse et le rendu, export en CFR.
