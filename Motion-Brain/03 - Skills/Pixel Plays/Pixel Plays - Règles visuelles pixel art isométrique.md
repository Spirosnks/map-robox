---
type: skill
source: amirmushichge/pixel-plays
url: https://github.com/amirmushichge/pixel-plays
licence: MIT
tags: [pixel-art, isometric, dithering, color-ramp, canvas, stepped-animation]
---
# Pixel Plays — Règles visuelles pixel art isométrique

> Les règles du README et leurs paramètres réels dans `engine.js` : petite résolution, caméra ortho 30°, rampes de couleur teintées, dither Bayer, ombres dures, contours par z-buffer, vent animé à 8 fps.

## Quand l'utiliser
Pour produire une vidéo ou une boucle au look « diorama pixel » (explainer lo-fi, intro de jeu, illustration animée).

## Règles clés
| Règle | Valeur |
|---|---|
| Scène | un petit lieu qui flotte sur **blanc pur**, aucune UI autour, bord irrégulier dithéré qui se dissout dans le blanc |
| Résolution | canvas **360×280**, upscale nearest-neighbour, **échelle entière** du device pixel |
| Caméra | orthographique fixe à **30°** (`SIN = 0.5`, `COS = √3/2`), échelle 10 px/unité |
| Ombrage | rasteriseur avec z-buffer, **4 niveaux d'ombre** + reflet, dither **Bayer 4×4** |
| Ombres portées | longues, dures, **vers la droite de l'écran** (`shadowX 1.3`, `shadowY −0.12`) |
| Rampes de couleur | teintées : ombres qui dérivent vers le **violet** (`COOL [46,38,84]`), lumières vers le **jaune chaud** (`WARM [255,232,180]`) ; 5 crans : ×0,4 +34 % froid · ×0,62 +18 % · ×0,84 +5 % · ×1 · ×1,1 +22 % chaud |
| Contours | depuis le z-buffer : un objet assombrit sa silhouette sur le sol (teinte ×0,68/0,66/0,76) ; **rim chaud** sur les bords haut-gauche au-dessus d'un autre objet ; le sol n'est jamais touché (pas de halo) |
| Grandes surfaces | tons très rapprochés (sinon le dither devient un damier) |
| Personnages | nets : bandes plates **sans dither**, silhouette sombre sur leurs propres pixels, motifs ≥ 3 px |
| Une action | une action physique lisible par jeu |
| Mouvement ambiant | seulement les plantes : herbe et feuilles bougent **en pixels entiers à 8 fps** (« doit sembler animé à la main, pas simulé ») ; arrêt sous `prefers-reduced-motion` |
| Occlusion ambiante | précalculée (8 rayons à r = 2 et 4) |

## Patterns / Code
```js
const BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v => (v + .5) / 16);
const bayerAt = (ix, iy) => BAYER[(iy & 3) * 4 + (ix & 3)];
// niveau de rampe dithéré à partir d'un éclairage l ∈ [0,1]
const level = clamp(Math.floor(l * 4.4 + .2 + (bayerAt(ix, iy) - .5) * .7), 0, 4);
// animation « on 8s » : quantifier le temps
const WIND_FPS = 8; const tq = Math.floor(t * WIND_FPS) / WIND_FPS;
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
```
Transposer en motion design (complément) : rendre la scène à 360×280 puis upscaler ×3 ou ×4 avec `ffmpeg -vf scale=iw*4:ih*4:flags=neighbor` ; animer les personnages à 12 fps (on twos à 24) et l'ambiant à 8 fps pour garder le côté artisanal.

## Pièges à éviter
- Upscale non entier ou filtré (bilinéaire) : pixels baveux.
- Rampes trop espacées sur les aplats : damier.
- Dither sur les personnages : ils se fondent dans le décor.

## Liens
[[Couleur et contraste]] · [[Timing et durées]] · [[Accessibilité du mouvement]] · [[FFmpeg]] · [[Pixel Plays - index]]

## 💎 À retenir
Hue-shifting (ombres violettes, lumières jaunes) + Bayer 4×4 + upscale entier + ambiant à 8 fps = un look pixel cohérent et « fait main ».
