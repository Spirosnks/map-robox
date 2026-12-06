---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-scrolltrigger
licence: MIT
tags: [motion, gsap, scroll, scrolltrigger, parallax, pin]
---
# GSAP — ScrollTrigger
> Lier tweens et timelines au scroll : déclenchement, scrub, pin, batch, scroll horizontal simulé. Le standard de fait pour le storytelling au scroll.

## Quand l'utiliser
- Révélations au scroll, sections épinglées, parallax, progress bars, scroll horizontal « fake ».
- Pour un simple « apparaît quand visible » sur beaucoup d'éléments : `ScrollTrigger.batch()` (alternative à IntersectionObserver).

## Règles clés
- `gsap.registerPlugin(ScrollTrigger)` une fois.
- **start / end** = `"<position trigger> <position viewport>"` : `"top center"`, `"bottom 80%"`, `"top top"`. Aussi : nombre (px absolus de scroll), relatif `"+=300"` / `"+=100%"` (hauteur du scroller), `"max"`, fonction, `clamp(...)` (3.12+) pour rester dans les bornes de la page.
- Défauts : `start: "top bottom"` (ou `"top top"` si `pin: true`), `end: "bottom top"`, `toggleActions: "play none none none"`.
- **toggleActions** = 4 actions dans l'ordre **onEnter, onLeave, onEnterBack, onLeaveBack** ∈ `play pause resume reset restart complete reverse none`.
- **scrub** : `true` = progression collée au scroll ; nombre = secondes de rattrapage (`scrub: 1` = lissage doux). **scrub et toggleActions sont exclusifs** (si les deux : scrub gagne).
- **pin** : `true` épingle le trigger ; `pinSpacing: true` (défaut) ajoute un spacer ; **ne pas animer l'élément épinglé lui-même**, animer ses enfants.
- `snap` : `0.25`, tableau, `"labels"`, ou `{ snapTo, duration, delay, ease }`.
- Autres : `endTrigger`, `horizontal`, `scroller`, `once`, `id` (+ `ScrollTrigger.getById`), `toggleClass`, `refreshPriority`, callbacks `onEnter/onLeave/onEnterBack/onLeaveBack/onUpdate/onToggle/onRefresh/onScrubComplete` (reçoivent l'instance : `progress`, `direction`, `isActive`, `getVelocity()`).
- **refresh** : auto sur resize (debounce **200 ms**) ; manuel `ScrollTrigger.refresh()` après chargement d'images/polices/contenu. Les refresh se font dans l'ordre de création → créer **de haut en bas** ou fixer `refreshPriority` (petit = premier).

## Patterns / Code
```js
// Section épinglée pilotée par une timeline
const tl = gsap.timeline({
  scrollTrigger: { trigger: ".story", start: "top top", end: "+=2000", scrub: 1, pin: true }
});
tl.from(".step1", { autoAlpha: 0, y: 50 }).to(".step1", { autoAlpha: 0 }).from(".step2", { autoAlpha: 0, y: 50 });

// Révélations en lot
ScrollTrigger.batch(".card", {
  start: "top 80%",
  interval: 0.1, batchMax: 4,
  onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.1, overwrite: true }),
  onLeaveBack: (els) => gsap.set(els, { autoAlpha: 0, y: 50, overwrite: true })
});
```
`batch()` : callbacks reçoivent `(targets[], triggers[])` ; ne pas passer `trigger`, `scrub`, `snap`, `toggleActions`, `animation`…

**Scroll horizontal simulé (containerAnimation)** — version corrigée (l'exemple d'origine contient une coquille `Max.max` et met une valeur en px dans `xPercent`) :
```js
const track = document.querySelector(".track");
const scrollTween = gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth),
  ease: "none",                         // OBLIGATOIRE
  scrollTrigger: {
    trigger: ".h-section", pin: true, scrub: true,
    end: () => "+=" + (track.scrollWidth - window.innerWidth),
    invalidateOnRefresh: true           // (complément) recalcule au resize
  }
});
gsap.to(".panel-3 .title", {
  y: -50,
  scrollTrigger: { containerAnimation: scrollTween, trigger: ".panel-3", start: "left center", toggleActions: "play none none reset" }
});
```
Pas de `pin` ni `snap` sur les triggers basés sur `containerAnimation`.

**scrollerProxy** : pour une lib de smooth scroll tierce — getters/setters `scrollTop`/`scrollLeft`, `getBoundingClientRect`, `pinType: "fixed"` (si pins qui tremblent) ou `"transform"` (si pins qui ne tiennent pas), et **impérativement** `lib.addListener(ScrollTrigger.update)`. ScrollSmoother (GSAP) n'en a pas besoin.

## Pièges à éviter
- ScrollTrigger sur un tween **enfant** d'une timeline → à mettre sur la timeline.
- Ease ≠ `"none"` sur l'animation horizontale du `containerAnimation` → décalage scroll/position.
- Oublier `refresh()` après contenu dynamique ; créer les triggers dans le désordre sans `refreshPriority` (pin spacing faux).
- Laisser `markers: true` en prod.
- SPA : `ScrollTrigger.getAll().forEach(t => t.kill())` ou mieux `ctx.revert()` au changement de page.

## Liens
[[GSAP]] · [[GSAP - Timeline]] · [[GSAP - Plugins (scroll, UI, physique, dev)]] · [[GSAP - React (useGSAP)]] · [[GSAP - Performance]] · [[Web - Landing page animée au scroll]] · [[Web - Scroll horizontal épinglé]] · [[Motion (Framer Motion)]] (alternative `useScroll`)

## 💎 À retenir
`start/end` = « trigger viewport », scrub **ou** toggleActions, pin sur un wrapper et on anime ses enfants, `ease: "none"` pour tout ce qui suit le scroll 1:1, refresh dans l'ordre de la page. `scrub: 1` est le bon défaut « premium ».
