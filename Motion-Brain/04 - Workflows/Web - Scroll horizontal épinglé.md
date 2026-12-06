---
type: workflow
source: greensock/gsap-skills
url: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
licence: n/a
tags: [workflow, web, gsap, scrolltrigger, horizontal]
---
# Web — Scroll horizontal épinglé (GSAP containerAnimation)
> Le scroll vertical fait défiler une bande horizontale de panneaux, avec des animations déclenchées par la position horizontale. Version corrigée de l'exemple des skills GSAP.

## Quand l'utiliser
- Galeries, timelines historiques, étapes produit. À réserver au desktop (sur mobile, souvent mieux de laisser une pile verticale via `matchMedia`).

## Règles clés
- L'animation horizontale **doit** être en `ease: "none"` (mapping 1:1 scroll ↔ position).
- Épingler la **section** (wrapper), animer la **piste** à l'intérieur.
- Distance = `piste.scrollWidth - innerWidth` ; en fonction + `invalidateOnRefresh: true` (complément) pour le resize.
- Triggers internes : `containerAnimation: scrollTween`, `start: "left center"` ; **pas de pin ni snap** sur ceux-ci.

## Patterns / Code
```html
<section class="h-section"><div class="track">
  <article class="panel">1</article><article class="panel">2</article><article class="panel">3</article>
</div></section>
```
```css
.h-section { overflow: hidden; }
.track { display: flex; width: max-content; }
.panel { width: 100vw; height: 100vh; flex: none; }
```
```js
const mm = gsap.matchMedia();
mm.add("(min-width: 900px)", () => {
  const track = document.querySelector(".track");
  const dist = () => track.scrollWidth - window.innerWidth;
  const scrollTween = gsap.to(track, {
    x: () => -dist(), ease: "none",
    scrollTrigger: { trigger: ".h-section", pin: true, scrub: 1, end: () => "+=" + dist(), invalidateOnRefresh: true }
  });
  gsap.utils.toArray(".panel h2").forEach((h) => {
    gsap.from(h, { y: 60, autoAlpha: 0, scrollTrigger: {
      trigger: h, containerAnimation: scrollTween, start: "left 70%", toggleActions: "play none none reverse" } });
  });
});
```
(complément) Ajouter `snap: 1 / (panels.length - 1)` sur le ScrollTrigger **principal** (pas sur les internes) pour aimanter chaque panneau.

## Pièges à éviter
- Ease par défaut (`power1.out`) sur la piste → désynchronisation.
- Pinner l'élément animé lui-même.
- Valeur en px dans `xPercent` (erreur de l'exemple d'origine).

## Liens
[[GSAP - ScrollTrigger]] · [[Web - Landing page animée au scroll]] · [[GSAP]]

## 💎 À retenir
Pin la section, anime la piste en `x` fonctionnel avec `ease: "none"`, `invalidateOnRefresh`, et référence `containerAnimation` pour tout ce qui réagit à l'horizontal.
