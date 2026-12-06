---
type: source
source: m-bain/whisperX
url: https://github.com/m-bain/whisperX
licence: BSD-2-Clause (modèle pyannote community-1 : CC-BY-4.0)
tags: [source, whisperx, transcription, sous-titres, audio]
---
# m-bain/whisperX

> Transcription Whisper batchée + alignement forcé wav2vec2 (timestamps au mot) + diarization pyannote (v3.8.7rc1 lue).

## Contenu
- `README.md` : installation (CUDA 12.8, `pip install whisperx`, `whisperx[fast]` Numba), CLI, usage Python, limites.
- `whisperx/` : `asr.py` (faster-whisper, VAD), `alignment.py` (modèles par langue, dont fr = `VOXPOPULI_ASR_BASE_10K_FR`), `diarize.py` (`DiarizationPipeline`, `assign_word_speakers`), `schema.py` (format JSON), `utils.py` (writers srt/vtt/json/tsv, `highlight_words`), `__main__.py` (options CLI).
- `EXAMPLES.md`, `CUDNN_TROUBLESHOOTING.md`.

## Qualité : 4/5
Outil très efficace et code lisible (schéma typé). Moins bien : doc éparse (README seulement), diarization « loin d'être parfaite », sortie `.ass` retirée, mots non alignés sans clé `start`/`end` (à gérer soi-même), dépendances GPU lourdes.

## À quoi ça sert pour nous
Captions animées mot à mot, kinetic typography sur voix off, coupes sur les phrases, couleur par locuteur.

## Notes dérivées
[[WhisperX]], [[Sous-titres mot à mot (pipeline WhisperX)]], [[Pipeline - Audio vers vidéo synchronisée]]

## 💎 À retenir
`segments[].words[] = {word, start, end, score[, speaker]}` en secondes ; forcer `--language fr` ; traiter les mots sans timing.
