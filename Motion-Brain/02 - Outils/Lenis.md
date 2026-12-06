---
type: outil
source: scrolltide/ai-studio-skill
url: https://github.com/darkroomengineering/lenis
licence: MIT
tags: [outil, web, scroll, smooth-scroll, raf, scrollytelling]
---
# Lenis

> Bibliothèque JS de **smooth scroll** (Darkroom Engineering) qui lisse le défilement natif sans le détourner. Utilisée par tous les builds scroll de [[Scrolltide AI Studio - Index|Scrolltide]] comme seule modification du scroll, avancée depuis une boucle `requestAnimationFrame` unique.

## Quand l'utiliser
- Pages scroll-driven (stages épinglés, films en séquence d'images, parallaxe) où l'on veut un défilement doux et des liens d'ancre qui glissent.
- Avec [[GSAP]] ScrollTrigger ou en vanilla ; la doctrine Scrolltide : Lenis + une boucle maison, **pas** de ScrollTrigger (1 % des builds) ni `useScroll` de Motion (2 %).

## Règles clés
- Réglages Scrolltide : `new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 })`.
- Avancer Lenis **en premier** dans la boucle (`lenis.raf(time)`), puis notifier les sections.
- `prefers-reduced-motion: reduce` → **ne pas instancier Lenis** (scroll natif) ; les mappings scroll → style restent.
- Ancre : `lenis.scrollTo(target, { duration: 1.6 })`.
- Sans build : CDN épinglé `https://unpkg.com/lenis@1.3.11/dist/lenis.min.js` + `lenis.css`, puis `window.Lenis`.

## Patterns / Code
```js
import Lenis from 'lenis';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = reduced ? null : new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
const subs = new Set();
function loop(time) { lenis?.raf(time); subs.forEach(fn => fn(time)); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
```
(complément) Avec GSAP : `lenis.on('scroll', ScrollTrigger.update)` et `gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)` — schéma documenté par Lenis, non utilisé par Scrolltide.

## Pièges à éviter
- Deux libs de scroll en même temps (Lenis + Locomotive, ou deux boucles) : saccades.
- `position: sticky` meurt si un ancêtre a `overflow: hidden|auto|scroll` → utiliser `overflow-x: clip` sur `html, body`.
- Une transition CSS sur une propriété écrite chaque frame par la boucle : le mouvement traîne.
- Scroll-jacking : Lenis lisse, il ne doit jamais imposer de « pages » ou de vitesse.

## Liens
[[Scrolltide - Moteur de scroll]] · [[Scrolltide AI Studio - Index]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[Easing]]

## 💎 À retenir
Lenis = la seule couche autorisée entre l'utilisateur et le scroll : `lerp 0.09`, avancé en tête d'une boucle rAF unique, désactivé sous reduced-motion. Tout le reste lit `getBoundingClientRect()` et écrit des styles.
