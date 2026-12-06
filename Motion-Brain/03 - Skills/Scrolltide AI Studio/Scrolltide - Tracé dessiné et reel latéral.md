---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/tree/main/skills/scrolltide-ai-studio/patterns
licence: MIT
tags: [web, scroll, svg, line-drawing, stroke-dashoffset, carousel, horizontal-scroll]
---
# Scrolltide - Tracé dessiné et reel latéral

> Deux patterns « séquence » de SELENE : **un tracé SVG qui s'encre au scroll** avec un marqueur qui le parcourt et un compteur qui monte (trajectoire Terre→Lune, 380svh, 384 400 km), et **un reel horizontal** piloté par le scroll vertical avec une ligne de focus (journal de mission, 4 stills, 340svh).

## Quand l'utiliser
- Tracé : itinéraire, timeline, process ordonné, signature, plan — tout ce qui a un chemin et un ordre.
- Reel : 3–6 images ou cartes à traverser en séquence.

## Règles clés
**Tracé dessiné** (`drawn.md`)
- Chaque segment = son propre `<path>` avec **`pathLength="1"`** → tous se dessinent en unités 0–1 quelle que soit leur longueur réelle (`stroke-dasharray="1 1"`, `stroke-dashoffset` de 1 → 0).
- Un **fantôme pointillé** de tout le parcours dessous (opacité ~0.08, `stroke-dasharray="3 6"`).
- Fenêtre utile `WINDOW = [0.06, 0.92]` (un peu de scroll pour arriver et partir) ; `u = range(p, …WINDOW) × nbSegments` ; chaque segment se dessine dans sa tranche avec `easeOutCubic(clamp(u − i))`.
- Le marqueur suit le segment actif via `getPointAtLength(getTotalLength() × k)` (la vraie longueur, pas `pathLength`).
- Le **compteur suit le segment auquel il appartient** (`clamp(u − 1)` = la croisière) → nombre et trait toujours d'accord ; `tabular-nums`.
- Accessibilité : compteur `aria-live="off"` (change chaque frame), légende d'étape `aria-live="polite"` (change rarement).
- Indicateur d'étapes : rangée de barres courtes remplies jusqu'au segment actif, couleur accent.

**Reel latéral** (`reel.md`)
- Translation de la piste : `travel = offsetLeft + scrollWidth − 0.94·vw`, `k = range(p, 0.04, 0.96)`.
- **Ligne de focus à 0.62 de la largeur** (à droite du centre) ; distance normalisée `off` ; `a = clamp(|off|·1.6)` → opacité `1 − 0.55a`, échelle `1 − 0.07a`.
- Chaque image dérive dans son cadre : `translate3d(off·−60px, 0, 0) scale(1.15)` (le 1.15 donne la marge).
- **Vitesse = longueur de section** : ~**80–90svh par carte** = rythme posé (4 cartes / 340svh).
- Cartes : `clamp(16rem, 24vw, 23rem)` de large, ratio **3/4**, rayon **6px** ; mobile : colonne, cartes **70vw**.
- Compteur `01 / 04` + barre de progression `scaleX(k)` en accent.

## Patterns / Code
```js
drive(stage, p => {
  const u = range(p, 0.06, 0.92) * legs.length;
  const active = clamp(Math.floor(u), 0, legs.length - 1);
  legs.forEach((path, i) => {
    const k = easeOutCubic(clamp(u - i));
    path.style.strokeDashoffset = String(1 - k);
    if (i === active) {
      const pt = path.getPointAtLength(path.getTotalLength() * k);
      rider.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
    }
  });
  km.textContent = Math.round(easeOutCubic(clamp(u - 1)) * 384400).toLocaleString('en-US');
  if (active !== current) { current = active; stepTitle.textContent = STEPS[active].title; }
});
```
```js
// reel : lire tous les rects, PUIS écrire
const rects = cards.map(c => c.getBoundingClientRect());
rects.forEach((r, i) => {
  const off = (r.left + r.width / 2 - innerWidth * 0.62) / innerWidth;
  const a = clamp(Math.abs(off) * 1.6);
  cards[i].style.opacity = String(1 - a * 0.55);
  cards[i].style.transform = `scale(${1 - a * 0.07})`;
  imgs[i].style.transform = `translate3d(${off * -60}px, 0, 0) scale(1.15)`;
});
```

## Pièges à éviter
- `offsetLeft` (position de layout non transformée) reste stable pendant que la piste bouge ; ne pas utiliser le rect transformé pour calculer `travel`.
- Mélanger lectures et écritures de layout dans la boucle → thrashing.
- **Petite contradiction** : les design notes de SELENE disent que le reel « dim **and blur** » les cadres éloignés, le pattern `reel.md` ne fait qu'atténuer et réduire (pas de flou) — le flou coûte cher, le pattern est plus sûr.
- Reduced motion : le glissement reste (c'est la scrollbar), la dérive intérieure peut partir.
- Images du reel = contenu → vrai `alt` ; liste ordonnée `<ol>` navigable au clavier.

## Liens
[[Scrolltide - Moteur de scroll]] · [[GSAP]] (DrawSVG / ScrollTrigger horizontal, alternative) · [[Typographie animée]] · [[Easing]] · [[Scrolltide - Scène en calques (parallaxe)]]

## 💎 À retenir
Tracé : **`pathLength="1"` + dashoffset 1→0 par tranche de progression + `getPointAtLength` pour le marqueur + compteur lié au même segment**. Reel : **ligne de focus à 62 %, atténuation 0.55 / réduction 0.07, dérive d'image ±60 px dans un cadre à 1.15, 80–90svh par carte**.
