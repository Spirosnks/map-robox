---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-plugins
licence: MIT
tags: [motion, gsap, svg, morph, drawsvg, motionpath, logo]
---
# GSAP — SVG : DrawSVG, MorphSVG, MotionPath
> Les trois plugins SVG de GSAP : tracer un contour (DrawSVG), morpher une forme en une autre (MorphSVG), faire suivre un chemin (MotionPath). Le kit de base de l'animation de logo et d'icônes.

## Quand l'utiliser
- Logo qui se dessine, signature, icône qui se transforme (play→pause, menu→close), objet qui suit une trajectoire.

## Règles clés
**DrawSVG** — anime `stroke-dashoffset/dasharray`. La valeur décrit le **segment visible** `"début fin"` (% ou longueur) : `"0% 100%"` plein, `"20% 80%"` milieu ; `"100%"` ≡ `"0% 100%"` ; `0` = rien.
- Éléments : path, line, polyline, polygon, rect, ellipse. **Il faut un `stroke` + `stroke-width` visibles.**
- Utilitaires : `DrawSVGPlugin.getLength(el)`, `getPosition(el)`.

**MorphSVG** — interpole l'attribut `d` ; nombres de points différents OK (conversion en béziers cubiques).
| Option | Rôle |
|---|---|
| `shape` | cible (sélecteur, élément, path data, points) — seule requise |
| `type` | `"linear"` (défaut) / `"rotational"` (évite les plis) |
| `map` | `"size"` (défaut) / `"position"` / `"complexity"` |
| `shapeIndex` | décale le point de départ ; tableau si multi-segments ; `"log"` pour afficher la valeur auto ; utilitaire `findShapeIndex()` |
| `smooth` (3.14+) | `80`, `"auto"` ou `{ points, redraw, persist }` |
| `curveMode` (3.14+) | interpole angle/longueur des poignées (anti-plis) |
| `origin` | origine du mode rotational, `"50% 50%"` |
| `precision` | décimales, défaut 2 |
| `precompile` | chemins précalculés (`"log"` une fois) pour morphs lourds |
| `render` + `updateTarget: false` | rendu canvas |
- `MorphSVGPlugin.convertToPath("circle, rect, ellipse, line")` avant de morpher des primitives.

**MotionPath** — `motionPath: { path, align, alignOrigin: [0.5, 0.5], autoRotate, curviness (0–2), start, end }` ; `path` accepte aussi un tableau de points. `MotionPathHelper` = éditeur visuel de dev.

## Patterns / Code
```js
gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin);

const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
tl.from("#logo path", { drawSVG: 0, duration: 1.2, stagger: 0.1 })
  .to("#icon", { morphSVG: { shape: "#icon-close", type: "rotational" }, duration: 0.6 })
  .to(".dot", { motionPath: { path: "#route", align: "#route", alignOrigin: [0.5, 0.5], autoRotate: true }, duration: 2, ease: "none" });
```

## Pièges à éviter
- DrawSVG n'agit que sur le **trait**, pas le remplissage ; contenu de `<use>` non modifiable ; préférer des paths à un seul segment.
- Morph qui se « retourne » / se croise → régler `shapeIndex` (log puis coller la valeur), essayer `type: "rotational"` ou `curveMode`.
- `precompile` n'accélère que le **démarrage**, pas le jank pendant le tween (simplifier le SVG).
- `svgOrigin` vs `transformOrigin` : un seul des deux.

## Liens
[[GSAP]] · [[GSAP - Plugins (scroll, UI, physique, dev)]] · [[Lottie]] (alternative export AE) · [[After Effects]] · [[Easing]] · [[12 principes de l'animation]]

## 💎 À retenir
DrawSVG = « segment visible », MorphSVG = régler `shapeIndex` avant tout, MotionPath = `ease: "none"` + `autoRotate` pour un suivi naturel. C'est ce trio qui rend GSAP imbattable sur le SVG face à Motion et CSS.
