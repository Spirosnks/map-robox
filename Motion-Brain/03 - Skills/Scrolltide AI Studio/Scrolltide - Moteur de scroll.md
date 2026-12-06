---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/patterns/engine.md
licence: MIT
tags: [web, scroll, raf, lenis, sticky, scrollytelling, performance, react]
---
# Scrolltide - Moteur de scroll

> Le socle de tous les patterns Scrolltide (SELENE, NAÏADE) : **une seule boucle `requestAnimationFrame`** pour la page ; [[Lenis]] avance d'abord, puis chaque section épinglée lit sa propre progression (0→1) et écrit ses styles directement. Rien ne passe par l'état du framework pendant le scroll → aucun re-render.

## Quand l'utiliser
Tout ce que le scroll pilote : films, calques, tracés, reels, compteurs, titres qui se résolvent.

## Règles clés
- `pinProgress(el)` = `clamp(-rect.top / (rect.height − vh))` : 0 quand le haut de la section touche le haut du viewport, 1 quand l'enfant sticky va se décrocher.
- `drive(section, render)` : n'appelle `render(p)` **que si la section est à l'écran** et **que si p a bougé de plus de 0.00005**. C'est ce garde qui rend une page longue bon marché.
- **Beats = fenêtres de progression**, déclarées en tête de fichier avec un commentaire par beat ; easing **dans** la fenêtre : `easeOutCubic` (arrive et se pose) ou `smoothstep` (adoucit les deux bouts).
- **Changements discrets** (nouvelle étape, nouveau label) : écrire le DOM **seulement quand l'index change**.
- Stage : section haute (`440svh`) + enfant `position: sticky; top: 0; height: 100svh; overflow: hidden`.
- Reduced motion : pas de Lenis, mais **le mapping reste** (c'est l'utilisateur qui pilote) ; les dérives ambiantes s'arrêtent.

## Patterns / Code
```js
export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const range = (v, a, b) => clamp((v - a) / (b - a));   // l'unité de tout beat
export const smoothstep = t => t * t * (3 - 2 * t);
export const easeOutCubic = t => 1 - (1 - t) ** 3;
export function pinProgress(el) {
  const rect = el.getBoundingClientRect(), vh = window.innerHeight;
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh };
}
export function drive(section, render) {
  let last = -1;
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < 0 || rect.top > vh) return;      // hors écran
    if (Math.abs(p - last) < 0.00005) return;           // rien n'a bougé
    last = p; render(p, rect, vh);
  });
}
```
```js
// 0.00–0.18 la poussière quitte l'objectif · 0.04–0.50 le sujet monte · 0.10–0.50 le titre se résout · 0.70–1.00 sortie, l'apron remplit l'écran
const BEATS = { dust: [0, 0.18], rise: [0.04, 0.5], title: [0.1, 0.5], exit: [0.7, 1] };
drive(stage, p => {
  const tIn = easeOutCubic(range(p, 0.08, 0.24)), tOut = range(p, 0.42, 0.52);
  title.style.opacity = String(tIn * (1 - tOut));
  title.style.transform = `translate3d(0, ${-p * 6}vh, 0)`;
});
```
**React / Next.js** : `startScroll()` une fois dans un `useEffect` racine (retourne le stop) ; chaque section `drive(ref.current, …)` dans son `useEffect` ; styles écrits sur `ref.current.style` ; `useState` seulement pour les étapes discrètes ; App Router → moteur et sections en `'use client'`, boucle démarrée dans un client component monté dans le layout racine.

## Pièges à éviter
- **Sticky meurt sous `overflow: hidden|auto|scroll`** d'un ancêtre (il devient le conteneur de scroll) → `overflow-x: clip` sur `html, body`.
- Un **`transform` sur un ancêtre** change ce à quoi `sticky` et `fixed` s'accrochent.
- `vh` au lieu de `svh` : la barre du navigateur mobile change la longueur du stage en plein scroll.
- **Lire la mise en page pendant qu'on écrit** (layout thrashing) : lire tous les rects d'abord, écrire ensuite.
- Transition CSS sur une propriété écrite par la boucle : les deux se battent, le mouvement traîne.
- (complément) Même principe que [[Moteur HTML seek(t) (Playwright + FFmpeg)]] : ici la « timeline » est la progression de scroll au lieu du temps ; un `render(p)` pur se teste en forçant `p`.

## Liens
[[Lenis]] · [[Scrolltide - Scroll film (séquence d'images)]] · [[Scrolltide - Scène en calques (parallaxe)]] · [[Scrolltide - Tracé dessiné et reel latéral]] · [[GSAP]] (ScrollTrigger, approche concurrente) · [[Motion (Framer Motion)]] · [[Easing]]

## 💎 À retenir
**Une boucle, Lenis en tête, `drive()` gardé (à l'écran + delta > 0.00005), styles écrits en direct, beats = fenêtres `range(p, a, b)` easées.** C'est un ScrollTrigger maison de 40 lignes, sans dépendance et sans re-render React.
