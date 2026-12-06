---
type: source
source: FFmpeg/FFmpeg
url: https://github.com/FFmpeg/FFmpeg
licence: LGPL-2.1+ (composants optionnels GPL)
tags: [source, ffmpeg, export, video, audio]
---
# FFmpeg/FFmpeg

> Suite de bibliothèques et outils (`ffmpeg`, `ffprobe`, `ffplay`) de traitement multimédia. Copie partielle lue : `README.md`, `doc/ffmpeg.texi` (~3 400 lignes, CLI) et `doc/filters.texi` (~35 500 lignes, tous les filtres).

## Contenu (lu)
- `ffmpeg.texi` : modèle entrées/sorties, `-map`, streamcopy, `-ss`/`-to`/`-sseof`, `-fps_mode`, `-shortest`, `-framerate` vs `-r`, exemples image2.
- `filters.texi` : `scale`, `pad`, `crop`, `overlay`, `fade`/`afade`, `xfade` (~60 transitions), `concat`, `palettegen`/`paletteuse`, `loudnorm`, `ebur128`, `amix`, `subtitles`/`ass`, `showwaves`, etc.
- Non copiés : docs des encodeurs (ProRes, VP9, x264) → recettes correspondantes marquées (complément).

## Qualité : 4/5
Exhaustif et précis (valeurs par défaut, plages), mais aride, peu orienté recettes, et dispersé (encodeurs/muxers dans d'autres fichiers). Le projet ignore les PR GitHub (contributions via Forgejo/mailing-list).

## À quoi ça sert pour nous
Dernier kilomètre de tout pipeline motion : séquence → vidéo, alpha, déclinaisons de formats, GIF, loudness, sous-titres, extraction audio pour analyse.

## Notes dérivées
[[FFmpeg]], [[Pipeline - Export final multi-formats avec FFmpeg]], [[Pipeline - Audio vers vidéo synchronisée]], [[Sous-titres mot à mot (pipeline WhisperX)]]

## 💎 À retenir
Défauts à connaître : `overlay format=yuv420` (perd l'alpha), `loudnorm I=-24` (mettre −14 pour le web) et sortie 192 kHz, `fade n=25` frames, `xfade` exige des entrées identiques.
