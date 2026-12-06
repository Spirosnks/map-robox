---
type: workflow
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/improve-animations
licence: MIT
tags: [workflow, ui, audit, review, performance, accessibilite, reduced-motion, tokens]
---
# UI - Auditer et assainir le motion d'une app

> Recette d'audit en 4 passes pour une base de code existante : **inventaire par grep → classement par gravité → corrections (retirer d'abord, puis corriger) → tokens et vérification**. Synthèse de `improve-animations` / `review-animations` / `remove-animations` d'Emil Kowalski, complétée par le Floor et les gates motion de Hallmark (lintables).

## Quand l'utiliser
Une app « fait cheap », saccade, ou a accumulé des animations sans cohérence ; avant une release ; en revue de PR qui touche au motion.

## Règles clés
### Passe 1 : inventaire
Grep (liste d'Emil) : `transition`, `animation`, `@keyframes`, `motion.`, `animate={`, `useSpring`, `ease-in`, `transition: all`, `scale(0)`, `prefers-reduced-motion`, `transform-origin`. Ajouter (Hallmark) : `will-change`, `width`/`height`/`top`/`left` dans une transition, `margin`/`padding` animés, `:focus` avec transition, `opacity: 0` sans scoping `.js`.

### Passe 2 : gravité (Emil)
| Gravité | Exemples |
|---|---|
| **HIGH** (casse la sensation) | mauvais easing sur de l'UI (`ease-in`), animation sur une action clavier ou fréquente, frames perdues, `scale(0)` |
| **MEDIUM** (visiblement faux) | mauvaise origine, UI dynamique non interruptible, reduced motion absent |
| **LOW** (polish) | stagger, crossfades masqués au blur, consolidation des tokens |
Équivalents Hallmark **Floor** (bloquants) : `transition: all` / propriétés de layout (10a), focus en fondu (15), tooltip focus = survol (17), auto-rotation sans pause (18), pas de fallback reduced motion (27), contenu caché sans JS (62).

### Passe 3 : corriger
1. **Retirer** ce qui n'a pas de travail (fréquence élevée, décoratif, toast de célébration pour un effet visible).
2. **Remplacer** : `ease-in` → ease-out ; `scale(0)` → `scale(0.95)` + opacité ; keyframes sur toasts/toggles → transitions ; `width` d'un indicateur d'onglet → `transform: scaleX` ; `height` d'accordéon → `grid-template-rows: 0fr → 1fr` (Hallmark) ou hauteur mesurée (Emil).
3. **Durées** ramenées aux plages : press 100–160 ms, tooltip 125–200, dropdown 150–250, modale/drawer 200–500 ; rien d'UI > 300 ms hors modales, drawers, sheets, toasts.
4. **Perf** : `transform`/`opacity`, blur < 20 px, pas de variable CSS parent qui pilote les enfants, CSS/WAAPI plutôt que rAF pour le prédéterminé, `will-change` en dernier recours et jamais sur toute une classe.
5. **Accessibilité** : reduced motion = moins (garder fondus), survols gardés `(hover: hover) and (pointer: fine)`, focus instantané.

### Passe 4 : tokens et vérification
- Consolider en **3 courbes et 3–4 durées** (Emil : `--ease-out`, `--ease-in-out`, `--ease-drawer` ; Hallmark : `--dur-micro/short/long`).
- Vérifier la **cohérence de personnalité** : un dashboard reste net, un produit ludique peut rebondir (Emil) ; Hallmark : un caractère déclaré (still / severe / brisk / calm).
- Rejouer chaque interaction au ralenti, tester l'interruption, tester en reduced motion.

## Patterns / Code
Rapport d'audit type (format libre, inspiré d'`improve-animations`) :
```
HIGH   src/Toast.tsx:42   @keyframes slide-in sur un toast empilable → transition (interruptible)
HIGH   src/Menu.css:10    transition: all 300ms ease-in → opacity/transform 200ms var(--ease-out)
MEDIUM src/Popover.css:3  transform-origin: center → var(--transform-origin)
LOW    global             7 courbes différentes → 3 tokens
```
```css
/* avant */
.tab-indicator { transition: all .3s ease-in; width: var(--w); }
/* après */
.tab-indicator { transition: transform 220ms var(--ease-out); transform-origin: left;
  transform: translateX(var(--x)) scaleX(var(--sx)); }
@media (prefers-reduced-motion: reduce) { .tab-indicator { transition: none; } }
```
(Exemple écrit pour cette note, d'après les règles des deux sources.)

## Pièges à éviter
- Supprimer **tout** le motion en reduced motion (Emil : « fewer and gentler, not zero »).
- Signaler `transform-origin: center` sur une modale : c'est correct (Emil).
- Faire taire un linter en cachant l'élément visé : c'est un bug (Stageshow, même principe).
- Se fier à un outil « vert » : Hallmark « un pass fabriqué est lui-même du slop » ; regarder la lecture réelle.

## Liens
[[Emil - Revoir, auditer, ajouter, retirer du motion]] · [[Emil - Performance des animations]] · [[Hallmark - Motion et microinteractions]] · [[Hallmark - Index]] · [[UI - Ajouter une animation d'interface pas à pas]] · [[Général - Boucle de revue par planches contact]] · [[CSS Animations et View Transitions]]

## 💎 À retenir
Grep, classer (HIGH = easing, fréquence, frames, `scale(0)`), retirer avant de corriger, ramener à 3 courbes et 3–4 durées, `transform`/`opacity` seulement, reduced motion « moins mais pas zéro », puis vérifier au ralenti et en interrompant.
