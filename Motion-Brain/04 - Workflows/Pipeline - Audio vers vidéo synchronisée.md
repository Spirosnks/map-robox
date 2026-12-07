---
type: workflow
source: librosa/librosa, m-bain/whisperX, FFmpeg/FFmpeg
url: https://github.com/librosa/librosa
licence: ISC / BSD-2 / LGPL
tags: [motion, workflow, audio, sync, librosa, whisperx, ffmpeg, remotion, reels]
---
# Pipeline - Audio vers vidéo synchronisée

> Chaîne complète pour une vidéo courte (reel 30–60 s) où **la musique dicte les coupes** et **la voix dicte les captions** : FFmpeg prépare l'audio → librosa et WhisperX produisent des JSON de timing → le moteur d'animation ([[Remotion]] de préférence, ou [[Manim]]/[[After Effects]]) lit ces JSON → FFmpeg exporte les livrables.

## Quand l'utiliser
- Reels/Shorts avec voix off + musique, clips lyric, pubs produit rythmées, templates vidéo générés en série.

## Règles clés
- **Verrouiller l'audio d'abord** (montage voix + musique final), puis analyser, puis animer.
- Fps unique pour tout le projet (30 pour réseaux, 25 pour broadcast EU, 24 pour cinéma) ; tous les timings en secondes → `round(t × fps)`.
- Un seul fichier de référence temporelle par piste (WAV extrait du mix ou des stems).
- Hiérarchie : downbeats = coupes, beats = pulses, mots = captions, énergie = intensité (voir [[Rythme et sync audio]]).

## Étapes

### 0. Arborescence
```
projet/
  audio/  music.wav  voice.wav  mix.wav
  data/   beats.json  voice.json  captions.json
  render/ master.mov
  out/    (livrables)
```

### 1. Préparer l'audio (FFmpeg)
```bash
ffmpeg -i music_src.mp3 -ar 48000 -ac 2 audio/music.wav
ffmpeg -i voice_src.m4a -ar 48000 -ac 1 audio/voice.wav
# mix provisoire (musique -14 dB sous la voix ; ducking avancé : sidechaincompress)
ffmpeg -i audio/voice.wav -i audio/music.wav -filter_complex \
  "[0:a]aformat=channel_layouts=stereo[v];[1:a]volume=-14dB[m];[v][m]amix=inputs=2:duration=longest:normalize=0[a]" -map "[a]" audio/mix.wav
# version analyse
ffmpeg -i audio/music.wav -ac 1 -ar 22050 data/music_22k.wav
ffmpeg -i audio/voice.wav -ac 1 -ar 16000 data/voice_16k.wav
```
`amix` normalise par défaut (`normalize` activé = chaque entrée est atténuée) ; `normalize=0` fait une simple somme → **attention à l'écrêtage**, garder de la marge ou finir par `loudnorm` (filters.texi).
`amix` prend la disposition de canaux de sa **première** entrée : avec la voix mono en premier, le mix sortait en **mono** (musique stéréo écrasée) — d'où le `aformat=channel_layouts=stereo` sur la voix (testé : mix 48 kHz stéréo, 20 s).

### 2. Analyser la musique (librosa)
Script `analyze.py` de [[Sync animation sur la musique (pipeline librosa)]] → `data/beats.json` (`bpm`, `beats`, `downbeats`, `accents` en frames, `energy` par frame). **Écouter le click track** avant de continuer.

### 3. Transcrire la voix (WhisperX)
```bash
whisperx data/voice_16k.wav --model large-v3 --language fr -f json -o data/ --suppress_numerals
```
Puis script de pages de [[Sous-titres mot à mot (pipeline WhisperX)]] → `data/captions.json`.

### 4. (Optionnel) Caler les coupes sur la voix ET la musique
- Coupe candidate = downbeat le plus proche d'une **fin de phrase** (pause > 0,4 s dans WhisperX).
```python
import json
b = json.load(open("data/beats.json")); fps = b["fps"]
segs = json.load(open("data/voice_16k.json"))["segments"]
phrase_ends = [round(s["end"] * fps) for s in segs]
cuts = sorted({min(b["downbeats"], key=lambda d: abs(d - e)) for e in phrase_ends})
json.dump(cuts, open("data/cuts.json", "w"))
```

### 5. Animer (Remotion recommandé)
- `<Composition fps={30} durationInFrames={beats.durationInFrames} width={1080} height={1920}>`.
- `<Audio src={staticFile('mix.wav')} />` (le même mix que celui analysé).
- Scènes = `<Sequence from={cuts[i]} durationInFrames={cuts[i+1]-cuts[i]}>`.
- Pulses sur `beats`, glow sur `energy[frame]`, composant `<Captions/>`.
- Rendu master : `npx remotion render Main render/master.mov --codec=prores --prores-profile=4444` (complément ; ou H.264 haute qualité `--crf=16`). Testé : sans autre option, `ffprobe` annonce `prores` / `yuv422p12le` (opaque, pas de 4:4:4) ; pour un master **avec alpha**, ajouter `--image-format=png --pixel-format=yuva444p10le` (voir [[Remotion - Overlay transparent pour monteur]]).

Alternative Manim : `self.add_sound("audio/mix.wav")` puis boucles `self.wait(t - self.time)` sur les timestamps (voir [[Manim]]).

### 6. Exporter
[[Pipeline - Export final multi-formats avec FFmpeg]] : normalisation −14 LUFS, 9:16 / 1:1 / 16:9, GIF de preview, sous-titres incrustés ou SRT séparé.

## Pièges à éviter
- Analyser `music.mp3` mais monter `music.wav` d'une autre source → décalage constant.
- Modifier le montage audio après l'analyse sans relancer les scripts.
- Captions et pulses qui se battent : désactiver les pulses forts pendant les mots clés ou placer les captions dans une zone stable.
- VFR à l'export → désync progressive ; forcer `-fps_mode cfr` / `-r 30` en sortie.
- Trop d'événements : limiter les coupes à ≥ 1 mesure (≈ 2 s à 120 BPM) sauf climax.

## Liens
- Principes : [[Rythme et sync audio]], [[Typographie animée]], [[Timing et durées]], [[Easing]]
- Outils : [[librosa]], [[WhisperX]], [[FFmpeg]], [[Remotion]], [[Manim]], [[After Effects]]
- Recettes : [[Sync animation sur la musique (pipeline librosa)]], [[Sous-titres mot à mot (pipeline WhisperX)]], [[Pipeline - Export final multi-formats avec FFmpeg]]
- Assets : [[Banques d'assets libres]], [[Openverse API]]

## 💎 À retenir
- Ordre immuable : **audio verrouillé → analyse (librosa + WhisperX) → animation pilotée par JSON → export FFmpeg**.
- Le même fichier audio partout ; un seul fps ; tout en secondes puis `round(t × fps)`.
- Coupes = downbeats proches des fins de phrase ; captions = mots WhisperX ; intensité = RMS.

> ⚠️ Testé le 2026-12-07 : FFmpeg 6.1.1, librosa 1.0.1, Remotion 4.0.548 — étape 1 (préparation audio, mix, versions d'analyse) exécutée et vérifiée à `ffprobe` ; étape 2 (`analyze.py` → `beats.json`) OK ; étape 4 (script `cuts.json`) OK avec un faux JSON de segments ; rendu ProRes Remotion OK. Corrigé : le mix `amix` sortait en mono (ajout de `aformat=channel_layouts=stereo`). **Non testé** : étape 3, la commande `whisperx` (modèles Hugging Face non téléchargeables ici) ; chaîne complète sur une vraie voix + musique.
