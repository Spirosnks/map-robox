---
type: source
source: librosa/librosa
url: https://github.com/librosa/librosa
licence: ISC
tags: [source, librosa, audio, python, beat-tracking]
---
# librosa/librosa

> Bibliothèque Python d'analyse audio et musicale (branche 1.1.0dev lue, après la 1.0.0 « stable » d'août 2026 et la 1.0.1 de novembre 2026).

## Contenu
- `librosa/` : `beat.py` (beat_track, plp), `onset.py` (onset_strength, onset_detect, backtrack), `feature/rhythm.py` (tempo, tempogram), `feature/spectral.py` (rms…), `effects.py` (hpss, percussive), `core/` (load, loadx, conversions frames/temps).
- `docs/tutorials/` : intro (load, fréquence, f0, harmonie, **onsets**, **rythme**, timbre), affichage, avancés (**dynamic beat**, segmentation, streaming, music sync DTW).
- `docs/changelog.rst`, `AGENTS.md` (politique : pas d'interactions automatisées sur leur tracker GitHub).

## Qualité : 5/5
Docstrings exemplaires avec exemples et valeurs de sortie, tutoriels pédagogiques, API stabilisée en 1.0 (arguments nommés, `loadx`, `to_stereo`).

## À quoi ça sert pour nous
Extraire BPM, beats, onsets, énergie pour caler une animation sur la musique ; vérifier au click track.

## Notes dérivées
[[librosa]], [[Sync animation sur la musique (pipeline librosa)]], [[Rythme et sync audio]], [[Pipeline - Audio vers vidéo synchronisée]]

## 💎 À retenir
Source de référence ; attention aux changements 1.0 (keyword-only, `tempo` en ndarray, `librosa.feature.tempo` au lieu de l'ancien `librosa.beat.tempo`).
