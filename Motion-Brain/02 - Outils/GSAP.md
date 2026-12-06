---
type: outil
source: greensock/GSAP
url: https://github.com/greensock/GSAP
licence: Standard « no charge » license GreenSock (gratuit, y compris commercial et tous les plugins) — pas MIT
tags: [motion, gsap, web, javascript, scroll, svg, timeline]
---
# GSAP (GreenSock Animation Platform)
> Librairie JS d'animation framework-agnostique, zéro dépendance : un « manipulateur de propriétés » ultra-précis (CSS, SVG, canvas, WebGL, objets JS) + timelines + ScrollTrigger + une vingtaine de plugins (SplitText, MorphSVG, DrawSVG, Flip, MotionPath…). Version du dépôt cloné : **3.15.1** (nov. 2026).

## Quand l'utiliser
- Séquences longues et chorégraphiées (heroes, intros, storytelling), **scroll storytelling** (pin, scrub), **SVG** (tracé, morph, trajectoire), **texte** (split), interactions physiques (Draggable + Inertia).
- Framework-agnostique : vanilla, React, Vue, Svelte, Astro, Webflow (Webflow Interactions tourne sur GSAP).
- Moins adapté : micro-interactions d'UI React déclaratives liées à l'état, sorties de composants, layout animations → [[Motion (Framer Motion)]]. Arbitrage : [[GSAP vs Motion vs CSS]].

## Licence (vérifiée dans le dépôt)
- README : « GSAP is now **100% FREE** including ALL of the bonus plugins like SplitText, MorphSVG… even for commercial use », grâce à Webflow.
- `package.json` : `"license": "Standard 'no charge' license: https://gsap.com/standard-license"` ; en-têtes des fichiers : « Subject to the terms at gsap.com/standard-license ». **Ce n'est pas une licence open source (pas MIT)** — les *skills* GSAP, elles, sont MIT.
- Tous les plugins sont dans `src/` / `esm/` / `dist/` du paquet public : CSSPlugin, CSSRulePlugin, CustomBounce, CustomEase, CustomWiggle, Draggable, DrawSVGPlugin, EasePack, EaselPlugin, Flip, GSDevTools, InertiaPlugin, MorphSVGPlugin, MotionPathHelper, MotionPathPlugin, Observer, Physics2DPlugin, PhysicsPropsPlugin, PixiPlugin, ScrambleTextPlugin, ScrollSmoother, ScrollToPlugin, ScrollTrigger, SplitText, TextPlugin.
- (complément, à vérifier sur gsap.com/standard-license) La licence standard post-Webflow exclut notamment l'usage de GSAP dans un outil qui **concurrence Webflow** (ex. builder visuel d'animations no-code). Sans impact pour des sites, apps ou vidéos clients.

## Règles clés
**Install / import**
```js
npm install gsap            // tout est inclus, aucun token / .npmrc
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
// ou : import { gsap, ScrollTrigger, Flip } from "gsap/all";
gsap.registerPlugin(ScrollTrigger, SplitText);
```
CDN : `https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js` (+ plugins dans `/dist/`). Paquet ESM + UMD (`dist/`), `sideEffects: false`, types inclus. React : `@gsap/react` (`useGSAP`).

**Timelines** — `gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } })`, position parameter `"<"`, `"<0.2"`, `"-=0.1"`, `">"`, labels → [[GSAP - Timeline]].

**Eases** — défaut `power1.out` ; familles `power1–4`, `expo`, `circ`, `sine`, `back(1.7)`, `elastic(1, 0.3)`, `bounce` ; `none` pour tout ce qui suit le scroll ; `CustomEase` pour un bezier/path → [[GSAP - Core (tweens, eases, stagger)]], [[Easing]].

**ScrollTrigger** — `start: "top 80%"`, `scrub: 1`, `pin: true` (animer les enfants), `toggleActions`, `batch()`, `containerAnimation` (ease none), `refresh()` → [[GSAP - ScrollTrigger]].

**SplitText** — `type: "lines", mask: "lines", autoSplit: true, onSplit(self) { return gsap.from(self.lines, {...}) }` → [[GSAP - SplitText et ScrambleText]].

**MorphSVG / DrawSVG / MotionPath** — `drawSVG: "0% 100%"`, `morphSVG: { shape, shapeIndex, type: "rotational" }`, `motionPath: { path, align, autoRotate }` → [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]].

**Flip** — `getState()` → modifier le DOM → `Flip.from(state, { absolute, ... })` → [[GSAP - Plugins (scroll, UI, physique, dev)]].

**React** — `useGSAP(fn, { scope })`, `contextSafe` → [[GSAP - React (useGSAP)]] ; Vue/Svelte → [[GSAP - Vue, Nuxt, Svelte]].

**Perf** — transforms + `autoAlpha`, `quickTo` pour la souris, will-change ciblé → [[GSAP - Performance]].

**Accessibilité** — `gsap.matchMedia()` avec `(prefers-reduced-motion: reduce)`.

## Patterns / Code
```js
// Hero : titre splitté + CTA, lancé une fois les polices prêtes
gsap.registerPlugin(SplitText);
const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
SplitText.create(".hero h1", {
  type: "lines", mask: "lines", autoSplit: true,
  onSplit: (s) => tl.from(s.lines, { yPercent: 100, duration: 0.9, stagger: 0.08 }, 0)
});
tl.from(".hero .cta", { autoAlpha: 0, y: 16, duration: 0.5 }, 0.4);
```
(complément) Pour du **rendu vidéo** déterministe (ex. dans [[Remotion]]), une timeline GSAP peut être pilotée image par image avec `tl.pause(); tl.seek(frame / fps)` plutôt que jouée en temps réel.

## Pièges à éviter
- Suivre des tutos pré-2025 qui demandent un compte Club / `.npmrc` / `npm.greensock.com` : obsolète.
- ScrollTrigger sur un tween enfant, `from()` empilés sans `immediateRender: false`, absence de cleanup en SPA.
- Oublier `registerPlugin` (le tree-shaking peut supprimer le plugin).
- Animer `width/height/top/left` au lieu de transforms.

## Liens
[[GSAP Skills - Index]] · [[GSAP vs Motion vs CSS]] · [[Motion (Framer Motion)]] · [[greensock-GSAP]] · [[greensock-gsap-skills]] · [[Easing]] · [[Timing et durées]] · [[Typographie animée]] · [[Lottie]] · [[Three.js]] · [[Remotion]] · [[Web - Landing page animée au scroll]] · [[Web - Scroll horizontal épinglé]] · [[Web - Révélation de titre avec SplitText]]

## 💎 À retenir
Le couteau suisse du motion design web : **timeline + ScrollTrigger + SplitText + plugins SVG**, désormais entièrement gratuit (licence propriétaire « no charge », pas MIT). À choisir dès qu'on pense « séquence », « scroll » ou « SVG ».
