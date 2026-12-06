---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-performance
licence: MIT
tags: [motion, gsap, performance, 60fps, jank]
---
# GSAP — Performance
> Garder 60 fps : animer transform/opacity, `quickTo` pour les valeurs mises à jour en continu, will-change ciblé, stagger plutôt que N tweens, ScrollTrigger sobre.

## Quand l'utiliser
- Jank, FPS bas sur mobile, suiveurs de souris, listes longues, pages chargées en ScrollTriggers.

## Règles clés
- **Compositor-friendly** : `x`, `y`, `scale`, `rotation`, `skew`, `opacity`. **À éviter** pour bouger : `width`, `height`, `top`, `left`, `margin`, `padding` (layout à chaque frame).
- `will-change: transform` en CSS **uniquement** sur ce qui anime (pas de `force3D`/will-change « au cas où »).
- Lecture puis écriture du DOM, jamais entrelacées (layout thrashing).
- `stagger` > plusieurs tweens à `delay` manuel ; réutiliser les timelines ; ne pas créer de timeline par frame.
- **`gsap.quickTo()`** pour les props mises à jour très souvent (souris) : un seul tween réutilisé.
- ScrollTrigger : `pin` coûte (promotion de couche) → épingler le minimum ; `scrub: 1` lisse ; `refresh()` seulement quand le layout change (debounce).
- Mettre en pause/tuer ce qui est hors écran ou inactif.

## Patterns / Code
```js
const xTo = gsap.quickTo(".cursor", "x", { duration: 0.4, ease: "power3" });
const yTo = gsap.quickTo(".cursor", "y", { duration: 0.4, ease: "power3" });
addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); });
```
(complément) Pour des centaines d'éléments sans DOM (particules), animer des objets JS et dessiner en canvas/WebGL ([[Three.js]], PixiPlugin) plutôt que des nœuds DOM. `gsap.ticker.lagSmoothing()` règle le comportement après un onglet inactif.

## Pièges à éviter
- `gsap.to()` dans chaque `pointermove` (crée des centaines de tweens) → `quickTo`.
- Centaines de ScrollTriggers non testés sur mobile bas de gamme.
- Pas de cleanup → tweens et triggers fantômes.

## Liens
[[GSAP]] · [[GSAP - Utils]] · [[GSAP - ScrollTrigger]] · [[Motion - performance-audit (MotionScore)]] (grille S→F applicable aussi à GSAP) · [[GSAP vs Motion vs CSS]]

## 💎 À retenir
Transform + opacity, `quickTo` pour la souris, will-change chirurgical, un pin de moins. La grille MotionScore (S = compositor only, F = layout forcé chaque frame) est un bon vocabulaire commun pour auditer aussi du GSAP.
