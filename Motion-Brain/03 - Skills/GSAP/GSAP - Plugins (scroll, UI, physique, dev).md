---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-plugins
licence: MIT
tags: [motion, gsap, plugins, flip, draggable, observer, scrollsmoother]
---
# GSAP — Plugins (scroll, UI, physique, eases, dev)
> Vue d'ensemble des plugins GSAP hors texte et SVG : ScrollTo, ScrollSmoother, Flip, Draggable, Inertia, Observer, eases additionnels, physique, GSDevTools, Pixi. Tous gratuits.

## Quand l'utiliser
- Scroll-to animé, smooth scroll, transitions de layout (FLIP), drag/lancer, gestes swipe, debug de timeline.
- Texte → [[GSAP - SplitText et ScrambleText]] ; SVG → [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]] ; ScrollTrigger → [[GSAP - ScrollTrigger]].

## Règles clés
**Licence & install** : tous les plugins (ex-Club inclus) sont **gratuits, usage commercial compris**, dans le paquet public `gsap` : `import { Flip } from "gsap/Flip"`. Ne jamais générer de `.npmrc` avec token GreenSock ni pointer vers `npm.greensock.com`.
**Enregistrement** : `gsap.registerPlugin(A, B, C)` une fois, avant usage, hors des composants qui re-rendent.

| Plugin | Usage | Paramètres clés |
|---|---|---|
| **ScrollToPlugin** | scroller window/conteneur | `scrollTo: { y: 500 \| "#id" \| "max", offsetY: 50 }` |
| **ScrollSmoother** | smooth scroll natif-like | requiert ScrollTrigger + DOM `#smooth-wrapper > #smooth-content` ; éléments `position: fixed` hors wrapper. (complément, d'après les types) `smooth`, `smoothTouch`, `effects` (`data-speed`/`data-lag`), `normalizeScroll` |
| **Flip** | animer entre 2 états de layout | `Flip.getState()` → changer le DOM → `Flip.from(state, { duration, ease, absolute, nested, scale, simple })` ; aussi `fade`, `prune`, `spin`, `onEnter/onLeave`, `toggleClass`, `zIndex` |
| **Draggable** | drag, rotation, scroll | `type: "x" \| "y" \| "x,y" \| "rotation" \| "scroll"`, `bounds`, `inertia`, `edgeResistance` 0–1, callbacks `onDrag…`, `onThrow…` |
| **InertiaPlugin** | élan après lâcher | avec Draggable `inertia: true` ; ou `InertiaPlugin.track(".box", "x")` puis `gsap.to(obj, { inertia: { x: "auto" } })` |
| **Observer** | normaliser wheel/touch/pointer | `onUp/onDown/onLeft/onRight`, `tolerance` (défaut 10 px), `type: "wheel,touch,pointer"` |
| **CustomEase** | courbe sur mesure | bezier `".17,.67,.83,.67"` ou path SVG |
| **EasePack** | `SlowMo`, `RoughEase`, `ExpoScaleEase` | |
| **CustomWiggle / CustomBounce** | oscillations / rebonds paramétrables | |
| **Physics2D** | projectiles | `physics2D: { velocity: 250, angle: 80, gravity: 500 }` |
| **PhysicsProps** | physique par propriété | `physicsProps: { x: { velocity: 100, end: 300 } }` |
| **GSDevTools** | scrubber de debug | `GSDevTools.create({ animation: tl })` — **jamais en prod** |
| **PixiPlugin** | objets PixiJS | `pixi: { x, y, scale }` |
(complément, vu dans le dépôt GSAP 3.15.1) existent aussi **TextPlugin**, **CSSRulePlugin**, **EaselPlugin**, **MotionPathHelper**.

## Patterns / Code
```js
gsap.registerPlugin(Flip);
const state = Flip.getState(".grid .item");
grid.classList.toggle("is-list");                 // changement de layout
Flip.from(state, { duration: 0.5, ease: "power2.inOut", absolute: true, stagger: 0.03 });

gsap.registerPlugin(Draggable, InertiaPlugin);
Draggable.create(".card", { type: "x,y", bounds: "#stage", inertia: true, edgeResistance: 0.65 });
```

## Pièges à éviter
- Utiliser un plugin non enregistré (échec silencieux ou erreur selon le bundler).
- Livrer GSDevTools / MotionPathHelper en production.
- Ne pas `revert()` les instances (SplitText, Draggable…) au démontage.
- **Contradiction possible** : la skill annonce `Flip.from({ scale })` « défaut `true` ». (complément) La doc officielle de Flip indique que, par défaut, Flip redimensionne via width/height et que `scale: true` est l'option pour passer par scaleX/scaleY (plus performant mais déforme le contenu) — à vérifier sur gsap.com avant de s'y fier. La description de `nested` (« seul le premier niveau est mesuré ») est elle aussi approximative : `nested: true` sert quand des éléments imbriqués sont flippés ensemble, pour compenser le mouvement du parent.

## Liens
[[GSAP]] · [[GSAP - ScrollTrigger]] · [[GSAP - SplitText et ScrambleText]] · [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]] · [[Motion (Framer Motion)]] (équivalent de Flip : `layout` / `layoutId`) · [[Easing]]

## 💎 À retenir
**Flip** (getState → DOM → from) est la réponse GSAP aux layout animations de Motion ; **Observer** sert aux expériences « une section par geste » sans scroll natif ; **GSDevTools** est l'outil de réglage du timing. Tout est gratuit et dans `gsap`.
