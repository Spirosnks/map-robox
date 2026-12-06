---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/blob/main/skills/review-animations/STANDARDS.md
licence: MIT
tags: [motion, easing, cubic-bezier, durees, springs, reference, ui, emil-kowalski]
---
# Emil - Easing, durées et springs (référentiel)

> Toutes les valeurs chiffrées du dépôt d'Emil Kowalski réunies en un seul endroit (elles sont dupliquées dans `STANDARDS.md`, `AUDIT.md`, `animate`, `emil-design-eng`, `apple-design`, `animate-expo`), dédupliquées et comparées avec [[Stageshow - Index|Stageshow]] et [[Hallmark - Index|Hallmark]]. Règle du dépôt : **ne jamais approximer une valeur**, la copier d'ici ou des tokens du projet.

## Quand l'utiliser
Chaque fois qu'il faut écrire une durée, une courbe ou une config de spring pour de l'UI. Pour une vidéo/explainer, voir aussi [[Easing]] et [[Timing et durées]].

## Règles clés
### Quelle courbe ?
| Situation | Easing | Pourquoi |
|---|---|---|
| Entre ou sort | `ease-out` | démarre vite = réactif |
| Se déplace / se transforme à l'écran | `ease-in-out` | accélère puis freine, naturel |
| Hover, changement de couleur | `ease` | doux, non directionnel |
| Mouvement constant (marquee, progress, hold-to-confirm) | `linear` | le temps passe linéairement |
| Par défaut | `ease-out` | |
| **Jamais sur de l'UI** | `ease-in` | retarde le moment exact que l'œil regarde |

Les courbes natives CSS sont « trop faibles » : utiliser des versions fortes, prises sur [easing.dev](https://easing.dev/) ou [easings.co](https://easings.co/), jamais inventées à la main (« ne pas écrire `cubic-bezier(0.4, 0, 0.2, 1)` parce que ça a l'air familier »).

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);   /* ease-out fort pour l'UI */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);  /* déplacement à l'écran */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);   /* sheet iOS (Ionic / Vaul), 500 ms */
```
Autres courbes citées : petit drawer flottant `cubic-bezier(0.165, 0.84, 0.44, 1)` sur 200 ms ; dessin SVG (case + coche) `cubic-bezier(0.645, 0.045, 0.355, 1)` ; hauteur de conteneur qui suit un swap de vue `[0.25, 1, 0.5, 1]` sur 0.27 s.

### Quelle durée ?
| Élément | Web (`animate`) | React Native (`animate-expo`) |
|---|---|---|
| Feedback de press | 100–160 ms | 100–150 ms (120 ms dans la recette) |
| Tooltip, petit popover | 125–200 ms | — |
| Toggle, chip, petit état | — | 150–200 ms |
| Dropdown, select | 150–250 ms | — |
| Modale, drawer | 200–500 ms | spring ~300 ms perçus |
| Toast | 400 ms `ease` (Sonner) | 300 ms entrée / 250 ms sortie |
| Transition d'écran | — | défaut de la plateforme (push iOS 350 ms) |
| Marketing / explicatif | peut être plus long | — |

**Règle : UI < 300 ms.** Exceptions documentées : modales, drawers, sheets, toasts. Sortie ~20 % plus rapide que l'entrée.

### Springs
| Contexte | Config | Source |
|---|---|---|
| Défaut « Apple », facile à raisonner | `{ type: "spring", duration: 0.5, bounce: 0.2 }` (Motion) | emil-design-eng, gestures |
| Physique classique | `{ type: "spring", mass: 1, stiffness: 100, damping: 10 }` | emil-design-eng |
| Défaut sans dépassement | damping ratio `1.0`, response `0.3–0.4` s ; web : `bounce: 0, duration: 0.4` | apple-design |
| Après un geste avec élan (flick) | damping ~`0.8` ; web : `bounce: 0.2` | apple-design |
| PiP / repositionnement | damping 1.0, response 0.4 | apple-design (valeurs Apple) |
| Rotation | damping 0.8, response 0.4 | apple-design |
| Drawer / sheet | damping 0.8, response 0.3 | apple-design |
| RN : défaut | `{ duration: 400, dampingRatio: 1 }` | animate-expo |
| RN : snap-back après drag | `{ duration: 400, dampingRatio: 0.8, velocity }` | animate-expo |
| RN : sheet | `{ duration: 300, dampingRatio: 0.8, velocity }` (+ `overshootClamping: true` au dismiss) | animate-expo |

- **Bounce 0.1–0.3**, et **seulement si le geste a apporté de l'élan** : un menu qui s'ouvre au clic = 0 rebond ; une carte qu'on lance = un peu.
- Le rebond est **inversement proportionnel à la taille** : petits éléments = plus de rebond pour paraître vivants.
- Un spring « bizarre » se corrige le plus souvent en **augmentant le damping**.
- Le `damping` de Motion est un coefficient physique, **pas** le damping ratio d'Apple.

### Stagger
30–80 ms entre éléments, total ≲ 300 ms en UI produit ; au-delà du 5e élément, même délai que le 5e. Marketing/hero : 100–150 ms sur des entrées de 0.5–0.6 s.

## Patterns / Code
```js
// Motion : spring seedé par la vitesse du geste
animate(el, { y: 0 }, { type: 'spring', bounce: 0, duration: 0.4 });           // défaut
animate(el, { y: target }, { type: 'spring', bounce: 0.2, duration: 0.4 });    // après flick
```
```js
// Reanimated : courbes fortes
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1);
```

## Pièges à éviter — contradictions entre sources
| Sujet | Emil Kowalski | Stageshow (Benji Taylor) | Hallmark (Nutlope) |
|---|---|---|---|
| Courbe de sortie | `ease-out`, **jamais `ease-in`** | sorties en reverse stagger, courbes douces | `--ease-in` (`0.7, 0, 0.84, 0`) à 60–75 % de la durée d'entrée |
| ease-out de référence | `0.23, 1, 0.32, 1` | `0.22, 1, 0.36, 1` (kit), arrivée `0.25, 0.8, 0.25, 1` | `0.16, 1, 0.3, 1` (expo-out) |
| Mot-clé `ease` | OK pour hover et toasts Sonner | — | **interdit** (« jamais le `ease` du navigateur ») |
| Press | `scale(0.97)` | press visuel du kit | `translateY(1px)` ; le thème Hum interdit `scale()` |
| Tooltip | délai initial, puis instantané | — | 800–1000 ms au survol, **0 au focus** |
| Accordéon | `height` toléré si mesuré, 200 ms | `Collapse` (hauteur + fondu) | `grid-template-rows: 0fr → 1fr`, **jamais `height`** (Floor) |
| Indicateur d'onglet | `width` toléré sur un élément absolu sans enfants | `Segmented`/`Tabs` du kit | `translate` + `scaleX`, **jamais `width`** |
| Stagger | 30–80 ms, ≤ 300 ms total | 40–80 ms (60 par défaut), 80–120 ms entre tuiles | 30–50 ms lignes, 60–100 ms blocs, ≤ 500 ms total |
| Durées | press 100–160, dropdown 150–250, modale ≤ 500 | arrivées « storytelling » 0.8–1 s | 120 / 220 / 420 ms (3 tokens) |
| Seuil de vitesse de dismiss | `> 0.11` px/ms (= 110 px/s) | — | — |

Contradiction **interne** au dépôt : `gestures` dismisse à `info.velocity.y > 500` px/s, `emil-design-eng` à 0.11 px/ms (110 px/s) — choisir selon l'API (Motion = px/s) et tester sur appareil. Et `apple-design` déconseille les transitions CSS pour tout ce qui est piloté au geste, alors que `gestures` accepte une transition CSS au relâchement d'un Base UI Drawer (compromis : le composant est CSS-only, la transition est coupée pendant le swipe via `[data-swiping]`).

Les écarts s'expliquent par le **contexte** : Emil = UI produit utilisée tous les jours ; Stageshow = démo marketing qu'on regarde (lent, lisible) ; Hallmark = landing page (sorties `ease-in` assumées, motion minimal).

## Liens
[[Easing]] · [[Timing et durées]] · [[Emil Kowalski - Index]] · [[Emil - Apple Design et Fluid Interfaces]] · [[Stageshow - Story, boucles et rythme]] · [[Hallmark - Motion et microinteractions]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Trois courbes suffisent : `0.23, 1, 0.32, 1` (entrer/sortir), `0.77, 0, 0.175, 1` (se déplacer), `0.32, 0.72, 0, 1` sur 500 ms (sheet). UI < 300 ms. Springs : 0 rebond par défaut, 0.2 seulement après un geste. Les autres sources divergent surtout sur la **sortie** (Hallmark assume `ease-in`) : en UI quotidienne, suivre Emil.
