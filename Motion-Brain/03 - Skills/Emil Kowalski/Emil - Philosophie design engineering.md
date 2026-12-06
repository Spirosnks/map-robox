---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng
licence: MIT
tags: [motion, ui, design-engineering, philosophie, clip-path, transform, sonner, emil-kowalski]
---
# Emil - Philosophie design engineering (`emil-design-eng`)

> La skill « mère » du dépôt : la philosophie d'Emil Kowalski sur le polish d'interface (détails invisibles, goût entraîné, beauté comme levier) et le catalogue de techniques CSS qu'il utilise dans Sonner et Vaul. À utiliser quand aucune skill plus étroite ne s'applique.

## Quand l'utiliser
Construire ou revoir les interactions d'un composant : états press/hover, origine d'un popover, timing des tooltips, transition vs keyframes, techniques `clip-path`, détails de drag. Pour une seule animation à construire, préférer [[Emil - Construire une animation (animate)]].

## Règles clés
### Philosophie
- **Le goût s'entraîne** : s'entourer de grand travail, rétro-ingénierer les animations, se demander pourquoi ça « fait bien ».
- **Les détails invisibles se cumulent** : l'utilisateur ne remarque rien quand tout se comporte comme il le suppose ; c'est le but. (Citation de Paul Graham : « a thousand barely audible voices all singing in tune ».)
- **La beauté est un levier** : à fonctionnalités égales, on choisit l'outil à l'expérience.

### Le cadre de décision (dans l'ordre)
1. **Faut-il animer ?** Table de fréquence (100+/jour → jamais ; dizaines → réduire fortement ; occasionnel → standard ; rare → délice). Raycast n'a aucune animation d'ouverture : c'est l'optimum pour un outil ouvert des centaines de fois par jour.
2. **Quel but ?** Cohérence spatiale, indication d'état, explication, feedback, éviter un saut brutal.
3. **Quel easing ?** Voir [[Emil - Easing, durées et springs (référentiel)]].
4. **Quelle durée ?** Press 100–160 ms · tooltip 125–200 ms · dropdown 150–250 ms · modale/drawer 200–500 ms.

### Performance perçue
- Un spinner qui tourne **plus vite** fait paraître le chargement plus court (même durée réelle).
- Un select à **180 ms** paraît plus réactif qu'à 400 ms ; `ease-out` 200 ms paraît plus rapide que `ease-in` 200 ms.
- Tooltips : délai sur le premier, puis **instantanés** (pas de délai, pas d'animation) sur les voisins.

### Composants
- **Bouton** : `scale(0.97)` sur `:active` (plage 0.95–0.98), `transition: transform 160ms var(--ease-out)`.
- **Jamais `scale(0)`** : partir de `scale(0.95)` + `opacity: 0` (« un ballon dégonflé a encore une forme »).
- **Popover origin-aware** : `transform-origin: var(--transform-origin)` (Base UI). **Exception : modales**, centrées.
- **Transitions > keyframes** pour l'UI dynamique : une transition se ré-cible depuis la valeur courante, un keyframe repart de zéro.
- **Blur pour masquer un crossfade raté** : `filter: blur(2px)` pendant le passage fond les deux états en un seul objet perçu. Rester < 20 px (coûteux, surtout Safari).
- **`@starting-style`** pour l'entrée sans JS (fallback : attribut `data-mounted` posé dans un `useEffect`).
- **Asymétrie** : lent là où l'utilisateur décide (hold-to-delete 2 s `linear`), rapide là où le système répond (relâchement 200 ms `ease-out`). Sortie plus rapide que l'entrée (ex. 250 ms / 200 ms).
- **Stagger** : 30–80 ms entre éléments, jamais bloquant ; non uniforme (voir [[Emil - Chorégraphie (choreograph)]]).

### Transforms et clip-path
- `translateY(100%)` = la hauteur **de l'élément lui-même** : c'est ainsi que Sonner place ses toasts et Vaul cache son drawer. Préférer les % aux px codés en dur.
- `scale()` met aussi à l'échelle les enfants (texte, icônes) : voulu pour un press.
- 3D : `rotateX/Y` + `transform-style: preserve-3d` (orbites, flips) sans JS.
- `clip-path: inset(haut droite bas gauche)` : chaque valeur « mange » l'élément depuis ce côté. Usages : révélation d'image au scroll (`inset(0 0 100% 0)` → `inset(0 0 0 0)`), hold-to-delete, **onglets à transition de couleur parfaite** (dupliquer la liste d'onglets en version « active », la clipper sur l'onglet actif, animer le clip), slider avant/après.

### Gestes (résumé, détail dans [[Emil - Gestes, drag et sheets (gestures)]])
Dismiss par **vitesse** (`|distance| / temps > ~0.11` px/ms) et pas seulement par seuil ; amortissement aux bords ; pointer capture ; ignorer le 2e doigt ; friction plutôt que mur.

### Les principes Sonner (valables pour tout composant)
1. DX d'abord : `<Toaster />` une fois, `toast()` partout. 2. Bons défauts > options. 3. Le nom crée l'identité (« Sonner » = sonner en français). 4. Gérer les cas limites invisiblement (pause des timers quand l'onglet est caché, pseudo-éléments pour combler les trous entre toasts empilés). 5. Transitions, pas keyframes. 6. Une doc qu'on peut toucher.
**Cohésion** : Sonner est un peu plus lent que l'UI standard et utilise `ease` (pas `ease-out`) pour paraître élégant ; le mouvement colle à la personnalité du composant (ludique = plus de rebond, dashboard = net et rapide).

## Patterns / Code
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1); /* courbe iOS (Ionic) */
}
/* Tooltip : instantané après le premier */
.tooltip { transition: transform 125ms var(--ease-out), opacity 125ms var(--ease-out); transform-origin: var(--transform-origin); }
.tooltip[data-starting-style], .tooltip[data-ending-style] { opacity: 0; transform: scale(0.97); }
.tooltip[data-instant] { transition-duration: 0ms; }
```
```jsx
// Interaction souris décorative : lisser avec un spring (Motion)
const rotation = useTransform(mouseX, (x) => x * 0.1);
const springRotation = useSpring(rotation, { stiffness: 100, damping: 10 });
```
Format de revue imposé : **un tableau Markdown `| Before | After | Why |`**, jamais une liste « Before:/After: ».

## Pièges à éviter
- Une interaction souris décorative est OK sur une page marketing, **pas** sur un graphique fonctionnel (banque) : là, aucune animation est mieux.
- Variables CSS héritables : mettre à jour `--swipe-amount` sur un parent recalcule le style de **tous** les enfants ; écrire `transform` directement sur l'élément.
- Vérifier au ralenti (×2 à ×5, panneau Animations de Chrome), image par image, sur vrai appareil pour le tactile, et **le lendemain avec un œil frais**.
- Opacité + hauteur d'une liste qui entre/sort : pas de formule, ajuster à l'œil.

## Liens
[[Emil Kowalski - Index]] · [[Emil - Easing, durées et springs (référentiel)]] · [[Easing]] · [[Timing et durées]] · [[Motion (Framer Motion)]] · [[CSS Animations et View Transitions]] · [[12 principes de l'animation]]

## 💎 À retenir
Trois réflexes qui changent tout : `scale(0.97)` au press, `transform-origin` au déclencheur, `ease-out` fort au lieu des courbes CSS natives. Et un mantra : l'élégance vient de la **cohésion** (courbe, durée, design et nom du composant racontent la même chose).
