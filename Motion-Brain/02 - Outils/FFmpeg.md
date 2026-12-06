---
type: outil
source: FFmpeg/FFmpeg
url: https://github.com/FFmpeg/FFmpeg
licence: LGPL-2.1+ (composants optionnels GPL)
tags: [motion, ffmpeg, export, encodage, alpha, prores, webm, gif, audio, loudnorm, cli]
---
# FFmpeg

> Le couteau suisse en ligne de commande pour **convertir, assembler, recadrer, sous-titrer, normaliser et exporter** vidéo et audio. Pour un motion designer : la dernière étape après [[After Effects]], [[Remotion]], [[Manim]] ou [[Blender]] (séquence d'images → livrables), et la colle des pipelines automatisés.

Sources lues : `doc/ffmpeg.texi` (CLI) et `doc/filters.texi` (filtres). Les options de codecs (ProRes, VP9, x264) sont documentées ailleurs (`codecs.texi`/`encoders.texi`, non copiés) → marquées (complément).

## Quand l'utiliser
- Séquence PNG/EXR → MP4 / ProRes / WebM.
- Livrables multi-formats (16:9, 9:16, 1:1, GIF, WebM alpha) à partir d'un master.
- Ajouter/remplacer la musique, normaliser le son (−14 LUFS réseaux), extraire l'audio pour [[librosa]] / [[WhisperX]].
- Incruster sous-titres, logo, transitions simples.

## Règles clés

### Anatomie d'une commande
```
ffmpeg [options entrée] -i entrée [options entrée 2] -i entrée2 [filtres] [options sortie] sortie
```
- Une option s'applique au **fichier qui la suit** : `-ss` avant `-i` = seek d'entrée (rapide, précis en transcodage grâce à `-accurate_seek` par défaut) ; après = décoder puis jeter.
- `-vf` = filtre simple (1 entrée → 1 sortie) ; `-filter_complex` (alias `-lavfi`) = graphe multi-entrées, labels `[0:v] [a]`, puis `-map "[a]"`.
- `-c copy` = pas de réencodage (instantané, sans perte), mais **aucun filtre possible** sur ce flux.
- `-framerate N` (option d'entrée image2) ≠ `-r N` : pour une séquence d'images utiliser **`-framerate`** (la doc le recommande explicitement).
- `-fps_mode cfr|vfr|passthrough|auto` (ex-`-vsync`) : `cfr` pour des livrables à fps constant.
- `-shortest` : arrête à la fin du flux le plus court (musique plus longue que la vidéo).
- `-t durée` / `-to position` (exclusifs, `-t` prioritaire), `-sseof -5` = 5 s avant la fin.

### Valeurs clés des filtres (filters.texi)
| Filtre | Défauts / valeurs utiles |
|---|---|
| `fade` | `t=in|out`, `st` (s), `d` (s), `n`=25 frames par défaut, `color=black`, `alpha=1` pour fader seulement l'alpha |
| `afade` | `t`, `st`, `d`, `curve` (défaut `tri` linéaire ; `qsin`, `esin`, `exp`, `log`…) |
| `xfade` | `transition` (défaut `fade` ; aussi `wipeleft`, `slideup`, `circleopen`, `dissolve`, `pixelize`, `zoomin`, `smoothleft`, `coverleft`, `revealup`… ~60), `duration` 0–60 s (défaut 1), `offset` (s, depuis le début de l'entrée 1). Entrées : **même résolution, pix_fmt, fps, timebase, CFR** |
| `scale` | `force_original_aspect_ratio=decrease|increase`, `force_divisible_by=2`, `-2` pour garder le ratio en pair |
| `pad` | `w:h:x:y:color`, centrage `(ow-iw)/2:(oh-ih)/2` |
| `overlay` | `x`,`y` (expr. avec `W H w h t n`), `format` **défaut `yuv420`** (perd l'alpha), `auto`/`rgb`/`gbrp`/`yuv444` ; `alpha=straight|premultiplied|auto` ; `enable='between(t,2,5)'` |
| `concat` (filtre) | `n` segments, `v`, `a` ; segments même résolution, timestamps à 0 |
| `palettegen` | `max_colors`, `reserve_transparent` (on par défaut), `stats_mode=full|diff|single` |
| `paletteuse` | `dither` (défaut `sierra2_4a` ; `bayer` + `bayer_scale` 0–5, défaut 2 ; `floyd_steinberg`, `none`), `diff_mode=rectangle`, `alpha_threshold` 128 |
| `loudnorm` | EBU R128 : `I` défaut **−24** (plage −70…−5), `LRA` 7, `TP` −2 ; mode deux passes avec `measured_*` ; `print_format=json` ; suréchantillonne à 192 kHz → **remettre `-ar 48000`** |
| `subtitles` | `force_style='Fontname=…,PrimaryColour=&HAABBGGRR'` (ASS) |
| `showwaves` | `mode`, `s`, `colors`, `r` → audiogramme |

## Patterns / Code (recettes)

### 1. Séquence d'images → MP4 H.264 (web, réseaux)
```bash
ffmpeg -framerate 30 -i frames/%04d.png \
  -c:v libx264 -pix_fmt yuv420p -crf 18 -preset slow -movflags +faststart out.mp4
# fichiers non numérotés en continu :
ffmpeg -framerate 30 -pattern_type glob -i 'frames/*.png' -c:v libx264 -pix_fmt yuv420p out.mp4
```
(complément) `-pix_fmt yuv420p` = compatibilité universelle (QuickTime, navigateurs) ; `-crf` 18 ≈ visuellement sans perte, 23 = défaut ; `+faststart` = lecture avant téléchargement complet.

### 2. ProRes 4444 avec alpha (master pour montage) (complément)
```bash
ffmpeg -framerate 30 -i frames/%04d.png \
  -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0 out.mov
```
Profils `prores_ks` : 0 proxy, 1 LT, 2 standard, 3 HQ, **4 = 4444**, 5 = 4444 XQ. Sans `yuva…` l'alpha est perdu.

### 3. WebM VP9 avec alpha (web, overlays transparents) (complément)
```bash
ffmpeg -framerate 30 -i frames/%04d.png \
  -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 30 -row-mt 1 -auto-alt-ref 0 out.webm
```
Safari n'affiche historiquement pas l'alpha VP9 → prévoir un fallback HEVC-alpha `.mov` (à vérifier selon versions).

### 4. GIF propre en deux passes (palette)
```bash
ffmpeg -i in.mp4 -vf "fps=15,scale=480:-1:flags=lanczos,palettegen=stats_mode=diff" -y palette.png
ffmpeg -i in.mp4 -i palette.png \
  -lavfi "fps=15,scale=480:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle" out.gif
# une seule commande :
ffmpeg -i in.mp4 -lavfi "fps=15,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3" out.gif
```
`stats_mode=diff` + `diff_mode=rectangle` = mieux pour fond statique ; `bayer` = moins de « bruit qui grouille » que l'error diffusion.

### 5. Recadrer en 9:16 (1080×1920)
```bash
# a) Fit + bandes (letterbox) :
ffmpeg -i in.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1" -c:a copy out_9x16.mp4
# b) Fill + crop centré :
ffmpeg -i in.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1" -c:a copy out_9x16.mp4
# c) Fond flou derrière (look réseaux) :
ffmpeg -i in.mp4 -filter_complex "[0:v]split[bg][fg];[bg]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=30[b];[fg]scale=1080:-2[f];[b][f]overlay=(W-w)/2:(H-h)/2,setsar=1" -c:a copy out.mp4
```
1:1 → `1080:1080` ; 4:5 → `1080:1350`.

### 6. Fondus entrée/sortie vidéo + audio
```bash
# durée D connue (ex. 12 s) : fondu 0,5 s au début et à la fin
ffmpeg -i in.mp4 -vf "fade=t=in:st=0:d=0.5,fade=t=out:st=11.5:d=0.5" \
  -af "afade=t=in:st=0:d=0.5,afade=t=out:st=11.5:d=0.5" out.mp4
```

### 7. Concaténer
```bash
# Mêmes codecs/paramètres → demuxer concat, sans réencodage (complément) :
printf "file 'a.mp4'\nfile 'b.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy out.mp4
# Sources hétérogènes → filtre concat (réencode) :
ffmpeg -i a.mp4 -i b.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" out.mp4
# Transition croisée 0,5 s (a.mp4 dure 5 s) :
ffmpeg -i a.mp4 -i b.mp4 -filter_complex "[0:v][1:v]xfade=transition=smoothleft:duration=0.5:offset=4.5[v];[0:a][1:a]acrossfade=d=0.5[a]" -map "[v]" -map "[a]" out.mp4
```

### 8. Overlay (logo, élément animé avec alpha)
```bash
ffmpeg -i fond.mp4 -i logo.png -filter_complex "overlay=W-w-40:H-h-40" -c:a copy out.mp4
# overlay d'une anim alpha (ProRes 4444 / webm) entre 2 et 6 s :
ffmpeg -i fond.mp4 -c:v libvpx-vp9 -i anim.webm -filter_complex "[0][1]overlay=0:0:enable='between(t,2,6)'" out.mp4
```
Pour lire l'alpha d'un WebM VP9, forcer le décodeur `-c:v libvpx-vp9` **avant** son `-i` (complément).

### 9. Musique sur vidéo
```bash
ffmpeg -i video.mp4 -i music.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out.mp4
```

### 10. Loudness pour réseaux (deux passes)
```bash
ffmpeg -i in.mp4 -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null -
# reporter les valeurs mesurées :
ffmpeg -i in.mp4 -af loudnorm=I=-14:TP=-1:LRA=11:measured_I=-20.3:measured_TP=-3.1:measured_LRA=6.2:measured_thresh=-30.6:linear=true -ar 48000 -c:v copy out.mp4
```
Cibles (complément) : −14 LUFS (YouTube/Spotify/réseaux), −16 (podcast/Apple), −23 (broadcast EBU), TP −1 dBTP.

### 11. Extraire l'audio (pour analyse)
```bash
ffmpeg -i in.mp4 -vn -c:a copy audio.m4a                 # sans réencodage
ffmpeg -i in.mp4 -vn -ac 1 -ar 16000 -c:a pcm_s16le voix.wav   # mono 16 kHz pour WhisperX
ffmpeg -i in.mp4 -vn -ac 1 -ar 22050 musique.wav               # 22,05 kHz = défaut librosa
```

### 12. Sous-titres incrustés (burn-in)
```bash
ffmpeg -i in.mp4 -vf "subtitles=subs.srt:force_style='Fontname=Inter,Fontsize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,Outline=2,Alignment=2,MarginV=120'" -c:a copy out.mp4
# .ass (karaoké mot à mot) :
ffmpeg -i in.mp4 -vf "ass=subs.ass" -c:a copy out.mp4
```

### 13. Utilitaires
```bash
ffprobe -v error -show_entries format=duration -of csv=p=0 in.mp4    # durée
ffmpeg -ss 3.2 -i in.mp4 -frames:v 1 poster.png                        # frame poster
ffmpeg -i in.mp4 -vf fps=1 thumbs/%03d.jpg                             # 1 image/s
ffmpeg -i in.mp4 -filter_complex "showwaves=s=1080x300:mode=cline:colors=white:r=30" -c:a copy wave.mp4  # audiogramme
```

## Pièges à éviter
- **H.264 + dimensions impaires** = erreur : `scale=…:-2` ou `force_divisible_by=2`.
- **Couleurs délavées/décalées** PNG → H.264 : conversion RGB→YUV en BT.601 vs 709. (complément) Ajouter `-vf "scale=out_color_matrix=bt709" -colorspace bt709 -color_primaries bt709 -color_trc bt709` pour des masters HD.
- `overlay` sort en `yuv420` par défaut : pour garder l'alpha dans un overlay vers ProRes/WebM, mettre `format=auto` (ou `rgb`) puis `format=yuva444p10le`.
- `xfade` refuse des entrées de fps/taille/pix_fmt différents → normaliser avant (`fps=30,scale=…,format=yuv420p,settb=AVTB`).
- `xfade offset` = instant **dans le flux 1** où commence la transition (= durée(A) − durée de transition).
- `loudnorm` sans `-ar` → sortie en 192 kHz.
- `-r` en entrée d'une séquence ≠ `-framerate` : utiliser `-framerate`.
- `-c copy` + `-ss` = coupe sur keyframe (imprécis) → réencoder pour une coupe à la frame.
- GIF : toujours palettegen/paletteuse ; limiter fps (12–15) et largeur (≤ 480–600 px).
- Couleurs ASS en `&HAABBGGRR` (alpha inversé : `00` = opaque, ordre **BGR**).

## Liens
- Outils : [[After Effects]], [[Remotion]], [[Manim]], [[Blender]], [[Lottie]], [[librosa]], [[WhisperX]]
- Principes : [[Rythme et sync audio]], [[Timing et durées]]
- Workflows : [[Pipeline - Export final multi-formats avec FFmpeg]], [[Pipeline - Audio vers vidéo synchronisée]], [[Sous-titres mot à mot (pipeline WhisperX)]]
- Source : [[FFmpeg-FFmpeg]]

## 💎 À retenir
- Séquence → MP4 : `-framerate 30 -i %04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart`.
- Alpha : **ProRes 4444** (`prores_ks -profile:v 4444 -pix_fmt yuva444p10le`) pour le montage, **VP9 `yuva420p`** pour le web.
- 9:16 : `scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2` (fit) ou `…=increase,crop=1080:1920` (fill).
- GIF : `palettegen` → `paletteuse` (bayer), 15 fps, 480 px.
- Son réseaux : `loudnorm` 2 passes, I=−14, TP=−1, puis `-ar 48000`.
