---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/patterns/film.md
licence: MIT
tags: [web, scroll, frame-sequence, canvas, webp, ffmpeg, speed-ramp, performance]
---
# Scrolltide - Scroll film (séquence d'images)

> Un film que le visiteur « joue » avec la scrollbar (travelling, objet qui tourne, révélation), rendu par **séquence d'images WebP dessinées sur canvas** plutôt que par `<video>`, avec un **remappage monotone scroll → secondes de film** qui crée des tenues et des accélérations. C'est toute la page NAÏADE (481 frames) et 62 builds de la bibliothèque.

## Quand l'utiliser
Travelling caméra, produit qui pivote, reveal cinématographique pilotés par le scroll ; quand on dispose d'un plan continu (filmé ou généré).

## Règles clés
- **Frames, pas vidéo** : écrire `currentTime` à chaque tick déclenche des seeks asynchrones qui sautent ou s'agglutinent en scroll rapide ; une frame décodée = un index de tableau + un `drawImage`. Réencoder les frames en vidéo → le scrub devient bouillie.
- Source : un plan continu, sans cut, mouvement lent, sujet tenu dans le cadre. **12–20 s à 24 fps = 290–480 frames** (fourchette de la bibliothèque).
- Deux coupes : `d` paysage **1600 px** de large (WebP q72), `m` portrait 9:16 **720 px** (q70). Cible **15–40 Ko par frame**.
- **Chargement grossier → fin** : frames prioritaires, puis 1 frame sur 32, 16, 8… ; **6 workers** en parallèle ; la toute première frame seule d'abord.
- Garder des `HTMLImageElement`, **pas des `ImageBitmap`** : un bitmap fige ses pixels décodés (~5.7 Mo à 1600×900) → 480 = crash mobile.
- Peindre la **frame disponible la plus proche** ; `drawCover` = object-fit cover avec **point focal** (fx, fy) gardé dans le cadre ; canvas à `devicePixelRatio` plafonné à 2.
- **Speed ramps** : beats `[progression, secondes]` interpolés par une **cubique monotone (Fritsch–Carlson)** → chaque rampe est easée et le film ne peut jamais reculer quand on scrolle vers l'avant. Paire plate = **tenue** (là où une carte produit ou une ligne de copie s'affiche).
- **Preloader** levé quand une *répartition* de frames est décodée (1 sur 16 ≈ 30 frames), **abandon après 6 s** ; première frame peinte derrière.
- Stage typique : **600svh**.

## Patterns / Code
```bash
ffmpeg -i film.mp4 -vf "fps=24,scale=1600:-2" -c:v libwebp -quality 72 -compression_level 6 -f image2 public/frames/d/f%03d.webp
ffmpeg -i film.mp4 -vf "fps=24,crop=ih*9/16:ih:(iw-ih*9/16)*0.5:0,scale=720:-2" -c:v libwebp -quality 70 -compression_level 6 -f image2 public/frames/m/f%03d.webp
```
Beats réels de NAÏADE (`src/lib/timeline.ts`, film de 20 s) :
```js
export const BEATS = [
  [0, 0], [0.055, 0],   // le hero tient pendant que son texte se floute
  [0.17, 5],            // push + grue jusqu'au visage
  [0.25, 10],           // push rapide vers la boucle d'oreille
  [0.39, 10],           // tenue — carte 01
  [0.49, 15],           // descente le long du cou
  [0.63, 15],           // tenue — carte 02
  [0.73, 20],           // jusqu'à la main (bague)
  [0.87, 20],           // tenue — carte 03
  [0.955, 0],           // rembobinage rapide au plan large
  [1, 0],
];
// cartes : entrée easeOutCubic sur ~0.034 de progression, sortie en 1 − t³ sur ~0.026
const CARDS = [{ inA: 0.262, inB: 0.296, outA: 0.362, outB: 0.388, side: 'left' }, /* … */];
// point focal du bijou par seconde de film, pour garder le sujet visible quand une carte réduit le film
const FOCAL = [[0, .5, .5], [5, .5, .36], [10, .44, .56], [15, .475, .8], [20, .38, .47]];
```
Branchement :
```js
const at = createRemap(BEATS);                         // u → secondes (monotone)
const set = innerWidth / innerHeight < 0.8 ? 'm' : 'd';
drive(stage, p => { lastIndex = Math.min(COUNT - 1, Math.round(at(p) * 24)); paint(lastIndex); });
```

## Pièges à éviter
- Interpolation linéaire progression → frame : chaque partie du film coûte le même scroll, aucune tenue, aucun rythme.
- Spline non monotone (Catmull-Rom) : le film peut reculer pendant qu'on avance.
- Un recadrage portrait fixe qui perd le sujet → crop mobile animé, ou rendre le film deux fois (une par ratio).
- Contradiction apparente : le rembobinage de NAÏADE (`[0.87, 20] → [0.955, 0]`) fait **reculer** le film en scrollant vers l'avant ; c'est voulu (rewind) et n'enfreint pas la monotonie *par segment* de Fritsch–Carlson (chaque segment reste monotone), mais contredit la formule « ne peut jamais reculer ».
- Checks : scroll rapide de haut en bas sans frame vide ni flash ; scroll lent dans chaque tenue ; réseau Fast 3G → preloader levé en < 6 s ; sur téléphone, le set `m` est chargé.

## Liens
[[Scrolltide - Moteur de scroll]] · [[FFmpeg]] · [[Easing]] · [[Timing et durées]] · [[Scrolltide - Les 9 builds de la bibliothèque]] · [[Three.js]] (alternative 3D temps réel)

## 💎 À retenir
**Séquence WebP (1600 px / 720 px portrait, 15–40 Ko, 290–480 frames) + chargement grossier→fin + cubique monotone pour les speed ramps** : les paires plates sont les tenues où la copie apparaît. Jamais `currentTime` pour scrubber, jamais d'`ImageBitmap` par centaines.
