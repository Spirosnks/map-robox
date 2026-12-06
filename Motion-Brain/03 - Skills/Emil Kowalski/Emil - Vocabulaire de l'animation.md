---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/animation-vocabulary
licence: MIT
tags: [motion, vocabulaire, glossaire, prompt, emil-kowalski]
---
# Emil - Vocabulaire de l'animation (`animation-vocabulary`)

> Glossaire **inversé** : on décrit un effet avec ses mots (« le truc qui rebondit quand le popover s'ouvre ») et on obtient le terme exact (*Pop in*) pour bien prompter une IA ou un designer. Les termes restent en anglais (c'est ce qu'il faut taper) ; définitions traduites ici.

## Quand l'utiliser
« Comment ça s'appelle quand… ? », ou pour écrire un brief/prompt d'animation précis. Pour *construire* l'effet, voir [[Emil - Construire une animation (animate)]].

## Règles clés
Lire l'intention (ce qu'on voit/ressent), donner le meilleur terme puis 1–2 alternatives en les distinguant, avouer une approximation, rester bref. Paires à toujours départager : *Clip-path* vs *Mask*, *Pop in* vs *Bounce*, *Shared element transition* vs *Layout animation*.

## Patterns / Code — le glossaire
| Famille | Terme | Définition |
|---|---|---|
| Entrées/sorties | Fade in/out | apparaît/disparaît par l'opacité |
| | Slide in | entre en glissant depuis un bord |
| | Scale in | grandit vers sa taille, souvent avec fondu |
| | Pop in | apparaît avec un léger dépassement |
| | Reveal | dévoilé progressivement (clip-path/mask) |
| | Enter / Exit | animation d'ajout / de retrait |
| Séquence & timing | Keyframes | points définis (0 %, 50 %, 100 %) interpolés |
| | Interpolation / Tween | génération des intermédiaires |
| | Stagger | plusieurs éléments décalés d'un petit délai (cascade) |
| | Orchestration | timing délibéré de plusieurs animations comme un seul geste |
| | Delay / Duration | délai avant départ / durée |
| | Fill mode | garde le style de la 1re/dernière frame avant/après (`forwards`) |
| | Stepped animation | découpée en pas discrets (compte à rebours) |
| Transforms | Translate · Scale · Rotate · Skew | déplacer · agrandir/réduire · tourner · cisailler |
| | 3D tilt / Flip | `rotateX`/`rotateY` |
| | Perspective | force de l'effet 3D (petite valeur = plus de profondeur) |
| | Transform origin | point d'ancrage du scale/rotate |
| | Origin-aware animation | l'élément sort de son déclencheur (popover depuis le bouton) |
| Transitions d'état | Crossfade | l'un s'efface pendant que l'autre apparaît, au même endroit |
| | Continuity transition | relie visuellement l'avant et l'après |
| | Morph | une forme devient une autre (Dynamic Island) |
| | Shared element transition | un élément voyage et se transforme (vignette → carte) |
| | Layout animation | taille/position animées au lieu de sauter |
| | Accordion / Collapse | hauteur qui s'ouvre/se ferme |
| | Direction-aware transition | glisse dans un sens en avant, dans l'autre en arrière |
| Scroll | Scroll reveal | entre en vue en fondant/glissant |
| | Scroll-driven animation | progression liée directement au scroll |
| | Parallax | plans à vitesses différentes |
| | Page transition / View transition | animation de navigation / le navigateur morphe entre deux états |
| Feedback | Hover effect · Press/Tap feedback | changement au survol · léger scale-down au clic |
| | Hold to confirm | jauge qui se remplit pendant l'appui |
| | Drag · Drag to reorder · Swipe to dismiss | saisir · réordonner · rejeter en glissant |
| | Rubber-banding | résistance et retour au-delà d'une borne (overscroll iOS) |
| | Shake / Wiggle · Ripple | secousse d'erreur · cercle depuis le point de tap |
| Easing | Ease-out / Ease-in / Ease-in-out / Linear | vite→lent (défaut UI) / lent→vite (à éviter) / lent-vite-lent (A→B à l'écran) / constant (spinners) |
| | Cubic-bezier · Asymmetric easing | courbe sur mesure · accélère et freine à des rythmes différents |
| Springs | Spring · Stiffness · Damping · Mass · Bounce | physique · force de rappel · vitesse d'amortissement · poids · dépassement |
| | Perceptual duration | temps pour *paraître* fini |
| | Momentum · Velocity · Interruptible animation | élan · vitesse/direction transmise · redirigeable en vol |
| Ambiance | Marquee · Loop · Alternate (yoyo) · Orbit · Pulse · Float · Idle animation | défilement en boucle · répétition · aller-retour · orbite · pulsation · flottement · mouvement d'attente |
| Polish | Blur · Clip-path · Mask · Before/after slider | flou masquant · découpe nette · découpe à bords doux · comparateur |
| | Line drawing · Text morph · Skeleton/Shimmer | tracé SVG · texte qui change caractère par caractère · placeholder avec reflet |
| | Number ticker · Tabular numbers · Typewriter | chiffres qui roulent · chiffres à chasse fixe · frappe caractère par caractère |
| Performance | FPS · Jank · Dropped frame · Compositing · will-change · Layout thrashing | — (voir [[Emil - Performance des animations]]) |
| Principes | Purposeful animation · Anticipation · Follow-through · Squash & stretch · Perceived performance · Frequency of use · Spatial consistency · Hardware acceleration · Reduced motion | — (voir [[12 principes de l'animation]]) |

## Pièges à éviter
- Ne pas inventer de termes hors glossaire ; si rien ne colle, décrire avec ses mots (« un *stagger* d'entrées *scale-in* »).
- *Clip-path* = bords nets ; *Mask* = bords doux, fondables.

## Liens
[[Emil Kowalski - Index]] · [[12 principes de l'animation]] · [[Easing]] · [[Typographie animée]] · [[CSS Animations et View Transitions]]

## 💎 À retenir
Le bon mot fait le bon prompt : « origin-aware scale-in, ease-out 200 ms, stagger 40 ms » vaut mieux que « fais un truc fluide ». Ce glossaire est aussi une bonne grille pour nommer les effets dans un brief de motion vidéo.
