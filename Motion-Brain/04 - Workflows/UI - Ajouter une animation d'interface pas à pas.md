---
type: workflow
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills
licence: MIT
tags: [workflow, ui, web, css, easing, durees, press, popover, tooltip, modal, reduced-motion]
---
# UI - Ajouter une animation d'interface pas à pas

> Recette pour décider **s'il faut** animer un élément d'UI, puis l'animer correctement : fréquence d'usage → but → propriété → courbe → durée → origine → interruptibilité → reduced motion → vérification au ralenti. Synthèse des skills `animate`, `emil-design-eng`, `improve-animations` d'Emil Kowalski, recoupée avec Hallmark.

## Quand l'utiliser
Ajouter un press, un popover, un tooltip, une modale, un toast ou une liste animée dans une app web. Pour une landing page, voir [[Hallmark - Landing page avec motion maîtrisé]] ; pour une démo regardée (pas utilisée), [[Stageshow - Démo produit animée avec curseur]].

## Règles clés
### Étape 1 : faut-il animer ? (table de fréquence d'Emil)
| Fréquence | Décision |
|---|---|
| 100+ fois par jour (raccourcis clavier, palette de commandes) | **aucune animation** |
| des dizaines de fois par jour (survols, navigation de liste) | supprimer ou réduire fortement |
| occasionnel (modales, drawers, toasts) | animation standard |
| rare, première fois (onboarding, célébration) | on peut ajouter du délice |
Puis la question de Hallmark : **« Qu'est-ce qu'on perdrait si c'était instantané ? »** Si rien, ne pas animer.

### Étape 2 : choisir propriété, courbe, durée
- Propriétés : `transform` et `opacity` (exceptions documentées : `clip-path`, hauteur mesurée d'un accordéon). **Jamais `transition: all`.**
- Courbes (Emil) : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` pour entrer/sortir, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` pour ce qui bouge déjà à l'écran, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`. **Jamais `ease-in` sur de l'UI.**
- Durées :
| Élément | Durée |
|---|---|
| Press | 100–160 ms |
| Tooltip, petit popover | 125–200 ms |
| Dropdown, select | 150–250 ms |
| Modale, drawer | 200–500 ms |
| UI en général | < 300 ms |

### Étape 3 : origine et physicalité
- **Jamais `scale(0)`** : partir de `scale(0.9–0.97)` + `opacity: 0`.
- Popover, dropdown, tooltip : `transform-origin` = le déclencheur. **Modale exemptée** (centre).
- Press : `scale(0.97)` (0.95–0.98) sur `:active`.

### Étape 4 : interruptibilité
- **Transitions CSS** (se re-ciblent) pour tout ce qui est déclenché vite ou réversible (toasts, toggles, accordéons) ; keyframes seulement pour du prédéterminé.
- Entrée sans JS : `@starting-style`.
- Geste → **spring** (garde la vitesse) : Motion `{ type: "spring", duration: 0.5, bounce: 0.2 }`, bounce 0.1–0.3.

### Étape 5 : accessibilité
- `prefers-reduced-motion: reduce` : **moins, pas zéro** : garder l'opacité/couleur, retirer le déplacement (Hallmark : crossfade de 150 ms).
- Survols gardés par `@media (hover: hover) and (pointer: fine)`.
- Focus ring **instantané** (Hallmark, gate 15).

### Étape 6 : vérifier
Ralentir (DevTools Animations à 10 % ou durée × 5), regarder image par image, tester l'interruption (cliquer pendant l'animation), tester sur un vrai appareil tactile, revoir le lendemain avec un œil frais (Emil).

## Patterns / Code
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}
/* 1. Press */
.button { transition: transform 160ms var(--ease-out); }
.button:active { transform: scale(0.97); }

/* 2. Popover qui sort de son déclencheur */
.popover {
  transform-origin: var(--transform-origin);
  transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out);
}
.popover[data-starting-style], .popover[data-ending-style] { opacity: 0; transform: scale(0.95); }

/* 3. Tooltip : rapide, puis instantané pour les voisins */
.tooltip { transition: transform 125ms var(--ease-out), opacity 125ms var(--ease-out); }
.tooltip[data-instant] { transition-duration: 0ms; }

/* 4. Reduced motion : garder le fondu, retirer le mouvement */
@media (prefers-reduced-motion: reduce) {
  .popover, .tooltip { transform: none !important; }
}
```
(`data-starting-style` / `data-ending-style` / `--transform-origin` sont fournis par Base UI ; en CSS natif, `@starting-style` pour l'entrée.)

## Pièges à éviter
- Animer une action fréquente (palette de commandes, raccourci) : Emil et Hallmark convergent (Hallmark : la palette s'ouvre **instantanément**).
- **Divergence** : Hallmark utilise `ease-in` pour les sorties (à 60–75 % de la durée), Emil l'interdit en UI ; Hallmark met **800–1000 ms de délai** sur un tooltip au survol, Emil anime le tooltip en 125–200 ms et rend instantanés les suivants. Choisir une école par produit et la documenter en tokens.
- Animer une variable CSS sur le parent pour piloter les enfants (recalcul de style de tous les enfants).
- Motion (Framer) < 14.2 : raccourcis `x`/`y`/`scale` non accélérés.

## Liens
[[Emil - Construire une animation (animate)]] · [[Emil - Easing, durées et springs (référentiel)]] · [[Emil - Performance des animations]] · [[Hallmark - Motion et microinteractions]] · [[UI - Auditer et assainir le motion d'une app]] · [[Web - Micro-interactions UI avec Motion]] · [[Motion (Framer Motion)]] · [[CSS Animations et View Transitions]] · [[Easing]]

## 💎 À retenir
D'abord la fréquence (100+/jour = rien), puis `transform`/`opacity`, ease-out, < 300 ms, jamais `scale(0)`, origine au déclencheur, transitions interruptibles, reduced motion = moins mais pas zéro, et une vérification au ralenti.
