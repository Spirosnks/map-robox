---
type: skill
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/scroll-choreography.md
licence: MIT
tags: [hallmark, scroll, animation-timeline, view-timeline, scroll-driven, sticky, css]
---
# Hallmark - Scroll choreography

> L'exception à la règle « un reveal unique » : **un seul** pattern lié au scroll par page, sur de la **structure** (jamais du texte courant), entièrement en CSS scroll-driven (`animation-timeline: view()` / `scroll()`), en `linear`, avec une page complète et statique pour tous ceux qui n'en profitent pas. Quatre patterns avec leur code. Source : `references/scroll-choreography.md`.

## Quand l'utiliser
Quand le contenu a une **séquence** qui mérite d'être épinglée ou scrubée (un « comment ça marche » en étapes, un titre de transition, une page longue). Sinon, le reveal-once de [[Hallmark - Motion et microinteractions]] suffit.

## Règles clés
- **Un pattern par page** (sloplint F8 compte les familles et signale la seconde) ; il compte comme une des **trois primitives** de motion de la page.
- **Jamais sur le corps de texte** : cibles = une section épinglée, un élément display, une spine de 2 px, des figures.
- L'entrée du hero reste inchangée ; aucun élément ne porte les deux.
- **État final statique obligatoire** : le CSS de base montre la mise en page finie ; la chorégraphie vit **entièrement** dans `@supports (animation-timeline: view())` **et** `@media (prefers-reduced-motion: no-preference) and (min-width: 40rem)`.
- **Ordre** : le raccourci `animation` réinitialise `animation-timeline` et `animation-range` → les déclarer **après**.
- **`linear` est correct ici** : le scrub mappe la distance de scroll à la progression 1:1 ; une courbe détacherait la page du pouce.
- Fallback JS : **uniquement** le reveal-once par IntersectionObserver, jamais un scroll listener ni un polyfill de scrub.

## Patterns / Code
### 1. Pinned chapter
La piste haute possède une view-timeline nommée ; les étapes du panneau épinglé la consomment par tranches (un élément dans un panneau sticky ne bouge pas, il ne peut pas piloter son propre `view()`).
```css
.chapter { min-height: 280vh; }  /* longueur de piste = durée du pin */
.chapter__pin { position: sticky; top: calc(var(--banner-height, 0px) + var(--space-xl)); }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 40rem) {
    .chapter { view-timeline: --chapter block; }
    .chapter__steps li { animation: chapter-step linear both; animation-timeline: --chapter; }
    .chapter__steps li:nth-child(1) { animation-range: contain 5% contain 30%; }
    .chapter__steps li:nth-child(2) { animation-range: contain 30% contain 55%; }
    .chapter__steps li:nth-child(3) { animation-range: contain 55% contain 80%; }
    @keyframes chapter-step { from { opacity: 0.2; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  }
}
```
### 2. Titre scrubé (clip wipe)
Pour un titre « Statement » en milieu de page, **jamais le `h1` du hero** ; un élément par page.
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 40rem) {
    .statement__head { animation: head-wipe linear both; animation-timeline: view();
      animation-range: entry 20% cover 45%; }
    @keyframes head-wipe {
      from { clip-path: inset(0 100% 0 0); transform: translateX(-0.25em); }
      to   { clip-path: inset(0 0 0 0); transform: none; }
    }
  }
}
```
### 3. Spine de progression (`scroll(root)`)
Un filet de 2 px plutôt qu'une barre de chrome ; caché sous 40rem.
```css
.spine { position: fixed; inset-block: 0; left: max(1rem, 2vw); width: 2px; background: var(--color-rule); }
.spine::after { content: ""; position: absolute; inset: 0; background: var(--color-accent);
  transform-origin: top; transform: scaleY(0); }
@media (max-width: 40rem) { .spine { display: none; } }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 40rem) {
    .spine::after { animation: spine-grow linear both; animation-timeline: scroll(root); }
    @keyframes spine-grow { to { transform: scaleY(1); } }
  }
}
```
### 4. Sticky diptych
Grille `5fr / 7fr`, un panneau `position: sticky` (sous une nav sticky de 56 px), figures en 16:10 d'au moins 440 px ; sous 60rem une colonne et `position: static`. Seules les figures qui défilent s'animent sur leur propre `view()` :
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 40rem) {
    .pane-scroll figure { animation: fig-in linear both; animation-timeline: view();
      animation-range: entry 0% entry 60%; }
    @keyframes fig-in { from { opacity: 0.3; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  }
}
```
### Fallback JS partagé
```html
<script>
  if (!CSS.supports('animation-timeline: view()')) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -20%' });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  }
</script>
```
À coupler avec une transition `--dur-long` `--ease-out` vers l'état final, `[data-reveal]` caché **seulement** sous `.js` (gate 62).

## Pièges à éviter
- Oublier que `animation:` écrase `animation-timeline` déclaré avant lui.
- Mettre un easing sur un scrub (la page « flotte » derrière le pouce).
- Animer un élément **à l'intérieur** du panneau sticky avec son propre `view()` : il ne bouge pas, rien ne se passe ; utiliser une timeline nommée sur la piste.
- Les macrostructures Feature Stack et Narrative Workflow sont celles qui appellent ces patterns (voir [[Hallmark - Macrostructures (21) et genres]]).
- (complément) Support navigateur : les scroll-driven animations sont natives dans Chromium (depuis 115) et Safari 26 ; Firefox les gardait encore derrière un flag à ma date de connaissance, d'où l'intérêt du `@supports` + fallback.

## Liens
[[Hallmark - Index]] · [[Hallmark - Motion et microinteractions]] · [[CSS Animations et View Transitions]] · [[GSAP]] · [[Hallmark - Landing page avec motion maîtrisé]]

## 💎 À retenir
Un seul pattern scroll par page (pinned chapter, wipe de titre, spine de progression ou sticky diptych), en `linear`, dans `@supports` + `prefers-reduced-motion: no-preference` + `min-width: 40rem`, sur de la structure et jamais sur la prose ; le CSS de base est déjà la page finie.
