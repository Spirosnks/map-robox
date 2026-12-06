---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/animate
licence: MIT
tags: [motion, ui, css, waapi, motion-dev, recettes, toast, drawer, popover, emil-kowalski]
---
# Emil - Construire une animation (`animate`)

> Skill de **construction** : transforme « anime ce truc » en une implémentation qui passerait la revue stricte du premier coup, en prenant les décisions dans le bon ordre. Livrée avec 13 recettes prêtes (bouton, dropdown, tooltip, modale, drawer, toast, accordéon, stagger, hold-to-confirm, onglets, scroll reveal, drag-to-dismiss, crossfade flouté).

## Quand l'utiliser
Ajouter une animation web précise. Pas pour auditer (→ [[Emil - Revoir, auditer, ajouter, retirer du motion]]), ni pour plusieurs éléments coordonnés (→ [[Emil - Chorégraphie (choreograph)]]), ni pour React Native (→ [[Emil - Animations Expo et React Native (animate-expo)]]).

## Règles clés
**Deux échecs, le premier est pire** : animer ce qui ne devrait pas l'être ; animer avec les mauvais ingrédients (`ease-in` en entrée, `scale(0)`, keyframes sur un toast).

**Règles dures** : suivre la séquence dans l'ordre · aucune valeur approximée · étendre les tokens existants du projet, ne pas en créer un système parallèle · reduced motion et gating du hover livrés avec · l'outil le moins cher qui marche (pas de lib pour un fondu).

### La séquence en 7 étapes
1. **Faut-il animer ?** (table de fréquence ; une action clavier = disqualifiée). Si non : le dire, proposer l'alternative sans motion.
2. **Quel but ?** Feedback · cohérence spatiale · indication d'état · éviter un saut · explication · délice (seulement au palier rare). Données lues/utilisées = ne bougent pas pour le style.
3. **Quel outil ?** (le premier qui convient)

| Besoin | Outil |
|---|---|
| Hover, press, couleur, toggle par classe/attribut | transition CSS |
| Entrée au montage sans état JS | `@starting-style` |
| Mouvement prédéterminé qui doit rester fluide pendant un chargement | animation CSS (compositor) |
| Contrôle programmatique sans lib | WAAPI `element.animate()` |
| Springs, layout, exit, valeurs pilotées au geste | [[Motion (Framer Motion)]] |
| Un **composant** (toast, drawer, ⌘K) | une librairie (voir [[Emil - Skills UI hors motion]]) |

4. **Propriétés** : `transform` + `opacity` (clip-path toléré ; `height` seulement pour un accordéon). Jamais `scale(0)` → `scale(0.9–0.97)` + opacité 0. `transform-origin` au déclencheur (modales exemptées). `%` dans `translate()`. Ne jamais piloter le transform d'un enfant par une variable CSS du parent.
5. **Easing et durée, ou spring** : voir [[Emil - Easing, durées et springs (référentiel)]]. Spring pour drag avec élan, élément « vivant », geste interruptible, suivi de souris décoratif.
6. **Interruption et sortie** : transitions (pas keyframes) pour tout ce qu'on déclenche deux fois en une seconde ; springs pour les gestes ; **sortir par où on est entré** ; timing asymétrique là où l'utilisateur décide.
7. **Reduced motion et hover** : même timing, opacité seule.

## Patterns / Code
```css
/* Dropdown / popover / menu */
.popover {
  transform-origin: var(--transform-origin); /* fourni par Base UI */
  transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out);
}
.popover[data-starting-style], .popover[data-ending-style] { opacity: 0; transform: scale(0.95); }

/* Modale : le seul popover centré */
.modal { transform-origin: center; transition: opacity 250ms var(--ease-out), transform 250ms var(--ease-out); }
.modal[data-starting-style], .modal[data-ending-style] { opacity: 0; transform: scale(0.96); }
.backdrop { transition: opacity 250ms var(--ease-out); }

/* Drawer (Vaul) */
.drawer { transform: translateY(0); transition: transform 500ms var(--ease-drawer); }
.drawer[data-closed] { transform: translateY(100%); }

/* Toast (Sonner) : 400 ms ease, entrée sans JS */
.toast {
  opacity: 1; transform: translateY(0);
  transition: opacity 400ms ease, transform 400ms ease;
  @starting-style { opacity: 0; transform: translateY(100%); }
}

/* Hold-to-confirm : lent à l'appui, sec au relâchement */
.overlay { clip-path: inset(0 100% 0 0); transition: clip-path 200ms var(--ease-out); }
.button:active .overlay { clip-path: inset(0 0 0 0); transition: clip-path 2s linear; }
.button:active { transform: scale(0.97); }

/* Scroll reveal : pages marketing seulement, une fois */
.reveal { clip-path: inset(0 0 100% 0); transition: clip-path 600ms var(--ease-in-out); }
.reveal[data-visible] { clip-path: inset(0 0 0 0); }

/* Reduced motion */
@media (prefers-reduced-motion: reduce) { .element { animation-name: fade; } }
@keyframes fade { from { opacity: 0; } }
@media (hover: hover) and (pointer: fine) { .element:hover { transform: scale(1.05); } }
```
```js
// Drag to dismiss : vitesse OU distance
const velocity = Math.abs(swipeAmount) / (Date.now() - dragStartTime.current);
if (Math.abs(swipeAmount) >= SWIPE_THRESHOLD || velocity > 0.11) dismiss();
element.style.transform = `translateY(${distance}px)`; // jamais via une variable CSS du parent

// WAAPI, sans lib
element.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
  { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
```
Onglets à couleur parfaite : dupliquer la liste, styler la copie en « actif », `clip-path: inset(0 60% 0 20%)` piloté par la position de l'onglet, `transition: clip-path 250ms var(--ease-in-out)`.

## Pièges à éviter (« Never ship »)
`transition: all` · entrée `scale(0)` · `ease-in` sur UI · `ease-out` natif sur une animation délibérée · animation sur raccourci clavier · UI > 300 ms sans raison · `transform-origin: center` sur un popover ancré · keyframes sur toasts/toggles · animer `width/height/margin/padding/top/left` · `x/y/scale` Motion < 14.2 sous charge · `:hover` non gaté · pas de reduced motion · tout qui entre en même temps.
- Accordéon : mesurer la hauteur en JS (ou primitive headless), ne pas animer vers `auto` ; garder court car ça coûte du layout chaque frame.
- `linear` est **correct** pour un hold-to-confirm : c'est une jauge de progression.

**Sortie attendue** : le code, puis 3 lignes max (palier de fréquence + but ; ingrédients ; ce qu'il faut vérifier « au ressenti » : ralenti ×2–5, image par image, vrai appareil, œil frais le lendemain).

## Liens
[[Emil Kowalski - Index]] · [[CSS Animations et View Transitions]] · [[Motion (Framer Motion)]] · [[Easing]] · [[UI - Ajouter une animation d'interface pas à pas]] · [[Emil - Gestes, drag et sheets (gestures)]]

## 💎 À retenir
Ordre immuable : **animer ? → pourquoi ? → outil le moins cher → transform/opacity → courbe + durée → interruption/sortie → reduced motion**. Les recettes sont des points de départ meilleurs que n'importe quelle page blanche ; « ça ne devrait pas animer » est une réponse valide et souvent la bonne.
