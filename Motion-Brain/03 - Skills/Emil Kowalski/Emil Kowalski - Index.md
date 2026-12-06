---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills
licence: MIT
tags: [motion, ui, index, design-engineering, easing, springs, css, motion-dev, react-native]
---
# Emil Kowalski - Index

> 21 skills d'Emil Kowalski (ex-Vercel, Linear, auteur de Sonner et Vaul) pour que l'agent ait du **goût en animation d'interface** : quand animer (souvent : ne pas animer), quelle courbe, quelle durée, quelles propriétés, comment interrompre. C'est la référence du vault pour le **motion d'UI web / React Native**, pas pour la vidéo.

## Quand l'utiliser
Dès qu'une interface bouge : un composant (dropdown, toast, drawer), un groupe (stagger, hero), un geste (drag, sheet), un audit de codebase, une app qui « fait lent ». Pour une vidéo motion (Remotion, After Effects), on en garde surtout les tables d'easing/durées et la philosophie de retenue.

### Les 21 skills, regroupés
| Famille | Skill | Rôle | Note du vault |
|---|---|---|---|
| Référence | `emil-design-eng` | Philosophie générale, détails invisibles, clip-path, Sonner | [[Emil - Philosophie design engineering]] |
| Référence | (STANDARDS / AUDIT) | Tables d'easing, durées, springs consolidées | [[Emil - Easing, durées et springs (référentiel)]] |
| Construire | `animate` | Une animation web de A à Z + 13 recettes | [[Emil - Construire une animation (animate)]] |
| Construire | `choreograph` | Plusieurs éléments : ordre, chevauchement, immobilité | [[Emil - Chorégraphie (choreograph)]] |
| Construire | `gestures` | Drag, swipe, sheets, snap, hold-to-confirm | [[Emil - Gestes, drag et sheets (gestures)]] |
| Construire | `animate-expo` | Même exigence en React Native / Expo (Reanimated 4) | [[Emil - Animations Expo et React Native (animate-expo)]] |
| Référence | `apple-design` | WWDC « Designing Fluid Interfaces » traduit pour le web | [[Emil - Apple Design et Fluid Interfaces]] |
| Diagnostiquer | `animation-performance` | Pourquoi ça saccade, budget de frame | [[Emil - Performance des animations]] |
| Gouverner | `review-animations` · `improve-animations` · `find-animation-opportunities` · `remove-animations` | Revue stricte, audit + plans, chercher / retirer du motion | [[Emil - Revoir, auditer, ajouter, retirer du motion]] |
| Nommer | `animation-vocabulary` | Glossaire inversé « comment ça s'appelle ? » | [[Emil - Vocabulaire de l'animation]] |
| Hors motion | `prototype` · `break-ui` · `mobile-native` · `fix-layout-shift` · `learn-taste` · `pick-ui-library` · `ask-sonner` · `write-swift` · `ask-emil` | Variantes, pire-cas, web mobile, CLS, mémoire de goût, librairies, Sonner, Swift, routeur | [[Emil - Skills UI hors motion]] |

Workflows : [[UI - Ajouter une animation d'interface pas à pas]] · [[UI - Auditer et assainir le motion d'une app]].
Outil associé : [[CSS Animations et View Transitions]] · [[Motion (Framer Motion)]].
Source : [[emilkowalski-skills]].

## Règles clés (le socle commun aux 21 skills)
- **Fréquence d'abord** : 100+ fois/jour (raccourci clavier, palette ⌘K) → **aucune animation**. Dizaines/jour → quasi imperceptible. Occasionnel (modale, drawer, toast) → standard. Rare (onboarding, succès) → budget « délice ».
- **Un but nommable** : feedback, cohérence spatiale, indication d'état, éviter un changement brutal, explication. « Ça fait joli » sur un élément fréquent = refus.
- **Easing** : entrée/sortie → `ease-out` ; déplacement à l'écran → `ease-in-out` ; hover/couleur → `ease` ; mouvement constant → `linear`. **Jamais `ease-in` sur de l'UI.**
- **Tokens** : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` · `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` · `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- **Durées UI < 300 ms** (exceptions : modales/drawers ≤ 500 ms, toasts Sonner 400 ms `ease`).
- **`transform` + `opacity`** (clip-path et hauteur mesurée d'accordéon tolérés). Jamais `transition: all`, jamais `scale(0)`.
- **Interruptible** : transitions CSS ou springs, pas de `@keyframes` sur ce qui se déclenche vite.
- **Accessibilité** livrée avec l'animation : `prefers-reduced-motion` (plus doux, pas zéro) + hover sous `@media (hover: hover) and (pointer: fine)`.

## Patterns / Code
Les deux antisèches du dépôt (`ui-cheatsheet.md`, `performance-cheatsheet.md`), fusionnées :

| Problème | Solution |
|---|---|
| Les chiffres tremblent quand ils changent | `font-variant-numeric: tabular-nums` |
| Gros titre qui « flotte » | tracking serré `-0.02em` |
| Le bouton semble mort | `transform: scale(0.97)` sur `:active` |
| Transition qui « sonne faux » | `filter: blur(2px)` pendant la transition |
| Dropdown mou | `ease-out` < 300 ms, jamais `ease-in` |
| Popover qui pousse du mauvais endroit | `transform-origin` au déclencheur (modales : centre) |
| Animation qui saccade | animer `transform`/`opacity`, pas `width`/`top` |
| Blur coûteux | blur animé < 20 px |
| `x`/`y` de Motion qui sautent des frames | `motion` ≥ 14.2, ou chaîne `transform` |
| React re-render à chaque frame | écrire dans `ref.current.style`, pas dans le state |
| Décalage de 1 px au démarrage | `will-change: transform` (seulement si constaté) |
| Dégradé avec une arête visible | dégradé « easé » (arrêts de couleur supplémentaires le long d'une courbe) |

## Pièges à éviter
- Lire les skills comme un menu d'options : elles sont **prescriptives** (« fais le choix, une ligne de justification, écris le code »).
- Les skills de revue (`review-animations`, `prototype`, `pick-ui-library`, `ask-emil`) sont en `disable-model-invocation: true` : à appeler explicitement.
- Chaque skill commence par une phrase d'accueil figée (« I'm ready to… ») : c'est un tic d'invocation, pas un contenu.

## Liens
[[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[Motion (Framer Motion)]] · [[CSS Animations et View Transitions]] · [[Stageshow - Index]] · [[Hallmark - Index]]

## 💎 À retenir
Le meilleur réglage d'animation est souvent **pas d'animation**. Quand il en faut une : but nommé → `transform/opacity` → `ease-out` fort (`0.23, 1, 0.32, 1`) → moins de 300 ms → interruptible → reduced-motion livré avec. Ce dépôt est la référence « goût » du vault pour tout motion d'interface.
