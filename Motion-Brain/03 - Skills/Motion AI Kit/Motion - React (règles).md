---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/blob/main/skills/animate/react.md
licence: MIT
tags: [motion, react, nextjs, animatepresence, layout, motionvalue]
---
# Motion — Règles React (Motion for React)
> Règles spécifiques React de la skill `animate` : imports (dont Server Components), motion values, `useTransform`, `AnimatePresence`, layout, `height: auto`, reduced motion, Radix, v12→v13.

## Quand l'utiliser
- Tout code React/Next.js avec Motion. « Framer Motion s'appelle désormais Motion for React — toute connaissance Framer Motion s'applique. »

## Règles clés
**Imports**
- Jamais `framer-motion`. Client : `motion/react`. Server Component : `import * as motion from "motion/react-client"` (ne fournit **que** les éléments `motion.*` ; hooks, `AnimatePresence`, `MotionConfig` exigent `"use client"`).
- Fichier `"use client"` → `motion/react`. Fonction `animate` : `motion/react` dans React, `motion` ailleurs.

**MotionValues**
- **Jamais lire une MotionValue pendant le render** (`prop={v.get()}` ✗) ; seulement dans effets/callbacks (`useTransform(() => v.get())` ✓).
- Composer `useMotionValue` → `useTransform` / `useSpring` / `useVelocity` plutôt que de la logique impérative.
- Animer la source avec `animate()` ; pas de prop `transition` quand la valeur passe par `style` ; les dérivées suivent seules.
- `useTransform(value, inputRange, outputRange, options)` (préféré) ou `useTransform(() => other.get() * 2)`. **Déprécié** : `useTransform(value, v => …)`.
- `willChange` plutôt que `translateZ(0)`.

**Versions** : v12 et v13 = même API ; seul breaking change v13 : plus de détection automatique de `@emotion/is-prop-valid` → avec styled-components/Emotion, passer `isValidProp` à `MotionConfig` ou utiliser `motion.create()`.

**Reduced motion** : `<MotionConfig reducedMotion="user">` près de la racine → coupe transforms et layout, **garde opacité et couleur**.

**AnimatePresence**
- Toujours monté ; la condition **à l'intérieur** ; chaque enfant direct a une `key` stable et unique.
- `mode="wait"` : la sortie finit avant l'entrée (contenu qui s'échange au même endroit).
- `mode="popLayout"` : l'élément sortant quitte le flux tout de suite, les frères `layout` prennent sa place ; parent en `position` ≠ `static` ; composant custom → forwarder la `ref` au DOM.

**Layout** : `layout` sur un élément dont taille/position change après un render (animé en transforms). `layoutId` identique pour un élément qui passe d'un endroit à l'autre (rendu au nouvel endroit et retiré de l'ancien **dans la même mise à jour**). Composant présent plusieurs fois → `layoutId` unique par instance (`useId()`).

**Drag to reorder** : `Reorder.Group/Item` = pointeur seulement → prévoir une alternative clavier (flèches).

**Radix** : `asChild` + enfant `motion.*` ; hisser l'état (`open/onOpenChange`, `value/onValueChange`) ; rendre le composant Radix conditionnellement dans `AnimatePresence` ; `forceMount` **obligatoire** sur le composant Radix qui le supporte (jamais sur un élément DOM).

## Patterns / Code
```jsx
<AnimatePresence initial={false}>
  {isOpen && (
    <motion.div key="content"
      initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
      style={{ overflow: "hidden" }} />
  )}
</AnimatePresence>
```
Coût : `height` relance le layout à chaque frame → réservé aux petits contenus.
```jsx
// Indicateur d'onglet partagé, unique par instance
const id = useId();
{tabs.map(t => (
  <button key={t} onClick={() => setActive(t)}>
    {t}{active === t && <motion.div layoutId={`underline-${id}`} className="underline" />}
  </button>
))}
```

## Pièges à éviter
- Condition à l'extérieur d'`AnimatePresence` (pas d'exit).
- `key` instable (index) → exits/enters fantômes.
- `layoutId` partagé entre deux instances du même composant.
- `v.get()` dans le JSX (pas de re-render, valeur figée).

## Liens
[[Motion (Framer Motion)]] · [[Motion - animate (règles universelles)]] · [[Motion - Base UI et Radix]] · [[GSAP - React (useGSAP)]] · [[Motion - modal (Motion+)]]

## 💎 À retenir
`motion/react` (ou `motion/react-client` en RSC), jamais lire une MotionValue au render, `AnimatePresence` toujours monté avec `key` stables, `layoutId` + `useId()`, `MotionConfig reducedMotion="user"` à la racine.
