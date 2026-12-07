---
type: outil
source: librosa/librosa
url: https://github.com/librosa/librosa
licence: ISC
tags: [motion, audio, python, beat-tracking, onset, tempo, bpm, analyse-musicale, sync]
---
# librosa

> Bibliothèque Python d'analyse audio/musicale : **tempo (BPM), positions des beats, onsets (attaques), énergie, spectre**. Pour le motion design : transformer une musique en **liste de timestamps et de courbes** qui pilotent cuts, pulses et animations (voir [[Sync animation sur la musique (pipeline librosa)]]).

Version lue : **1.1.0dev** (branche après la 1.0.0 « stable » d'août 2026 et la 1.0.1 de novembre 2026). Python récent (génériques PEP 695 dans le code). Version **testée** : 1.0.1 (PyPI, `pip install librosa`, Python 3.13) — toutes les signatures citées ici y sont identiques.

## Quand l'utiliser
- Caler des coupes / apparitions sur les **beats** d'une musique (clip, reel, lyric video).
- Faire « pulser » un élément sur l'**énergie** (RMS) ou les **attaques** (onset strength).
- Découper en sections (intro/refrain) pour structurer un montage.
- **Pas** pour : transcription de la voix (→ [[WhisperX]]), édition audio (→ [[FFmpeg]] / DAW).

## Règles clés

### Conventions qui piègent
- **Tous les paramètres sont nommés** (keyword-only) depuis 0.10 : `beat_track(y=y, sr=sr)`, jamais `beat_track(y, sr)`.
- `librosa.load(path)` **rééchantillonne à 22 050 Hz mono** par défaut. `sr=None` pour garder la fréquence d'origine.
- Unités : la plupart des fonctions renvoient des **frames d'analyse** (pas des images vidéo !). 1 frame = `hop_length` échantillons = 512/22050 ≈ **23,2 ms** par défaut. Convertir avec `units="time"` ou `librosa.frames_to_time(f, sr=sr, hop_length=512)`.
- `tempo` est renvoyé comme **ndarray** (même en mono) : `float(tempo[0])` ou `np.atleast_1d(tempo)[0]`.

### Fonctions clés
| Besoin | Fonction | Notes |
|---|---|---|
| Charger | `librosa.load(path, sr=22050, mono=True, offset=0, duration=None)` | `librosa.loadx("choice")` = exemples intégrés (nouveau 1.0) |
| Enveloppe d'attaques | `librosa.onset.onset_strength(y=, sr=, hop_length=512, aggregate=…)` | courbe continue « quelque chose de nouveau arrive » (spectral flux, log-dB, montées seulement) |
| Onsets | `librosa.onset.onset_detect(y=, sr=, units="time", backtrack=False)` | pic-picking ; `backtrack=True` recule au minimum d'énergie précédent (meilleur point de coupe) |
| Tempo | `librosa.feature.tempo(y=, sr=, start_bpm=120, std_bpm=1.0, ac_size=8.0, max_tempo=320, aggregate=np.mean)` | `aggregate=None` = tempo **dynamique** par frame |
| Beats | `librosa.beat.beat_track(y=, sr=, start_bpm=120, tightness=100, trim=True, bpm=None, units="frames")` | Ellis 2007 (programmation dynamique) ; renvoie `(tempo, beats)` |
| Pulse local | `librosa.beat.plp(y=, sr=, tempo_min=30, tempo_max=300)` | mieux si le tempo varie beaucoup ; maxima = beats |
| Énergie | `librosa.feature.rms(y=, frame_length=2048, hop_length=512)` | pour « pulse au volume » |
| Séparer percu/harmonie | `librosa.effects.hpss(y)` / `effects.percussive(y)` | beat tracking plus propre sur la partie percussive |
| Contrôle | `librosa.clicks(times=, sr=, length=len(y))` + `librosa.to_stereo(left=y, right=clicks)` | écouter les beats détectés |

### Paramètres de détection d'onsets (défauts calculés, `onset.py`)
`pre_max` 30 ms, `post_max` 0 ms (+1 frame), `pre_avg` 100 ms, `post_avg` 100 ms (+1), **`wait` 30 ms** (écart mini entre deux onsets), **`delta` 0,07** (seuil au-dessus de la moyenne, enveloppe normalisée 0–1). Pour moins d'événements « visuels » : augmenter `wait` (ex. 0,15 s → `wait=int(0.15*sr/512)`) et `delta` (0,15–0,3).

## Patterns / Code

### Beats → timestamps en secondes et en frames vidéo
```python
import librosa, numpy as np, json

y, sr = librosa.load("music.wav")                      # 22 050 Hz mono
y_perc = librosa.effects.percussive(y)                 # optionnel : plus robuste
tempo, beats = librosa.beat.beat_track(y=y_perc, sr=sr, units="time")
bpm = float(np.atleast_1d(tempo)[0])

FPS = 30
beat_frames_video = np.round(beats * FPS).astype(int)  # index d'image vidéo
json.dump({"bpm": bpm, "beats": beats.tolist(),
           "frames": beat_frames_video.tolist()}, open("beats.json", "w"))
```

### Courbe d'énergie échantillonnée au fps vidéo
```python
hop = 512
rms = librosa.feature.rms(y=y, hop_length=hop)[0]
t_audio = librosa.times_like(rms, sr=sr, hop_length=hop)
t_video = np.arange(0, len(y) / sr, 1 / FPS)
energy = np.interp(t_video, t_audio, rms)
energy = (energy - energy.min()) / (energy.max() - energy.min() + 1e-9)   # 0..1
# lissage léger (attaque rapide / relâche lente) :
smooth = np.zeros_like(energy)
for i, e in enumerate(energy):
    prev = smooth[i - 1] if i else 0
    smooth[i] = e if e > prev else prev * 0.85 + e * 0.15
```
Astuce : choisir `hop_length = sr // FPS` (ex. 22050 // 30 = 735) donne directement **une valeur par image vidéo** (pas besoin d'interpoler, au décalage de centrage près). Testé : on obtient N+1 valeurs pour N images (601 pour 600) → tronquer à `[:N]`.

### Onsets « accents » (coupes, flashs)
```python
onset_env = librosa.onset.onset_strength(y=y, sr=sr)
onsets = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, units="time",
                                    backtrack=True, delta=0.2, wait=int(0.15 * sr / 512))
```

### Tempo variable (live, rubato)
```python
dtempo = librosa.feature.tempo(y=y, sr=sr, aggregate=None, std_bpm=4)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, bpm=dtempo, units="time", trim=False)
```
À réserver aux musiques dont le tempo bouge vraiment : testé sur un clic régulier à 120 BPM, `std_bpm=4` fait basculer 85 % des frames sur **60 BPM** et ne rend que 21 beats sur 39 (un sur deux). Contrôler `np.unique(np.round(dtempo))` ; sur un tempo fixe, garder `beat_track` simple.

### Downbeats / mesures (complément)
librosa ne détecte pas les temps forts (« 1 » de la mesure). Approximation : un beat sur 4 (`beats[::4]`) en choisissant la phase (0–3) qui maximise l'onset strength moyenne ; ou utiliser `madmom`/`beat_this` (à vérifier).

## Pièges à éviter
- **Erreurs d'octave** : 70 vs 140 BPM, 90 vs 180. Contraindre via `start_bpm` (testé : `start_bpm=60` sur un morceau à 120 → 60 BPM, donc ça marche dans les deux sens) ou un `prior`, ou diviser/multiplier selon l'oreille. Attention au `prior` : `scipy.stats.uniform(loc, scale)` couvre **[loc, loc+scale]** — `uniform(60, 120)` = 60–180 BPM et, sans le biais vers `start_bpm`, a renvoyé **60 BPM** sur le clic à 120 ; `uniform(90, 90)` (90–180) a donné le bon résultat.
- **BPM renvoyé quantifié** : le tempo vient d'un pas d'autocorrélation entier → valeurs possibles par paliers (… 112,3 · 117,45 · 123,05 · 129,2 … à 22 050 Hz / hop 512). Un clic à exactement 120 BPM ressort à **117,45**. Les *positions* des beats, elles, sont justes : pour un BPM précis, régresser dessus : `bpm = 60 / np.polyfit(np.arange(len(beats)), beats, 1)[0]` (→ 119,997 sur le test). Ne jamais reconstruire une grille à partir du `tempo` renvoyé.
- **Précision des beats** : résolution = 1 hop (23 ms) ; sur le test les beats tombent 10 à 33 ms **après** l'attaque réelle → jusqu'à 1 image de retard à 30 fps (acceptable pour un pulse ; pour une coupe sèche, utiliser les onsets avec `backtrack=True`, qui tombent ~12 ms avant l'attaque).
- `trim=True` (défaut) supprime les beats faibles de début/fin (suppose du silence à la fin) → `trim=False` pour une musique qui s'arrête net ou une boucle.
- Confondre **frames librosa** (~23 ms) et **frames vidéo** (33 ms à 30 fps) : toujours passer par les secondes.
- Le premier beat n'est pas forcément à 0 : décaler l'animation, pas la musique.
- Audio stéréo multi-canal : `sparse=True` (défaut) exige du mono.
- Un fichier MP3 a un léger padding d'encodeur au début (complément) → pour un calage à la frame, convertir en WAV avec [[FFmpeg]] et utiliser **le même fichier** à l'analyse et au rendu. (Testé : avec librosa 1.0.1/soundfile et un MP3 encodé par FFmpeg/libmp3lame, le premier clic est au même échantillon que dans le WAV — le padding est compensé ; la précaution reste valable pour d'autres encodeurs/lecteurs.)
- Ne pas animer **chaque** onset : visuellement illisible. Hiérarchiser (voir [[Rythme et sync audio]]).

## Liens
- Principes : [[Rythme et sync audio]], [[Timing et durées]], [[Easing]]
- Outils : [[FFmpeg]], [[Remotion]], [[Manim]], [[After Effects]], [[Blender]], [[WhisperX]]
- Workflows : [[Sync animation sur la musique (pipeline librosa)]], [[Pipeline - Audio vers vidéo synchronisée]]
- Source : [[librosa-librosa]]

## 💎 À retenir
- `tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")` → secondes → `round(t*fps)`.
- Défauts : 22 050 Hz, hop 512 (≈23 ms), tempo initial 120 BPM, `tightness=100`, `trim=True`.
- Beats = squelette rythmique ; onsets = accents ; RMS = intensité continue. Les trois ensemble = animation qui « respire » avec la musique.
- `tempo` est un tableau ; arguments nommés obligatoires ; vérifier les erreurs ×2/÷2 à l'oreille avec `librosa.clicks`.

> ✅ Testé le 2026-12-07 : librosa 1.0.1, numpy 2.5.3, scipy 1.18.1, Python 3.13 — audio synthétique 20 s, clics à 120 BPM (premier à 0,5 s). Tous les extraits s'exécutent ; 38–39 beats détectés sur 39, à ≤ 33 ms de la grille ; arguments nommés obligatoires confirmés (`beat_track(y, sr)` → `TypeError`) ; `tempo` = ndarray `(1,)` ; stéréo → `ParameterError` (`sparse=True`). Corrigé/ajouté : BPM quantifié (117,45 au lieu de 120) + formule de BPM précis, sémantique de `scipy.stats.uniform` pour `prior`, mise en garde sur le tempo dynamique `std_bpm=4`, N+1 valeurs avec `hop = sr // FPS`. Non testé : musique réelle (erreurs d'octave, downbeats), `librosa.loadx` (téléchargement d'exemples).
