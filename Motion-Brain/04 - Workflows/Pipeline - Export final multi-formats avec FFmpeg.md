---
type: workflow
source: FFmpeg/FFmpeg
url: https://github.com/FFmpeg/FFmpeg
licence: LGPL-2.1+ / GPL
tags: [motion, workflow, ffmpeg, export, livrables, prores, h264, webm, gif, 9x16, loudnorm]
---
# Pipeline - Export final multi-formats avec FFmpeg

> D'**un master** (ProRes 4444 ou séquence PNG, 16:9 ou 9:16) à **tous les livrables** : MP4 web/réseaux, versions 9:16 / 1:1 / 4:5, WebM alpha, GIF de preview, poster, audio normalisé, SRT. Un script, des noms de fichiers cohérents, zéro export manuel répété.

## Quand l'utiliser
- Fin de tout projet [[After Effects]], [[Remotion]], [[Manim]], [[Blender]].
- Déclinaisons de formats pour campagnes réseaux.

## Règles clés
### Matrice de livrables (complément, valeurs usuelles)
| Livrable | Taille | fps | Codec / réglages | Audio |
|---|---|---|---|---|
| Master archive | source | source | ProRes 4444 (alpha) ou 422 HQ | PCM 48 kHz |
| YouTube 16:9 | 1920×1080 (ou 3840×2160) | source | H.264 `-crf 18 -preset slow -pix_fmt yuv420p` | AAC 320k, −14 LUFS |
| Reels/TikTok/Shorts | 1080×1920 | 30 | H.264 `-crf 18`, `+faststart` | AAC 192–256k, −14 LUFS |
| Feed carré / 4:5 | 1080×1080 / 1080×1350 | 30 | idem | idem |
| Web (fond transparent) | selon usage | 30 | VP9 `yuva420p` + fallback HEVC alpha (Safari) | sans |
| Preview / Slack / README | 480–600 px large | 12–15 | GIF palette | — |
| Poster | taille du livrable | — | PNG/JPG d'une frame clé | — |

- Pas de réencodage en cascade : **toujours repartir du master**.
- Dimensions paires (`-2`, `force_divisible_by=2`), `setsar=1`, CFR.
- Loudness mesurée sur le master une fois, appliquée à chaque livrable (deux passes `loudnorm`).

## Étapes / Code

### Script `deliver.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail
IN="$1"                 # render/master.mov
NAME="${2:-projet}"
OUT="out"; mkdir -p "$OUT"
H264="-c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -movflags +faststart -fps_mode cfr"
AAC="-c:a aac -b:a 256k -ar 48000"

# 1) mesure loudness (passe 1)
ffmpeg -hide_banner -i "$IN" -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2> "$OUT/ln.log"
J=$(sed -n '/{/,/}/p' "$OUT/ln.log")
mi=$(jq -r .input_i <<<"$J"); mtp=$(jq -r .input_tp <<<"$J")
mlra=$(jq -r .input_lra <<<"$J"); mth=$(jq -r .input_thresh <<<"$J")
LN="loudnorm=I=-14:TP=-1:LRA=11:measured_I=$mi:measured_TP=$mtp:measured_LRA=$mlra:measured_thresh=$mth:linear=true"

# 2) 16:9 1080p
ffmpeg -y -i "$IN" -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1" \
  $H264 -af "$LN" $AAC "$OUT/${NAME}_16x9_1080p.mp4"

# 3) 9:16 (fill + crop centré ; remplacer par une compo dédiée si le cadrage compte)
ffmpeg -y -i "$IN" -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1" -r 30 \
  $H264 -af "$LN" $AAC "$OUT/${NAME}_9x16.mp4"

# 4) 1:1 et 4:5
ffmpeg -y -i "$IN" -vf "scale=1080:1080:force_original_aspect_ratio=increase,crop=1080:1080,setsar=1" -r 30 \
  $H264 -af "$LN" $AAC "$OUT/${NAME}_1x1.mp4"
ffmpeg -y -i "$IN" -vf "scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,setsar=1" -r 30 \
  $H264 -af "$LN" $AAC "$OUT/${NAME}_4x5.mp4"

# 5) GIF preview
ffmpeg -y -i "$IN" -t 6 -lavfi "fps=15,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle" "$OUT/${NAME}_preview.gif"

# 6) Poster (frame à 2 s)
ffmpeg -y -ss 2 -i "$IN" -frames:v 1 -update 1 -pix_fmt rgba "$OUT/${NAME}_poster.png"

# 7) WebM alpha (si le master a de l'alpha)
ffmpeg -y -i "$IN" -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 30 -row-mt 1 -an "$OUT/${NAME}_alpha.webm"
```
(Script assemblé à partir des filtres documentés ; options d'encodeurs x264/VP9/AAC = complément. Nécessite `jq`.)

Usage : `bash deliver.sh render/master.mov projet` → 7 fichiers dans `out/`. Notes de test :
- Poster : `-pix_fmt rgba` évite un PNG **16 bits** (`rgba64be`, 3,5× plus lourd) quand le master est un ProRes 10 bits ; `-update 1` supprime l'avertissement « image sequence pattern ».
- Master **avec alpha** → les MP4 sont aplatis sur noir (H.264 n'a pas d'alpha) ; seul le `_alpha.webm` garde la transparence.
- Master **sans piste audio** : le script fonctionne quand même (la passe `loudnorm` ne mesure rien, `-af` est ignoré).
- `ffprobe` affiche `yuv420p` pour le WebM alpha : vérifier le tag `alpha_mode=1` (voir [[FFmpeg]], recette 3).

### Sous-titres
- SRT séparé (préféré par YouTube, accessible) : copier le `.srt` WhisperX.
- Incrustés (réseaux, autoplay muet) : `-vf "…,ass=captions.ass"` dans la ligne 9:16 (voir [[Sous-titres mot à mot (pipeline WhisperX)]]).

### Contrôles qualité
```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,pix_fmt -of csv=p=0 out/*_9x16.mp4
ffmpeg -i out/projet_16x9_1080p.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12   # vérifier ≈ -14 LUFS
```

## Pièges à éviter
- Recadrer automatiquement un 16:9 en 9:16 coupe souvent les textes : **concevoir** les versions verticales (safe areas) dans l'outil d'animation, FFmpeg ne fait que l'encodage.
- `loudnorm` une seule passe = pompage ; deux passes + `linear=true` = gain constant.
- Oublier `-ar 48000` après `loudnorm` (sortie 192 kHz sinon) — ici inclus dans `$AAC`.
- `-pix_fmt yuv420p` obligatoire pour QuickTime/Instagram ; jamais de yuv444 en H.264 de diffusion.
- GIF trop lourd : réduire durée, fps (10–12) et largeur avant de toucher au dithering.
- WebM alpha non lu par Safari : prévoir un fallback (complément, à vérifier selon versions).

## Liens
- Outils : [[FFmpeg]], [[Remotion]], [[After Effects]], [[Manim]], [[Blender]], [[Lottie]]
- Principes : [[Rythme et sync audio]], [[Timing et durées]]
- Workflows : [[Pipeline - Audio vers vidéo synchronisée]], [[Sous-titres mot à mot (pipeline WhisperX)]]

## 💎 À retenir
- Un master, un script, tous les formats ; jamais de réencodage en cascade.
- H.264 diffusion : `-crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart`, CFR, dimensions paires.
- Audio : `loudnorm` deux passes à −14 LUFS / −1 dBTP, puis 48 kHz.
- Les versions 9:16 se conçoivent, elles ne se recadrent pas (FFmpeg = dépannage).

> ✅ Testé le 2026-12-07 : FFmpeg 6.1.1 + jq, master ProRes 4444 alpha 1920×1080 30 fps 6 s avec audio — `deliver.sh` exécuté tel quel : 16:9, 9:16, 1:1, 4:5 (H.264 `yuv420p`, 30 fps, AAC 48 kHz), GIF 480 px 15 fps, poster, WebM (`alpha_mode=1`) ; loudness du livrable mesurée à −14,0 LUFS par `ebur128` ; contrôles qualité `ffprobe` OK. Corrigé : poster en PNG 8 bits (`-update 1 -pix_fmt rgba`). Non testé : incrustation `ass=` dans la ligne 9:16 (testée séparément dans [[Sous-titres mot à mot (pipeline WhisperX)]]), fallback HEVC alpha.
