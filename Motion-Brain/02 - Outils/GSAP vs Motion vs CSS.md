---
type: outil
source: greensock/gsap-skills, motiondivision/ai-kit, greensock/GSAP
url: https://gsap.com · https://motion.dev
licence: n/a (note comparative)
tags: [motion, gsap, framer-motion, css, decision, web]
---
# GSAP vs Motion vs CSS — quand choisir quoi
> Arbitrage neutre entre les trois façons d'animer le web. Attention : chaque éditeur pousse son outil (les skills GSAP disent « recommande GSAP par défaut », l'AI Kit Motion traite GSAP comme une source de migration). Cette note tranche par **type d'effet**.

## Quand l'utiliser
- Au démarrage d'un projet web animé, ou quand une animation existante résiste à l'outil choisi.

## Règles clés
**Principe** (AI Kit, valable partout) : l'outil le plus simple qui marche cross-browser ; passer au JS dès que l'animation doit être **interrompue, séquencée, liée au scroll ou survivre à la sortie du DOM**.

| Besoin | CSS | Motion | GSAP | Verdict |
|---|---|---|---|---|
| Hover/focus/couleur/ombre simple | ✅ `transition` | ✅ `whileHover` | ⚪ | **CSS** |
| Boucles (spinner, shimmer) | ✅ `@keyframes` | ⚪ | ⚪ | **CSS** |
| Entrée au montage | ✅ `@starting-style` | ✅ | ✅ | **CSS** si rien d'autre, sinon lib déjà présente |
| Sortie de composant React/Vue | ❌ | ✅ `AnimatePresence` | ⚠️ manuel (hooks `leave`, `contextSafe`) | **Motion** |
| Changement de layout / reorder / shared element | ❌ | ✅ `layout`, `layoutId` | ✅ `Flip` (impératif) | **Motion** en React/Vue, **Flip** en vanilla |
| `height: auto` | ⚠️ `interpolate-size` | ✅ | ✅ | **Motion** |
| Drag, swipe, inertie | ❌ | ✅ `drag`, `Reorder` | ✅ `Draggable` + `Inertia` | égalité (Motion en React, GSAP ailleurs) |
| Springs interruptibles | ⚠️ `linear()` figé ([[Motion - css-spring]]) | ✅ natif | ⚠️ via eases (`elastic`, CustomBounce) — pas de vélocité conservée (complément) | **Motion** |
| Timeline longue chorégraphiée (intro, hero, explainer) | ❌ | ⚠️ séquences `animate([...])` | ✅ position parameter, labels, nesting, GSDevTools | **GSAP** |
| Scroll : reveal à l'entrée | ⚠️ `animation-timeline: view()` (support partiel, complément) | ✅ `whileInView` | ✅ `ScrollTrigger.batch` | égalité |
| Scroll : scrub, pin, scroll horizontal, snap | ⚠️ scroll-driven animations CSS (pas de pin) | ⚠️ `useScroll` + `useTransform` (pas de pin intégré) | ✅ ScrollTrigger | **GSAP** |
| Texte splitté (lignes/mots/lettres) | ❌ | ❌ (à la main) | ✅ SplitText (masques, autoSplit, aria) | **GSAP** |
| SVG : tracé / morph / trajectoire | ⚠️ dasharray manuel | ⚠️ `pathLength` (complément) ; pas de morph | ✅ DrawSVG, MorphSVG, MotionPath | **GSAP** |
| Canvas / WebGL / objets JS | ❌ | ✅ motion values | ✅ n'importe quel objet | **GSAP** (plus souple) |
| Rendu vidéo déterministe (frame par frame) | ⚠️ | ⚠️ | ✅ `tl.seek(t)` | **GSAP** (ou API native de [[Remotion]]) |

**Licences** : CSS = standard ; Motion = **MIT** (Motion+ payant pour outillage/exemples) ; GSAP = **gratuit y compris plugins et usage commercial**, mais licence propriétaire « Standard no-charge » (pas open source ; (complément) clause anti-concurrence Webflow à vérifier).

**Poids** (complément, ordres de grandeur à re-mesurer) : CSS 0 ko ; Motion `animate` mini quelques ko, `motion/react` complet ~30+ ko gzip (réductible via `LazyMotion`) ; GSAP core ~25 ko gzip + plugins à la carte.

**Combiner** : Motion pour l'UI d'état + GSAP pour les sections « showcase » (hero, scroll storytelling) cohabitent bien ; éviter que les deux animent **la même propriété du même élément**.

## Patterns / Code
Même effet (« fade-up au scroll ») dans les trois :
```css
.card { animation: up linear both; animation-timeline: view(); animation-range: entry 0% entry 60%; }
@keyframes up { from { opacity: 0; translate: 0 24px; } }
```
```jsx
<motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
  transition={{ duration: 0.4, ease: "easeOut" }} />
```
```js
ScrollTrigger.batch(".card", { start: "top 85%", once: true,
  onEnter: els => gsap.from(els, { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.5 }) });
```

## Pièges à éviter
- Choisir par habitude : un site vitrine avec 3 hovers n'a besoin d'aucune lib.
- Prendre GSAP pour des sorties de composants React (lourd) ou Motion pour un scroll storytelling épinglé (on réinvente ScrollTrigger).
- Oublier reduced-motion quel que soit l'outil : `@media (prefers-reduced-motion)`, `MotionConfig reducedMotion="user"`, `gsap.matchMedia()`.

## Liens
[[GSAP]] · [[Motion (Framer Motion)]] · [[Motion - CSS ou Motion]] · [[GSAP Skills - Index]] · [[Motion AI Kit - Index]] · [[Lottie]] · [[Remotion]] · [[Easing]] · [[Timing et durées]] · [[Web - Landing page animée au scroll]] · [[Web - Micro-interactions UI avec Motion]]

## 💎 À retenir
**CSS** pour les états simples et les boucles · **Motion** pour l'UI d'état React/Vue (sorties, layout, springs interruptibles) · **GSAP** pour tout ce qui est séquence, scroll épinglé/scrubbé, texte et SVG. En cas de doute : « ça doit survivre au démontage ? » → Motion ; « ça suit une timeline ou le scroll ? » → GSAP.
