---
type: skill
source: iart-ai/web-animation-skills
url: https://github.com/iart-ai/web-animation-skills
licence: MIT
tags: [web, svg, draw-on, morph, motion-path, smil, svgo, lottie, dotlottie, bodymovin, after-effects]
---
# iArt — SVG et Lottie (`svg-animation`, `lottie-animation`)

> Le vectoriel animé sous ses deux formes : SVG piloté par CSS, SMIL ou GSAP (tracé, morphing, trajectoire, dégradés et filtres), et Lottie via le runtime **dotLottie** (lecture, segments, scroll, thèmes, checklist d'export After Effects).

## Quand l'utiliser
- Icônes, logos, signatures, cartes qui se dessinent ; bascule d'icône ; objet qui suit un chemin.
- Livrer une animation After Effects sur web/iOS/Android/React Native ; illustration en boucle, onboarding, icône à états ; lecture pilotée par le scroll ; recoloration sans ré-export.

## Règles clés
### SVG
- **Tracé (draw-on)** : `stroke-dasharray = stroke-dashoffset = longueur`, puis offset → 0. Fraction visible = `1 − offset / longueur` (au scroll : `offset = longueur × (1 − progress)`).
- Longueur : `path.getTotalLength()` (ignore les transforms CSS) ou, sans JS, `pathLength="1"` puis `dasharray: 1; dashoffset: 1`. Marge `len + 1` si la fin ne se ferme pas.
- Un `d` composé (plusieurs `M`) trace **tous les sous-chemins en même temps** : séparer en `<path>` avec `animation-delay` échelonné. `<text>` doit être vectorisé.
- **Morphing** : sans bibliothèque, les deux `d` doivent avoir les mêmes commandes en même nombre. Sinon **MorphSVG** (`shapeIndex: "auto"`, `type: "rotational"`, 0,8-0,9 s, `power2.inOut`) ou **Flubber** (`interpolate(a, b, { maxSegmentLength: 2 })`).
- Bascule d'icône maîtrisée (hamburger ↔ croix) : animer des transforms sur trois `<line>`, 0,25 s, avec `transform-box: fill-box; transform-origin: center`.
- **Trajectoire** : GSAP MotionPath (`align`, `alignOrigin: [0.5, 0.5]`, `autoRotate`, `start/end`), CSS `offset-path` + `offset-distance` + `offset-rotate: auto`, ou SMIL `<animateMotion rotate="auto"><mpath/>`.
- Filtres (`feDisplacementMap`, `feGaussianBlur`) = coûteux en paint, à doser.

| Besoin | Choix |
|---|---|
| tracé ou fondu déclaratif simple | CSS |
| asset autonome, y compris dans `<img>` | SMIL |
| coordonné, scrubbable, lié au scroll | GSAP |
| morph à points dépareillés | MorphSVG ou Flubber |

### Lottie
- `.json` = sortie Bodymovin brute ; `.lottie` = conteneur zippé (**souvent 60-80 % plus léger**), multi-animations, images et thèmes. Runtime recommandé : `@lottiefiles/dotlottie-web` (canvas + WASM) ; `lottie-web` seulement pour le rendu SVG d'un vieux `.json`.
- `totalFrames`, `duration` et segments ne sont valides qu'**après l'événement `load`**.
- États d'icône : une plage de frames par état dans un seul fichier, `setSegment` + `play`, écouter `complete` pour retomber sur la boucle d'attente. Ou machine à états embarquée (`stateMachineLoad` / `stateMachineStart`).
- Scroll : `autoplay: false` puis `setFrame(p × (totalFrames − 1))` ; `freeze()` / `unfreeze()` via `IntersectionObserver` hors écran.
- Thèmes : `setTheme("dark")` sur un `.lottie` à thèmes embarqués ; le patch manuel des couleurs (`shapes[].it[].c.k`, RGBA normalisé 0-1) est fragile.
- Poids du fichier = complexité des tracés et nombre de keyframes, **pas la durée**.
- Parité mobile : `lottie-ios` (`play(fromFrame:toFrame:)`), `lottie-android` (`setMinAndMaxFrame`), `lottie-react-native` (`progress` animé).

## Patterns / Code
Tracé sans JS :
```svg
<path d="…" pathLength="1" fill="none" stroke="#111"
      style="stroke-dasharray:1; stroke-dashoffset:1; animation:draw 1.4s ease forwards"/>
```
MotionPath :
```js
gsap.to("#rocket", { duration: 4, repeat: -1, ease: "none",
  motionPath: { path: "#track", align: "#track", autoRotate: true, alignOrigin: [0.5, 0.5] } });
```
dotLottie + segments :
```js
const dl = new DotLottie({ canvas, src: "/btn.lottie", autoplay: true, loop: true,
  useFrameInterpolation: true, renderConfig: { autoResize: true } });
dl.setSegment(30, 90);                         // boucle « chargement »
function success() { dl.setLoop(false); dl.setSegment(91, 140); dl.play(); }
```
SVGO réglé pour l'animation : `removeViewBox: false`, `cleanupIds: false`, `mergePaths: false`, `convertShapeToPath: false`, `removeHiddenElems: false`, `inlineStyles: false`, plus `removeDimensions` et `prefixIds`.
Gel pour capture : SMIL `svg.pauseAnimations(); svg.setCurrentTime(t)` ; CSS `animation-delay: -t` + `animation-play-state: paused`.

## Pièges à éviter
- SVG en `<img src>` : inaccessible au CSS/JS externe, seul le SMIL ou le CSS interne s'y anime. Inliner.
- Le dashoffset n'agit que sur un **trait** (`fill: none; stroke`), pas sur un contour rempli.
- Plusieurs SVG inlinés partageant des ids de dégradé/filtre : la dernière définition gagne pour tous → `prefixIds`.
- Sans `transform-box: fill-box`, l'origine de rotation est celle du viewport SVG.
- Export AE non supporté par les runtimes : **expressions** (à convertir en keyframes), la plupart des effets (flous, glows, distorsions, particules), calques 3D et caméra, time remapping, calques d'ajustement, styles de calque, audio. Les mattes fonctionnent mais coûtent.
- Tester l'export dans l'aperçu LottieFiles **et** dans le runtime cible : les rendus diffèrent entre web, iOS et Android.
- **Contradiction de version** : la skill dit MorphSVG « gratuit depuis GSAP 3.12 » ; c'est la 3.13 (complément ; API à jour dans [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]]).
- Reduced motion : afficher l'état final tracé (`animation: none; stroke-dashoffset: 0`).

## Liens
- Confirme [[Pipeline - After Effects vers Lottie]] et [[Lottie]] ; la liste des fonctions AE non supportées recoupe [[LottieFiles - Qualité, accessibilité et dépannage]]. Le vault documentait surtout `lottie-web` ([[airbnb-lottie-web]]) : cette skill ajoute l'API dotLottie.
- [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]] · [[Scrolltide - Tracé dessiné et reel latéral]] · [[Remotion - Lottie]] · [[After Effects]] · [[iArt - Explainer - Whiteboard et tracés]]
- Pack : [[iArt - Web - GSAP, ScrollTrigger et Lenis]] · [[iArt Motion Skills - index]].

## 💎 À retenir
SVG : `pathLength="1"` pour un tracé sans mesure, MorphSVG ou Flubber dès que les points ne correspondent pas, SVGO avec `cleanupIds` et `mergePaths` désactivés. Lottie : livrer du `.lottie` sur le runtime dotLottie, piloter par segments, et purger expressions et effets avant l'export.
