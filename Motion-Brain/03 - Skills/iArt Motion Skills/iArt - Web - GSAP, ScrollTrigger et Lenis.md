---
type: skill
source: iart-ai/web-animation-skills
url: https://github.com/iart-ai/web-animation-skills
licence: MIT
tags: [web, gsap, scrolltrigger, lenis, locomotive, splittext, flip, scroll, react]
---
# iArt — GSAP, ScrollTrigger et Lenis (`gsap-web`)

> Guide GSAP côté web : timelines, ScrollTrigger (pin, scrub, snap, batch, scroll horizontal), SplitText, Flip, et surtout le **câblage canonique Lenis + ScrollTrigger** avec sa table symptôme → cause.

## Quand l'utiliser
Scrollytelling (sections épinglées, parallaxe, scroll horizontal), timeline de hero, révélations de texte, transitions de layout, ou débogage d'un smooth-scroll qui tremble, de markers décalés ou de pins cassés.

## Règles clés
- **Enregistrer les plugins** avant usage (`gsap.registerPlugin(...)`), sinon no-op silencieux.
- **Une timeline plutôt que N tweens** ; `defaults: { ease: "power3.out", duration: 0.6 }`.
- Paramètre de position : `"-=0.3"` chevauche, `"+=0.5"` espace, `"<"` = début du tween précédent, `">"` = sa fin, `"<0.2"` = 0,2 s après son début, ou un label.
- `.from()` pour les entrées, `.to()` pour les sorties, `.fromTo()` quand les deux bouts doivent être explicites (le plus robuste aux ré-exécutions). `autoAlpha` plutôt qu'`opacity` (bascule aussi `visibility`).
- `gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" })` pour les mises à jour répétées (suivi de pointeur).
- **ScrollTrigger** : `start/end` = `"positionTrigger positionViewport"` ou `"+=px"` ; `scrub: true` colle au scroll, `scrub: 1` ajoute 1 s de rattrapage ; `ease: "none"` sur tout tween scrubbé ; `anticipatePin: 1` contre le saut d'une frame ; `markers` en dev uniquement.
- Scroll horizontal responsive : valeurs en **fonction** + `invalidateOnRefresh: true`. Déclencheurs à l'intérieur : `containerAnimation: scrollTween` et mots-clés horizontaux (`start: "left center"`).
- Snap : `snap: { snapTo: 1/4, duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: "power1.inOut" }` ou `"labelsDirectional"`.
- Beaucoup de révélations : `ScrollTrigger.batch(".card", { start: "top 85%", onEnter: els => gsap.from(els, { autoAlpha: 0, y: 40, stagger: 0.12, overwrite: true }) })`.
- **SplitText** : splitter après `document.fonts.ready`, `overflow: hidden` sur la ligne, `autoSplit: true` (3.13+), `split.revert()` au démontage. Valeurs : `yPercent: 100`, stagger 0,08 s, 0,7 s, `power4.out`.
- **Flip** : `Flip.getState` → mutation → `Flip.from(state, { duration: 0.6, ease: "power2.inOut", stagger: 0.05, absolute: true })`.
- Eases : `power2/3.out` entrées · `power2.inOut` déplacement entre deux états visibles · `back.out(1.7)` pop · `elastic.out(1, 0.3)` avec parcimonie · `none` scrub · `steps(n)` sprites.
- Nettoyage obligatoire en SPA : `gsap.context(...).revert()` ou `useGSAP({ scope })`.

## Patterns / Code
Câblage Lenis (les trois lignes qui font tout) :
```js
const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);        // 1. ScrollTrigger suit Lenis
gsap.ticker.add((t) => lenis.raf(t * 1000));     // 2. une seule boucle (secondes → ms)
gsap.ticker.lagSmoothing(0);                     // 3. pas de rattrapage sur frame lourde
```
Pin + timeline scrubbée :
```js
const tl = gsap.timeline({ scrollTrigger: {
  trigger: ".story", start: "top top", end: "+=3000", pin: true, scrub: 1, anticipatePin: 1 } });
tl.from(".step-1", { autoAlpha: 0, y: 60 })
  .from(".step-2", { autoAlpha: 0, y: 60 })
  .to(".bg", { scale: 1.2, ease: "none" }, 0);
```
Scroll horizontal :
```js
gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: "none",
  scrollTrigger: { trigger: ".h-wrap", pin: true, scrub: 1, invalidateOnRefresh: true,
                   end: () => "+=" + (track.scrollWidth - innerWidth) } });
```
Démontage : `gsap.ticker.remove(update); lenis.destroy(); ctx.revert();`. Ancres : `lenis.scrollTo("#id", { offset: -80 })`. Zone à scroll natif : attribut `data-lenis-prevent`.

### Symptôme → cause (Lenis)
| Symptôme | Cause probable |
|---|---|
| Tremblement général | boucle `requestAnimationFrame` autonome **en plus** du ticker |
| Scroll bloqué ou très lent | oubli du `* 1000` |
| Markers décalés | `ScrollTrigger.update` non branché sur `lenis.on("scroll")` |
| Saccade sur frames lourdes | `lagSmoothing(0)` absent |
| Pins qui sautent | `scrollerProxy` posé à tort sous Lenis, ou `pinType` faux (Locomotive) |
| Ancre qui saute puis revient | `#hash` natif non routé par `lenis.scrollTo` |
| Pire à chaque navigation | pas de nettoyage, boucles empilées |

## Pièges à éviter
- Pin dans un ancêtre transformé, `will-change` ou `overflow: hidden` → saut en haut à gauche ; épingler plus haut ou `pinReparent: true`.
- Triggers créés avant le chargement des images → `ScrollTrigger.refresh()` au `load` et après tout changement de hauteur.
- Sous **Locomotive** (scroll d'un élément interne) : `scrollerProxy` + `pinType` + `scroller:` sur chaque trigger ; sous **Lenis** (scroll du document) : surtout pas de proxy.
- Reduced motion : ne pas instancier Lenis, laisser ScrollTrigger sur le scroll natif.
- **Contradiction de version** : la skill affirme que tous les plugins sont gratuits « depuis GSAP 3.12 ». La gratuité totale (SplitText, MorphSVG, DrawSVG… dans le paquet public) date de la **3.13** (complément, cohérent avec [[iArt - Typo - Kinetic typography]] et [[GSAP - Plugins (scroll, UI, physique, dev)]]) ; « GSAP 3.12+ » dans le cookbook ne vaut que pour l'API ScrollTrigger. Licence « no charge » propriétaire, pas MIT : voir [[GSAP]].

## Liens
- Même câblage et mêmes valeurs que [[Lenis]] et [[GSAP - ScrollTrigger]] (la skill officielle reste la référence d'API) ; complète [[Scrolltide - Moteur de scroll]] et [[Hallmark - Scroll choreography]].
- [[GSAP - Timeline]] · [[GSAP - React (useGSAP)]] · [[GSAP - Plugins (scroll, UI, physique, dev)]] · [[GSAP - Performance]]
- Workflows : [[Web - Landing page animée au scroll]], [[Web - Scroll horizontal épinglé]], [[Web - Révélation de titre avec SplitText]].
- Pack : [[iArt - Web - Performance 60 fps et accessibilité]] · [[iArt - Web - SVG et Lottie]] · [[iArt Motion Skills - index]].

## 💎 À retenir
Lenis + ScrollTrigger = une seule boucle : `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `lagSmoothing(0)`, et aucune boucle rAF à côté. Tout le reste (pins, scroll horizontal, snap) repose sur des valeurs en fonction, `invalidateOnRefresh` et un `revert()` au démontage.
