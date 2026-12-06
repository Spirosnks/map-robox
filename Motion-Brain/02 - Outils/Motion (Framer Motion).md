---
type: outil
source: motiondivision/ai-kit
url: https://motion.dev
licence: MIT (librairie Motion) ; Motion+ = offre payante (exemples, Motion UI, MotionScore)
tags: [motion, framer-motion, react, vue, web, springs, layout]
---
# Motion (ex-Framer Motion)
> Librairie d'animation pour React (`motion/react`), Vue (`motion-v`) et JS vanilla (`motion`), orientée UI : composants `motion.*` déclaratifs, springs physiques interruptibles, animations de layout et de sortie, scroll. « Framer Motion s'appelle désormais Motion for React » — jamais importer `framer-motion`.

## Quand l'utiliser
- Micro-interactions et transitions d'interface liées à l'**état** : hover/tap, entrées/sorties (`AnimatePresence`), réordonnancement (`layout`), shared element (`layoutId`), drag, `height: auto`, scroll progress/parallax léger.
- Quand l'animation peut être **interrompue** (springs qui gardent la vélocité).
- Moins adapté : timelines longues finement chorégraphiées, SVG morph, texte splitté, pin de scroll complexe → [[GSAP]]. Arbitrage : [[GSAP vs Motion vs CSS]].

## Règles clés
**Paquets** : `motion` (vanilla : `animate`, `scroll`, `inView`, `hover`, `press`, `stagger`) · `motion/react` (client) · `motion/react-client` (RSC, éléments seulement) · `motion-v` (Vue). v12 et v13 même API (v13 : `isValidProp` manuel avec styled-components/Emotion).

**Composants motion** (complément pour le détail des props) : `<motion.div initial animate exit transition whileHover whileTap whileFocus whileDrag whileInView viewport={{ once: true, amount: 0.4 }} />`.

**Variants** (complément) : objets d'états nommés propagés aux enfants ; orchestration `transition: { staggerChildren: 0.05, delayChildren: 0.1, when: "beforeChildren" }`.
```jsx
const list = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };
<motion.ul variants={list} initial="hidden" animate="show">
  {items.map(i => <motion.li key={i.id} variants={item} />)}
</motion.ul>
```

**Layout animations** : `layout` (taille/position animées en transforms), `layoutId` (shared element, unique par instance via `useId()`), (complément) `layout="position"` pour ne pas déformer le contenu, `LayoutGroup` pour coordonner des composants frères.

**AnimatePresence** : toujours monté, condition dedans, `key` stables ; `mode="wait"` (échange) / `"popLayout"` (le sortant quitte le flux ; parent positionné, `ref` forwardée).

**Springs** : `{ type: "spring", visualDuration: 0.4, bounce: 0.2 }` = base recommandée (durée perçue + élasticité, plus lisible que la physique brute). (complément) Forme physique : `stiffness` (défaut 100), `damping` (10), `mass` (1). Par défaut Motion applique un spring aux valeurs physiques (`x`, `scale`, `rotate`) et un tween aux autres (opacité, couleur). Pas d'overshoot (`bounce: 0`) sur une UI sérieuse.

**Easings** : camelCase `easeOut`, `easeInOut`, `circOut`… ; béziers nommés : `easeIn 0.42,0,1,1` · `easeOut 0,0,0.58,1` · `easeInOut 0.42,0,0.58,1` · tableaux `[0.22, 1, 0.36, 1]` acceptés (complément).

**Motion values** : `useMotionValue` → `useTransform(v, [in], [out])` / `useSpring` / `useVelocity`. Jamais `.get()` pendant le render ; `v.on("change", cb)` (pas `onChange`). Animer la source avec `animate()`, pas de prop `transition` sur une valeur passée via `style`.

**Scroll** : `useScroll()` / `scroll()` (accélération matérielle automatique quand supportée). (complément) `const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })` puis `useTransform(scrollYProgress, [0, 1], [-100, 100])` (parallax) et `useSpring(scrollYProgress, { stiffness: 100, damping: 30 })` pour lisser une barre de progression. Entrée au scroll : `whileInView` / `inView`.

**Vanilla JS** : `animate(el, values, options)`, `animate(motionValue, cible)`, `animate(from, to, { onUpdate })` ; `value.stop()`. (complément) séquences : `animate([[a, { x: 100 }], [b, { opacity: 1 }, { at: "<" }]])`.

**Perf** : transforms (indépendants ou non, tous accélérés), `opacity`, `clipPath`, `filter` ; dé-opt main thread avec `onUpdate`, `transformTemplate`, inertia, layout, SVG, motion values écrites chaque frame ; will-change seulement dans ces cas, retiré ensuite. (complément) `LazyMotion` + `m.div` pour réduire le bundle initial.

**Accessibilité** : `<MotionConfig reducedMotion="user">` à la racine (coupe transforms/layout, garde opacité/couleur).

**Durées** : 150–300 ms petits éléments, ≤ 500 ms grandes surfaces.

## Patterns / Code
```jsx
// Bouton tactile + carte qui s'ouvre en modale (shared element)
<motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
  transition={{ type: "spring", visualDuration: 0.2, bounce: 0.3 }} />

<AnimatePresence>
  {selected && <motion.div layoutId={`card-${selected.id}`} className="modal" />}
</AnimatePresence>
```

## Pièges à éviter
- Importer `framer-motion` (ou l'avoir installé en parallèle de `motion`).
- Condition hors `AnimatePresence`, `key` = index.
- Animer `height` sur de gros contenus (layout chaque frame) ; préférer `layout`/`scaleY`.
- Lire une MotionValue au render ; syntaxe dépréciée `useTransform(v, fn)`.

## Liens
[[Motion AI Kit - Index]] · [[Motion - animate (règles universelles)]] · [[Motion - CSS ou Motion]] · [[Motion - React (règles)]] · [[Motion - Vue et Vanilla JS]] · [[Motion - css-spring]] · [[GSAP vs Motion vs CSS]] · [[GSAP]] · [[motiondivision-ai-kit]] · [[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[Web - Micro-interactions UI avec Motion]]

## 💎 À retenir
Motion = **l'animation d'état d'interface** : `AnimatePresence` pour les sorties, `layout`/`layoutId` pour les changements de mise en page, springs `visualDuration/bounce` pour tout ce qui peut être interrompu, `MotionConfig reducedMotion="user"`. Licence MIT ; le payant (Motion+) ne concerne que l'outillage et les exemples.
