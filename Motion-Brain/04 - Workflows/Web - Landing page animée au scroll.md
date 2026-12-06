---
type: workflow
source: greensock/gsap-skills, motiondivision/ai-kit
url: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
licence: n/a
tags: [workflow, web, gsap, scrolltrigger, splittext, landing]
---
# Web — Landing page animée au scroll (GSAP)
> Recette pas-à-pas pour une landing « premium » : hero splitté à l'ouverture, reveals en lot, une section épinglée scrubbée, parallax léger — accessible et sans fuite.

## Quand l'utiliser
- Page marketing / portfolio / lancement produit où le scroll raconte une histoire. Pour une simple vitrine avec 2-3 reveals, `whileInView` (Motion) ou CSS suffisent ([[GSAP vs Motion vs CSS]]).

## Règles clés
| Élément | Valeurs de départ |
|---|---|
| Hero (titre par lignes) | 0.8–0.9 s/ligne, stagger 0.08, `power4.out`, `mask: "lines"` |
| CTA / sous-titre | 0.5 s, `y: 16`, démarre ~0.3–0.4 s après le titre (`"<0.3"`) |
| Reveals de cartes | `start: "top 85%"`, `y: 24–40`, 0.5–0.6 s, stagger 0.08–0.1, `once: true` |
| Section épinglée | `end: "+=150%"` à `"+=300%"`, `scrub: 1`, `pin: true`, enfants animés |
| Parallax | `yPercent` ±10–20, `ease: "none"`, `scrub: true` |
| Reduced motion | tout réduit à des fades ou `duration: 0` via `gsap.matchMedia()` |
(les valeurs chiffrées hors skills sont des compléments de goût, ajustables)

## Patterns / Code
**1. Setup** (une fois)
```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, SplitText);
```
**2. Tout dans un matchMedia** (responsive + accessibilité, auto-revert)
```js
const mm = gsap.matchMedia();
mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  const { reduce } = ctx.conditions;
  if (reduce) { gsap.set(".reveal, .hero .cta", { autoAlpha: 1 }); return; }

  // Hero
  const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
  SplitText.create(".hero h1", { type: "lines", mask: "lines", autoSplit: true,
    onSplit: (s) => intro.from(s.lines, { yPercent: 100, duration: 0.9, stagger: 0.08 }, 0) });
  intro.from(".hero .cta", { autoAlpha: 0, y: 16, duration: 0.5 }, 0.35);

  // Reveals en lot (créés de haut en bas)
  ScrollTrigger.batch(".reveal", { start: "top 85%", once: true,
    onEnter: (els) => gsap.from(els, { autoAlpha: 0, y: 32, duration: 0.6, stagger: 0.08, ease: "power3.out" }) });

  // Section épinglée scrubbée
  gsap.timeline({ scrollTrigger: { trigger: ".features", start: "top top", end: "+=200%", scrub: 1, pin: true } })
    .from(".features .f1", { autoAlpha: 0, y: 60 })
    .from(".features .f2", { autoAlpha: 0, y: 60 }, ">0.2")
    .from(".features .f3", { autoAlpha: 0, y: 60 }, ">0.2");

  // Parallax
  gsap.to(".bg-shape", { yPercent: -20, ease: "none", scrollTrigger: { trigger: ".bg-shape", scrub: true } });
});
```
**3. Après chargement d'images/polices** : `window.addEventListener("load", () => ScrollTrigger.refresh())`.
**4. React** : mettre le contenu du `mm.add` dans `useGSAP(() => {...}, { scope: rootRef })` ([[GSAP - React (useGSAP)]]).
**5. Debug** : `markers: true` + GSDevTools sur `intro`, à retirer avant prod.
**6. Audit** : Performance panel / grille MotionScore ([[Motion - performance-audit (MotionScore)]]) — tout doit rester transform/opacity.

## Pièges à éviter
- Masquer le contenu en CSS sans plan B (si le JS échoue, page vide) → (complément) poser une classe `js` sur `<html>` et ne cacher qu'avec `.js .reveal`.
- ScrollTrigger sur un tween enfant ; triggers créés dans le désordre sans `refreshPriority`.
- Pin + `scrub: true` sur mobile bas de gamme sans test ; trop de sections épinglées (une ou deux suffisent).
- Animer pour décorer : chaque mouvement doit guider la lecture ([[Motion - animate (règles universelles)]]).

## Liens
[[GSAP]] · [[GSAP - ScrollTrigger]] · [[GSAP - SplitText et ScrambleText]] · [[GSAP - Core (tweens, eases, stagger)]] · [[Web - Scroll horizontal épinglé]] · [[Web - Révélation de titre avec SplitText]] · [[Timing et durées]] · [[Easing]] · [[Typographie animée]]

## 💎 À retenir
`matchMedia` englobant + hero SplitText + `batch` pour les reveals + **une** section pin `scrub: 1` + parallax `ease: "none"`. Créer de haut en bas, refresh après load, cleanup automatique.
