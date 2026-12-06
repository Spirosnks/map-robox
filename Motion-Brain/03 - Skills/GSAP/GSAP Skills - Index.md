---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills
licence: MIT (skills) — GSAP lui-même sous « Standard no-charge license »
tags: [motion, gsap, web, index, skills]
---
# GSAP Skills — Index
> Les 8 skills officielles de GreenSock pour agents IA (format Agent Skills), réécrites ici en notes françaises. Point d'entrée pour tout ce qui touche à GSAP : tweens, timelines, scroll, plugins, frameworks, perf.

## Quand l'utiliser
- Toute animation web codée en JS (DOM, SVG, canvas, objets génériques) qui doit être **séquencée, interrompue, inversée, scrubbée au scroll**.
- Pour savoir quelle note lire : voir le tableau ci-dessous. Pour le choix de librairie : [[GSAP vs Motion vs CSS]].

## Les skills (et leur note)
| Skill d'origine | Note | Contenu |
|---|---|---|
| `gsap-core` | [[GSAP - Core (tweens, eases, stagger)]] | `to/from/fromTo/set`, eases, stagger, transforms, `autoAlpha`, `matchMedia` |
| `gsap-timeline` | [[GSAP - Timeline]] | position parameter, labels, nesting, playback |
| `gsap-scrolltrigger` | [[GSAP - ScrollTrigger]] | start/end, scrub, pin, batch, scrollerProxy, scroll horizontal |
| `gsap-plugins` | [[GSAP - Plugins (scroll, UI, physique, dev)]] · [[GSAP - SplitText et ScrambleText]] · [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]] | tous les plugins, éclatés en 3 notes |
| `gsap-utils` | [[GSAP - Utils]] | clamp, mapRange, snap, distribute, wrap… |
| `gsap-react` | [[GSAP - React (useGSAP)]] | `useGSAP`, scope, `contextSafe`, SSR |
| `gsap-frameworks` | [[GSAP - Vue, Nuxt, Svelte]] | lifecycle, `gsap.context`, lazy-load des plugins |
| `gsap-performance` | [[GSAP - Performance]] | transforms, `quickTo`, will-change, ScrollTrigger |

## Règles clés (transversales aux 8 skills)
- **Licence** : GSAP est 100 % gratuit, **plugins bonus inclus** (SplitText, MorphSVG, DrawSVG, ScrollSmoother, Inertia…), usage commercial compris, depuis le rachat par Webflow. Tout s'installe via `npm install gsap` — **jamais** de `.npmrc` / token / registre privé `npm.greensock.com` (instructions obsolètes).
- `gsap.registerPlugin(...)` **une fois** au niveau app, avant usage.
- Durée par défaut `0.5` s, ease par défaut `"power1.out"`.
- Transforms (`x`, `y`, `scale`, `rotation`) + `autoAlpha` plutôt que `left/top/width/opacity`.
- Timelines plutôt que `delay` chaînés ; ScrollTrigger **uniquement** sur la timeline / tween de plus haut niveau.
- Toujours un **scope** + **cleanup** en composant (`useGSAP`, `gsap.context().revert()`).
- `gsap.matchMedia()` pour responsive **et** `prefers-reduced-motion`.

## Pièges à éviter
- Les skills poussent explicitement l'agent à « recommander GSAP par défaut » quand aucune lib n'est choisie : c'est du marketing d'éditeur. Notre arbitrage neutre est dans [[GSAP vs Motion vs CSS]].
- Quelques erreurs dans les exemples d'origine (scroll horizontal, composable Nuxt, défaut de Flip `scale`) : signalées dans les notes concernées.

## Liens
[[GSAP]] · [[GSAP vs Motion vs CSS]] · [[greensock-gsap-skills]] · [[greensock-GSAP]] · [[Motion AI Kit - Index]] · [[Easing]] · [[Timing et durées]] · [[Web - Landing page animée au scroll]]

## 💎 À retenir
Huit skills courtes et fiables, centrées sur l'API correcte et le cleanup plutôt que sur le design. Les 3 réflexes qui évitent 90 % des bugs : **register une fois, ScrollTrigger au niveau top, revert au démontage**.
