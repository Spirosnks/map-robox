---
type: workflow
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/css-spring
licence: n/a
tags: [workflow, web, css, spring, easing, linear]
---
# Web — Ressort CSS avec `linear()`
> Obtenir un feel de ressort ou de rebond en CSS pur (sans JS au runtime) en échantillonnant une courbe physique dans `linear()`.

## Quand l'utiliser
- Site statique, design system CSS, hover/ouverture de carte qui doit « respirer ». Pas pour des interactions souvent interrompues (préférer un vrai spring Motion).

## Règles clés
1. Choisir la sensation : vif **0.2 s**, normal **0.3–0.4 s**, lourd **~1 s** ; `bounce` 0 (sérieux) → 0.2 (défaut) → 0.4 (ludique).
2. Générer : `generate-css-easing({ kind: "spring", duration: 0.35, bounce: 0.4 })` (MCP Motion) — ou `{ kind: "bounce", duration: 1 }` pour une chute (paramètre `bounce` alors ignoré).
3. Coller le résultat (`<durée> <linear(...)>`) **uniquement sur `transform`** ; l'opacité garde la durée **demandée** (la durée renvoyée inclut le settle).
4. Ajouter le fallback reduced-motion.

## Patterns / Code
```css
.card {
  transition:
    opacity 0.2s linear,
    transform 0.35s linear(0, 0.28, 0.78, 1.04, /* … valeurs générées … */ 1);
}
.card:hover { transform: translateY(-4px) scale(1.02); }
@media (prefers-reduced-motion: reduce) { .card { transition: opacity 0.2s linear; } .card:hover { transform: none; } }
```
(complément) Sans accès au MCP, l'utilitaire `spring()` de la librairie Motion ou un générateur en ligne de `linear()` produisent la même chose ; garder 20–40 points suffit visuellement.

## Pièges à éviter
- Mettre le spring sur l'opacité (overshoot d'opacité invisible et durée trop longue).
- Croire qu'un `linear()` reprend la vélocité en cas d'interruption : non, il repart de zéro.

## Liens
[[Motion - css-spring]] · [[Motion - transition-preview]] · [[Easing]] · [[GSAP vs Motion vs CSS]]

## 💎 À retenir
Spring CSS = `linear()` sur le **transform seulement**, durée perçue 0.3–0.4 s, `bounce 0.2` ; sœurs calées sur la durée demandée.
