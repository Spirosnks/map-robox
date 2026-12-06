---
type: skill
source: iart-ai/motion-skills
url: https://github.com/iart-ai/motion-skills
licence: MIT
tags: [verify-loop, playwright, ffprobe, contact-sheet, qa]
---
# iArt — Boucle deliver-and-verify

> Trois scripts bash minimalistes pour qu'un agent **vérifie** son livrable au lieu d'espérer : figer une page à un instant, juxtaposer début/milieu/fin, et affirmer les specs réelles du MP4.

## Quand l'utiliser
À la fin de chaque itération d'une animation HTML (GSAP/SVG) ou d'un rendu vidéo (Remotion/Manim).

## Règles clés
| Script | Tier | Rôle |
|---|---|---|
| `seek-shot.sh anim.html 0 1.5 3` | Léger (HTML autonome) | ouvre `file://…?t=N` ; la page fait `tl.pause(); tl.seek(t)` ; capture `frame-<t>.png` |
| `contact-sheet.sh sheet.png f1.png f2.png …` | tous | `ffmpeg … hstack` : début \| milieu \| fin côte à côte |
| `probe-mp4.sh out.mp4 1080x1920 30` | Lourd (Remotion/Manim) | lit largeur/hauteur/codec/fps/durée via ffprobe ; échoue si ≠ attendu (tolérance fps ±0,5) ; avertit si codec ≠ h264 |
Devise : « *Renders lie; the file doesn't.* »
Questions à se poser sur la planche : correspond au brief ? texte rogné ? hors cadre ? FOUC (police pas chargée) ? la boucle raccorde-t-elle (frame de fin = frame de début) ?

## Patterns / Code
Harnais `?t=N` à mettre dans une page GSAP (complément, d'après la description du script) :
```js
const tl = gsap.timeline({ paused: true });
// … construire la timeline …
const t = new URLSearchParams(location.search).get('t');
document.fonts.ready.then(() => { t !== null ? tl.seek(parseFloat(t)) : tl.play(); });
```
Remotion :
```bash
npx remotion still Short out/f-hook.png --frame=10 --props='{...}'
npx remotion still Short out/f-end.png  --frame=L  --props='{...}'
scripts/contact-sheet.sh sheet.png out/f-hook.png out/f-end.png
npx remotion render Short out/short.mp4 --props='{...}'
scripts/probe-mp4.sh out/short.mp4 1080x1920 30
```
Manim : `manim -s -ql scene.py MyScene` (dernière frame) puis `probe-mp4.sh`.
GIF déterministe d'un reel GSAP (`showcase-to-gif.mjs`) : mettre en pause `gsap.globalTimeline`, la positionner à chaque temps (`globalTimeline.time(t)`), capturer, puis `ffmpeg` palettegen.

## Pièges à éviter
- `contact-sheet.sh` exige des images de même hauteur (même rendu).
- Le `--wait-for-timeout=600` de seek-shot peut être trop court si les polices sont lourdes.
- 3 frames ne suffisent pas pour juger une transition : compléter par un scrub dense (voir [[Claude Motion - Boucle de revue visuelle]]).

## Liens
[[Général - Boucle de revue par planches contact]] · [[GSAP]] · [[Remotion]] · [[Manim]] · [[FFmpeg]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Toute animation livrée doit être *seekable* (`?t=N` ou rendu frame-exact) et le MP4 final doit passer un `ffprobe` contre le contrat (résolution, fps, codec).
