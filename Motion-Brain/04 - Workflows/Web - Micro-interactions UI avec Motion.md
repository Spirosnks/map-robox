---
type: workflow
source: motiondivision/ai-kit
url: https://motion.dev/docs
licence: n/a
tags: [workflow, web, motion, react, ui, micro-interactions]
---
# Web — Micro-interactions UI avec Motion (React)
> Recette pour animer une interface React selon les règles de l'AI Kit : boutons, listes, onglets, accordéon, toasts — courts, interruptibles, accessibles.

## Quand l'utiliser
- Dashboard, app SaaS, design system. Pour les sections « showcase » au scroll, voir [[Web - Landing page animée au scroll]].

## Règles clés
| Interaction | Outil | Valeurs |
|---|---|---|
| Bouton hover/tap | `whileHover`/`whileTap` | scale 1.03 / 0.97, spring `visualDuration 0.2, bounce 0.2–0.3` |
| Changement de couleur au hover | CSS `transition` | 150 ms |
| Liste qui apparaît | variants + `staggerChildren` (complément) | 0.03–0.06 s, item `opacity + y: 8`, 200–250 ms |
| Élément supprimé | `AnimatePresence` + `exit` + `layout` sur les frères (`mode="popLayout"`) | 150–200 ms |
| Onglet actif | `layoutId` (+ `useId()`) | spring `visualDuration 0.3, bounce 0.15` |
| Accordéon | `height: 0 → "auto"` dans `AnimatePresence`, `overflow: hidden` | 250–300 ms, petits contenus |
| Toast | `@starting-style` CSS, ou Motion si sortie | 200 ms entrée, 150 ms sortie |
| Tout | `MotionConfig reducedMotion="user"` | |
Bornes AI Kit : **150–300 ms** petits éléments, **≤ 500 ms** grandes surfaces ; `bounce: 0` pour une app « sérieuse ».

## Patterns / Code
```jsx
"use client";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { useId } from "react";

const spring = { type: "spring", visualDuration: 0.3, bounce: 0.15 };

export function Tabs({ tabs, active, onChange }) {
  const id = useId();
  return (
    <div role="tablist" className="tabs">
      {tabs.map((t) => (
        <button key={t} role="tab" aria-selected={active === t} onClick={() => onChange(t)} style={{ position: "relative" }}>
          {t}
          {active === t && <motion.span layoutId={`tab-${id}`} className="indicator" transition={spring} />}
        </button>
      ))}
    </div>
  );
}

export function TodoList({ items, remove }) {
  return (
    <ul style={{ position: "relative" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((it) => (
          <motion.li key={it.id} layout
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
            transition={spring} onClick={() => remove(it.id)}>{it.label}</motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export const App = ({ children }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;
```

## Pièges à éviter
- `key={index}` dans `AnimatePresence`.
- `layoutId` fixe dans un composant réutilisé.
- Animer `height` de gros blocs ; préférer `layout`.
- Animer « pour faire joli » : chaque mouvement = état, relation ou feedback.
- Importer `framer-motion`.

## Liens
[[Motion (Framer Motion)]] · [[Motion - React (règles)]] · [[Motion - animate (règles universelles)]] · [[Motion - CSS ou Motion]] · [[Timing et durées]] · [[Easing]]

## 💎 À retenir
Springs courts (`visualDuration 0.2–0.3`, `bounce ≤ 0.3`), `AnimatePresence` + `layout` pour les listes, `layoutId` + `useId` pour les indicateurs, `MotionConfig reducedMotion="user"` à la racine.
