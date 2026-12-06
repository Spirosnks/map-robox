---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/blob/main/skills/animate/css-or-motion.md
licence: MIT
tags: [motion, css, decision, ui]
---
# Motion — CSS ou Motion ?
> Le tableau de décision de l'AI Kit : prendre l'outil le plus simple qui marche cross-browser ; Motion dès que l'animation peut être interrompue (springs qui gardent leur vélocité).

## Quand l'utiliser
- Avant d'ajouter la moindre animation à un projet.

## Règles clés
| Effet | Outil | Pourquoi |
|---|---|---|
| Hover / focus / press | Ça dépend | Motion gère l'interaction avec les autres gestes (`whileHover`, `whileTap`, `hover`, `press`) |
| Transforms indépendants (x, y, rotate) | Motion | springs par défaut, interruptibles |
| Couleur / ombre / opacité au changement de classe | souvent CSS `transition` | |
| Fade/slide au montage | CSS `@starting-style` ou `@keyframes` si rien d'autre ; sinon Motion | |
| Spinners, shimmer, boucles infinies | CSS `@keyframes` (sauf interruption) | |
| Élément qui **quitte le DOM** | Motion `AnimatePresence` + `exit` | React/Vue retirent le nœud immédiatement, CSS n'a pas le temps |
| Changement de layout (reorder, grille, carte qui s'agrandit) | Motion `layout` | CSS ne sait pas animer entre deux layouts ; View Transitions gère mal l'interruption |
| Un élément entre deux endroits (indicateur d'onglet, carte → modale) | Motion `layoutId` | shared element |
| `height` ↔ `auto` | Motion `animate={{ height: "auto" }}` | CSS exige `interpolate-size` (vérifier le support) |
| Drag, swipe, reorder | Motion `drag`, `Reorder` | suivi pointeur, contraintes, vélocité de lâcher |
| Toggles martelés, gestes lâchés avec vitesse | springs Motion | gardent la vélocité si interrompus |
| Listes en stagger | CSS `transition-delay` (liste courte fixe) / Motion `stagger()` (dynamique ou sorties) | |
| Progression de scroll, parallax | `scroll` / `useScroll` (accélération matérielle auto si supportée) | marche aussi pour piloter du JS |
| Entrée au scroll | `whileInView` / `inView` | |

## Patterns / Code
```css
/* Entrée au montage sans JS */
.toast { transition: opacity .2s, transform .2s; }
@starting-style { .toast { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .toast { transition: opacity .2s; } }
```

## Pièges à éviter
- Utiliser CSS pour une sortie de composant React/Vue (rien ne s'anime).
- View Transitions API pour des changements interrompables.
- (complément) Ce tableau ignore GSAP : pour une **timeline** longue, du scroll storytelling, du SVG morph ou du texte splitté, voir [[GSAP vs Motion vs CSS]].

## Liens
[[Motion - animate (règles universelles)]] · [[GSAP vs Motion vs CSS]] · [[Motion (Framer Motion)]] · [[Motion - css-spring]]

## 💎 À retenir
**CSS** pour les états simples, boucles et entrées au montage ; **Motion** dès qu'il y a sortie du DOM, layout, shared element, drag ou interruption. Critère décisif : « l'animation peut-elle être interrompue ? »
