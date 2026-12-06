---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/gestures
licence: MIT
tags: [motion, gestes, drag, swipe, sheet, drawer, springs, base-ui, vaul, motion-dev, emil-kowalski]
---
# Emil - Gestes, drag et sheets (`gestures`)

> Construire des interactions au doigt qui suivent 1:1 et restent interruptibles. Principe fondateur : **tant que le doigt est posé, l'UI EST le doigt ; dès qu'il se lève, la physique prend le relais.**

## Quand l'utiliser
Drawers, bottom sheets, swipe-to-dismiss (toasts, cartes), drag-to-reorder, pull-to-refresh, hold-to-confirm, snap points ; ou un geste qui « traîne », « saute au relâchement », « ne peut pas être rattrapé ».

## Règles clés
### D'abord : construire ou utiliser une lib ?
Un drawer bien fait = drag avec élan, overlay lié à la progression, dismiss sensible à la vitesse, focus trap, Échap. **Par défaut : Base UI Drawer** (`@base-ui/react/drawer`) ; garder Vaul s'il est déjà là. Coder soi-même seulement pour des interactions qu'aucune lib ne couvre (cartes swipe sur mesure).

### Les deux phases de tout geste
| Phase | Règle |
|---|---|
| **TRACK** (doigt posé) | position = pointeur **1:1** ; pas d'easing, pas de durée, pas de spring (un spring ici = « traîner dans du sirop ») ; `useMotionValue` ou écriture directe de `transform` ; **aucun state React par pointermove** ; rubber-band aux bords (`dragElastic` ≈ 0.2) |
| **RELEASE** (doigt levé) | spring **seedé avec la vitesse** du geste (ou transition CSS si le composant est CSS-only) ; **jamais un keyframe** ; dismiss sur **distance (~40–50 % du trajet) OU vitesse** ; rebond **seulement** en fin de drag (0.1–0.3), zéro si fermé par un bouton ; snap-back **rapide** |

### Interruptibilité non négociable
On doit pouvoir rattraper une sheet en pleine fermeture. Les springs gardent leur vitesse quand on les re-cible ; les `@keyframes` repartent de zéro (c'est pour ça que les premiers toasts Sonner « sautaient » à l'arrivée d'un second).

### Valeurs liées
Dériver l'overlay, l'échelle de la page derrière, etc. **de la même motion value** que le drag : ils ne peuvent plus dériver l'un de l'autre, même pendant une inversion.

### Sheets sans spring : la courbe iOS
`cubic-bezier(0.32, 0.72, 0, 1)` sur **500 ms** (courbe de Vaul) : très raide au départ, donc 500 ms restent vifs avec un atterrissage doux. Petit drawer **flottant** : ~200 ms. Couper la transition pendant le swipe (`[data-swiping]`). `data-base-ui-swipe-ignore` sur les enfants interactifs (Vaul : `data-vaul-no-drag`).

### Cohérence spatiale
**On rejette dans la direction d'entrée** : le toast Sonner monte du bas, on le swipe vers le bas.

### Hold
`linear` pendant l'appui (on visualise du temps qui passe), relâché avant la fin → retour vif en `ease-out`. Un timing symétrique ici est un bug.

### Checklist tactile
Vrai téléphone (IP locale) · cibles ≥ **44×44 px** (hitbox invisible `::before`) · `touch-action` sur l'axe (`pan-x` pour un drag vertical : le navigateur garde le scroll horizontal natif et laisse le vertical au geste) · hover gaté `(hover: hover) and (pointer: fine)`.

## Patterns / Code
```jsx
const y = useMotionValue(0);
const overlayOpacity = useTransform(y, [0, drawerHeight], [1, 0]); // une seule source de vérité

<motion.div
  drag="y" style={{ y }}
  dragConstraints={{ top: 0 }} dragElastic={0.2}
  dragMomentum={false} // le relâchement est confié à notre propre spring
  onDragEnd={(e, info) => {
    if (info.offset.y > threshold || info.velocity.y > 500) dismiss();
    else animate(y, 0, { type: 'spring', duration: 0.5, bounce: 0.2, velocity: info.velocity.y });
  }}
/>
```
```css
.DrawerPopup    { transition: transform 0.2s cubic-bezier(0.165, 0.84, 0.44, 1); } /* drawer flottant */
.DrawerBackdrop { transition: opacity  0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
.DrawerPopup[data-swiping] { transition: none; } /* sinon il traîne derrière le doigt */
```

## Pièges à éviter
- Seuil de distance seul : les flicks semblent ignorés. (Projection d'élan : voir [[Emil - Apple Design et Fluid Interfaces]].)
- Durée fixe au relâchement : chaque lancer atterrit pareil = faux.
- Variable CSS sur le parent pour bouger l'enfant : le drag de Vaul ramait au-delà de ~20 items ; corrigé en écrivant `transform` directement.
- Un écran 60 Hz de bureau cache des défauts qu'un téléphone 120 Hz montre.
- Reduced motion : le **tracking reste** (c'est l'utilisateur qui produit le mouvement) ; on retire élan, rebond et décor.
- Un spring « bizarre » → augmenter `damping`. Un geste qui saccade → c'est de la perf ([[Emil - Performance des animations]]).
- Contradiction interne : seuil de vitesse 500 px/s ici vs `0.11` px/ms (110 px/s) dans `emil-design-eng` ; et `apple-design` déconseille toute transition CSS sur un geste. À trancher sur appareil.

## Liens
[[Emil Kowalski - Index]] · [[Emil - Apple Design et Fluid Interfaces]] · [[Emil - Animations Expo et React Native (animate-expo)]] · [[Motion (Framer Motion)]] · [[Stageshow - Texte, apparitions, curseur et drags]]

## 💎 À retenir
Pendant le geste : 1:1, zéro easing, zéro state React. Au relâchement : spring avec la vitesse du doigt, décision sur distance **ou** vitesse, rebond seulement s'il y a eu de la force. Et ne pas coder un drawer à la main : Base UI Drawer ou Vaul.
