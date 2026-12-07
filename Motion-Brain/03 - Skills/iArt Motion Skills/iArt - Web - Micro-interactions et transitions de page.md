---
type: skill
source: iart-ai/web-animation-skills
url: https://github.com/iart-ai/web-animation-skills
licence: MIT
tags: [web, micro-interaction, motion, framer-motion, animatepresence, layout, view-transitions, nextjs, css, starting-style]
---
# iArt — Micro-interactions et transitions de page (`micro-interaction`, `page-transition-animation`)

> Motion d'interface à petite échelle (hover, press, toggle, toast, tiroir, réordonnancement, magic move) avec Motion ou en CSS pur, et transitions de routes dans le **Next.js App Router**, dont le correctif classique « l'`exit` d'AnimatePresence ne part jamais ».

## Quand l'utiliser
- Retour de survol/pression/focus, bascules, toasts, tiroirs, modales, accordéons, listes qui s'ajoutent/se réordonnent, transitions chargement → succès → erreur.
- Animation d'entrée/sortie entre pages Next.js, choix entre Motion et l'API View Transitions.

## Règles clés
### Micro-interactions
- Durée : **100-250 ms** ; au-delà de ~400 ms un clic paraît lent.
- `transform` et `opacity` uniquement ; pression instantanée `scale: 0.96` avec un ressort rapide.
- Timing asymétrique : entrée un peu plus lente (ease-out), sortie plus rapide (ease-in).
- Courbes : entrée `cubic-bezier(0.16, 1, 0.3, 1)` · dépassement discret `cubic-bezier(0.34, 1.56, 0.64, 1)` · déplacement standard `cubic-bezier(0.4, 0, 0.2, 1)`.
- Ressorts Motion : `stiffness: 400, damping: 30` (défaut UI nerveux) ; rebond visible avec `damping: 12` ; listes `500 / 40` ; items en cascade `500 / 30`, `staggerChildren: 0.06`, `delayChildren: 0.1`.
- `AnimatePresence` : `key` stable obligatoire ; modes `sync` (défaut, simultané), `wait` (sortie puis entrée : onglets, pages), `popLayout` (l'élément sortant quitte le flux : toasts, suppression de liste).
- `layout` anime tout changement de position/taille par transform ; `layoutId` partagé = magic move entre deux composants.
- Un état n'est pas un décor : chargement → succès doit être **un seul objet** qui se transforme (spinner → coche), pas une coupe.

### Transitions de page (App Router)
- `layout.tsx` persiste et ne se remonte pas ; **`template.tsx` se remonte à chaque navigation** : c'est là qu'on loge l'animation.
- L'`exit` ne part que si : le wrapper `AnimatePresence` persiste, l'enfant a `key={pathname}`, et l'arbre sortant continue d'afficher son ancien contenu, ce que fait **FrozenRouter** (instantané de `LayoutRouterContext`).
- Valeurs : `opacity 0 → 1`, `y: 12 → 0`, sortie `y: -12`, **0,3 s**, `ease: [0.22, 1, 0.36, 1]` ; rester dans 0,2-0,4 s sous `mode="wait"`. Slide directionnel : `x: ±40 * dir`.
- View Transitions : `@view-transition { navigation: auto; }` + `::view-transition-old/new(root)` à 0,25-0,3 s ; élément partagé par `view-transition-name` (unique sur la page) ; toujours garder `if (document.startViewTransition)`.

| Critère | Motion | View Transitions |
|---|---|---|
| Support navigateur | large | inégal, repli nécessaire |
| Orchestration, stagger, sorties interruptibles | excellent | limité |
| Morph d'élément partagé | manuel (`layoutId`) | natif |
| Coût bundle / mise en place | bibliothèque + FrozenRouter | minimal (`next-view-transitions`) |

## Patterns / Code
Toast en pile :
```jsx
<AnimatePresence mode="popLayout">
  {toasts.map(t => (
    <motion.div key={t.id} layout
      initial={{ opacity: 0, y: 24, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 500, damping: 40 }} />
  ))}
</AnimatePresence>
```
Entrée et sortie en CSS pur, y compris `display: none` et la couche `overlay` d'un popover :
```css
[popover] { opacity: 0; transform: scale(0.95);
  transition: opacity .2s, transform .2s, overlay .2s allow-discrete, display .2s allow-discrete; }
[popover]:popover-open { opacity: 1; transform: scale(1); }
@starting-style { [popover]:popover-open { opacity: 0; transform: scale(0.95); } }
```
Bouton : `transition: transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1)` ; `:active { transform: scale(0.97); transition-duration: 0.06s }` ; anneau sur `:focus-visible`. Bascule : pouce `0.22s` avec la même courbe à dépassement. Like : `scale: [1, 1.4, 1]` en 0,35 s.
Propriété custom animable : `@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }`.
FrozenRouter :
```tsx
'use client';
import { useContext, useRef } from 'react';
import { LayoutRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';
export function FrozenRouter({ children }: { children: React.ReactNode }) {
  const frozen = useRef(useContext(LayoutRouterContext ?? {})).current;
  return <LayoutRouterContext.Provider value={frozen}>{children}</LayoutRouterContext.Provider>;
}
```
Dans `template.tsx` : `<AnimatePresence mode="wait" initial={false}><PageTransition key={pathname}><FrozenRouter>{children}</FrozenRouter></PageTransition></AnimatePresence>`.

## Pièges à éviter
- `layout` déforme `border-radius` et texte pendant le scale : passer rayon/ombre en motion values, mettre `layout` sur les enfants à contre-échelle, ou `layout="position"`.
- Valeurs fréquentes (curseur, scroll) : `useMotionValue` + `useSpring`, pas d'état React.
- `LayoutRouterContext` est un **interne de Next** : son chemin d'import change entre versions, à vérifier à chaque montée de version.
- Sans FrozenRouter, la page sortante affiche le contenu de la nouvelle route pendant sa sortie.
- Un wrapper non-`motion` entre `AnimatePresence` et l'élément à `exit` bloque la détection ; chaque fichier concerné doit porter `'use client'`.
- Crossfade sans `mode="wait"` : empiler les deux pages dans une grille à une cellule (`grid-area: 1 / 1`).
- `@starting-style`, `allow-discrete`, `interpolate-size` : prévoir l'affichage instantané en repli.
- **Recoupements** : la fourchette 100-250 ms et le « entrée ease-out, sortie plus courte » concordent avec [[Emil - Easing, durées et springs (référentiel)]] et [[LottieFiles - Timing, easing et springs]]. La skill autorise un dépassement (`1.56`) sur boutons et bascules, là où [[Emil - Construire une animation (animate)]] réserve le rebond aux gestes : garder le dépassement pour les éléments ludiques. Import `motion/react` conforme à [[Motion - React (règles)]] (les exemples de transition de page utilisent encore l'ancien `framer-motion`).

## Liens
[[Motion (Framer Motion)]] · [[Motion - animate (règles universelles)]] · [[Motion - CSS ou Motion]] · [[CSS Animations et View Transitions]] · [[Transitions]] · [[Web - Micro-interactions UI avec Motion]] · [[UI - Ajouter une animation d'interface pas à pas]] · [[iArt - Web - Performance 60 fps et accessibilité]] · [[iArt Motion Skills - index]]

## 💎 À retenir
UI : 100-250 ms, press à 0,96, ressort 400/30, sortie plus rapide que l'entrée. Pages Next : `template.tsx` + `AnimatePresence mode="wait"` clé sur le pathname + FrozenRouter, ou View Transitions quand un simple fondu ou morph suffit.
