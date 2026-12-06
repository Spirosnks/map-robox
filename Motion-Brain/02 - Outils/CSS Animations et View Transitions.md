---
type: outil
source: emilkowalski/skills ; Nutlope/hallmark ; benjitaylor/skills
url: https://developer.mozilla.org/docs/Web/CSS/CSS_animations
licence: MIT (sources) ; documentation MDN CC-BY-SA
tags: [css, transition, keyframes, starting-style, waapi, clip-path, scroll-driven, animation-timeline, view-transitions, reduced-motion]
---
# CSS Animations et View Transitions

> Le motion **natif du navigateur**, sans bibliothèque : transitions, `@keyframes`, `@starting-style`, WAAPI (`element.animate()`), reveals en `clip-path`, animations liées au scroll (`animation-timeline`) et View Transitions. C'est l'outil le moins cher et souvent le plus fluide (compositeur) ; les sources Emil Kowalski et Hallmark en font le choix **par défaut** avant toute lib.

## Quand l'utiliser
Échelle de décision d'Emil (« la moins chère qui marche ») :
| Besoin | Outil |
|---|---|
| Survol, press, couleur, toggle piloté par une classe/un attribut | **transition CSS** |
| Entrée au montage, sans état JS | **`@starting-style`** |
| Mouvement prédéterminé qui doit rester fluide pendant le chargement | **animation CSS** (`@keyframes`) |
| Contrôle programmatique, perf CSS, sans dépendance | **WAAPI** |
| Springs, layout, sorties, valeurs pilotées par un geste | [[Motion (Framer Motion)]] |
Timeline complexe, SVG morph, SplitText : [[GSAP]]. Comparatif : [[GSAP vs Motion vs CSS]].

## Règles clés
- **Transitions vs keyframes** : une transition **se re-cible** depuis l'état courant si on l'interrompt ; une keyframe **redémarre de zéro**. Tout ce qui est déclenché vite ou réversible (toasts empilés, toggles, accordéons) → transitions ou springs (Emil).
- **Propriétés** : `transform` et `opacity` (compositeur) ; exceptions documentées : `clip-path`, hauteur mesurée ; Hallmark accepte aussi blur, mask, ombre s'ils restent fluides. **Jamais `transition: all`** ; jamais `width`/`height`/`top`/`left` (Hallmark Floor 10a) ; `margin`/`padding` = Reflex 10b.
- **Sous charge, CSS et WAAPI battent les animations rAF** (Emil) : CSS pour le prédéterminé, JS pour le dynamique et l'interruptible.
- **`linear`** seulement pour une progression (hold-to-confirm, spine de lecture) et un scrub de scroll ; sinon ease-out (Emil `0.23, 1, 0.32, 1` ; Hallmark `0.16, 1, 0.3, 1`).
- **`fill-mode: both`** sur les keyframes à délai pour éviter le flash d'état initial (complément ; Hallmark l'utilise dans tous ses patterns `linear both`).
- **Reduced motion** : obligatoire (Hallmark Floor 27) ; « moins, pas zéro » (Emil) : garder opacité/couleur, retirer le déplacement ; Hallmark : crossfade de 150 ms.
- **Contenu visible sans JS** (Hallmark 62) : un reveal caché par défaut se scope sous `.js`, ou utilise une animation CSS autonome / `@starting-style`.
- Blur en transition < **20 px** (coût, surtout Safari) ; `will-change` en dernier recours, jamais sur toute une classe.
- Variables CSS héritées pour piloter les `transform` des enfants : recalcul de style de tous les enfants → écrire `transform` directement sur l'élément.

## Patterns / Code
### `@starting-style` (entrée sans JS) (syntaxe : complément)
```css
.toast {
  transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out);
  @starting-style { opacity: 0; transform: translateY(8px); }
}
```
### Reveals et hold-to-confirm en `clip-path` (Emil)
```css
.reveal { clip-path: inset(0 0 100% 0); transition: clip-path 600ms var(--ease-in-out); }
.reveal[data-visible] { clip-path: inset(0 0 0 0); }   /* marketing seulement, une fois */

.overlay { clip-path: inset(0 100% 0 0); transition: clip-path 200ms var(--ease-out); }   /* relâché : vif */
.button:active .overlay { clip-path: inset(0 0 0 0); transition: clip-path 2s linear; }   /* appui : lent, linéaire */
```
Indicateur d'onglet sans désynchronisation de couleurs : dupliquer la liste stylée « active » et animer son `clip-path: inset(0 60% 0 20%)` (250 ms, ease-in-out).
### WAAPI
```js
element.animate(
  [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
  { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
);
```
### Animations liées au scroll (Hallmark)
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 40rem) {
    .statement__head { animation: head-wipe linear both;
      animation-timeline: view(); animation-range: entry 20% cover 45%; }  /* APRÈS le raccourci */
    @keyframes head-wipe { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
  }
}
```
`view()` = progression de l'élément dans le viewport ; `scroll(root)` = progression du scroll de la page ; `view-timeline: --nom block` sur une piste pour piloter des enfants épinglés. Les 4 patterns complets : [[Hallmark - Scroll choreography]].
### Masquer un crossfade qui « double » (Emil)
```css
.content { transition: filter 200ms ease, opacity 200ms ease; }
.content.transitioning { filter: blur(2px); opacity: 0.7; }
```
### View Transitions (complément : les sources ne font que les nommer)
Emil définit la *view transition* comme « le navigateur morphe entre deux états ou pages en reliant les éléments partagés » ; Sonner signale que ses styles peuvent se perdre avec les view transitions d'Astro. Usage de base :
```js
document.startViewTransition(() => updateDOM());   // même document
```
```css
.card-title { view-transition-name: card-title; }          /* élément partagé, nom unique */
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 250ms; }
@view-transition { navigation: auto; }                       /* entre pages même origine */
@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none; } }
```
(complément) Disponibles dans Chromium et Safari récents ; Firefox a ajouté le same-document plus tard. Vérifier le support avant de s'en servir pour autre chose qu'une amélioration progressive.

## Pièges à éviter
- Keyframes sur un élément interruptible (toast empilé) : saut au redémarrage.
- Déclarer `animation-timeline` **avant** le raccourci `animation` (il est réinitialisé).
- Mettre une courbe sur un scrub : la page « flotte » derrière le pouce.
- `transition: all` sur un survol qui change `transform` : compte aussi comme absence de fallback reduced motion (Hallmark 27).
- View Transitions : la doc de motiondivision/ai-kit note qu'elles gèrent mal l'interruption ; pour une liste qui se réordonne, préférer Motion `layout`.

## Liens
[[Motion (Framer Motion)]] · [[GSAP]] · [[GSAP vs Motion vs CSS]] · [[Web - Ressort CSS avec linear()]] · [[Hallmark - Scroll choreography]] · [[Hallmark - Motion et microinteractions]] · [[Emil - Construire une animation (animate)]] · [[Emil - Performance des animations]] · [[Easing]]

## 💎 À retenir
Commencer par le natif : transition (interruptible) pour les états, `@starting-style` pour les entrées, keyframes pour le prédéterminé, WAAPI pour le contrôle sans lib, `animation-timeline` pour le scroll (en `linear`, sous `@supports`). Toujours `transform`/`opacity`, jamais `transition: all`, reduced motion obligatoire.
