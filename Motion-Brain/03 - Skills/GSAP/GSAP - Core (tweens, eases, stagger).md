---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-core
licence: MIT
tags: [motion, gsap, web, easing, stagger, accessibilite]
---
# GSAP — Core (tweens, eases, stagger)
> Le moteur de base : créer des tweens, choisir un ease, décaler (stagger) et rendre l'animation responsive / accessible avec `gsap.matchMedia()`.

## Quand l'utiliser
- Toute animation simple ou brique d'une timeline : entrée d'éléments, hover scripté, SVG.
- Dès qu'il faut un **contrôle runtime** (pause, reverse, seek), des valeurs calculées en JS, des eases complexes — là où CSS ne suffit plus.

## Règles clés
**Méthodes**
- `gsap.to(t, vars)` état courant → vars ; `gsap.from(t, vars)` vars → état courant (entrées) ; `gsap.fromTo(t, from, to)` explicite ; `gsap.set(t, vars)` = durée 0.
- Propriétés en **camelCase** (`backgroundColor`, `rotationX`).

**Vars courantes**
| var | défaut / valeurs |
|---|---|
| `duration` | **0.5 s** |
| `ease` | **`"power1.out"`** ; `"none"` = linéaire |
| `stagger` | `0.1` ou `{ each: 0.1, from: "random" }` / `{ amount: 0.3, from: "center" }` ; `from: "start" \| "center" \| "end" \| "edges" \| "random" \| index` |
| `repeat` / `yoyo` | `-1` = infini ; yoyo alterne le sens |
| `overwrite` | `false` (défaut) · `true` (tue tout tween actif des mêmes cibles) · `"auto"` (ne tue que les **propriétés** qui se chevauchent, au 1er rendu) |
| `immediateRender` | `true` par défaut pour `from()`/`fromTo()` |
| `clearProps` | retire les styles inline à la fin ; effacer **une** prop de transform efface **tout** le transform |

**Eases** : familles `power1–4` (1 = doux, 4 = raide), `back`, `bounce`, `circ`, `elastic`, `expo`, `sine`, chacune en `.in` / `.out` / `.inOut` (le nom nu = `.out`). Paramétrables : `"back.out(1.7)"`, `"elastic.out(1, 0.3)"`. Courbe sur mesure → plugin `CustomEase` (bezier CSS `".17,.67,.83,.67"` ou path SVG normalisé).

**Transforms (alias à préférer au `transform` brut)** : `x/y/z` (px), `xPercent/yPercent` (marche sur SVG), `scale/scaleX/scaleY`, `rotation` (deg), `rotationX/Y`, `skewX/Y`, `transformOrigin`. Ordre appliqué : translation → scale → rotationX/Y → skew → rotation.
- `autoAlpha` > `opacity` : à 0 pose aussi `visibility: hidden` (plus de clics fantômes).
- Valeurs relatives `"+=20"`, `"-=30"`, `"*=2"`, `"/=2"`.
- Rotation directionnelle : `"-170_short"`, `"+=30_cw"`, `"_ccw"`.
- `svgOrigin: "250 100"` (SVG, repère global) — exclusif avec `transformOrigin`.
- Variables CSS animables : `"--hue": 180`.
- Valeurs fonction : `x: (i, target, targets) => i * 50` (évaluée une fois par cible).

**gsap.matchMedia() (3.11+)** : le code d'un `mm.add(query, fn)` est **auto-reverté** quand la query cesse de matcher. Syntaxe à conditions nommées → `context.conditions`. `mm.revert()` au démontage ; `gsap.matchMediaRefresh()` pour forcer une ré-évaluation.

## Patterns / Code
```js
gsap.defaults({ duration: 0.6, ease: "power2.out" });

gsap.from(".card", { y: 40, autoAlpha: 0, stagger: { each: 0.08, from: "start" } });

const mm = gsap.matchMedia();
mm.add({
  isDesktop: "(min-width: 800px)",
  reduceMotion: "(prefers-reduced-motion: reduce)"
}, (ctx) => {
  const { isDesktop, reduceMotion } = ctx.conditions;
  gsap.to(".box", { rotation: isDesktop ? 360 : 180, duration: reduceMotion ? 0 : 2 });
});
```
Contrôle : stocker le retour (`const tw = gsap.to(...)`) puis `pause() / play() / reverse() / progress(0.5) / time(0.2) / kill()`.

## Pièges à éviter
- **Plusieurs `from()`/`fromTo()` sur la même prop du même élément** : mettre `immediateRender: false` sur les suivants, sinon le 2ᵉ écrase l'état de départ et semble ne pas jouer.
- `from()` applique ses valeurs **immédiatement** (flash si le CSS de départ n'est pas cohérent).
- Ne pas mettre `svgOrigin` et `transformOrigin` ensemble.
- Ne pas inventer de noms d'ease (`"easeOutCubic"` n'existe pas en GSAP → `"power2.out"`). (complément) Correspondances usuelles : `power1`≈quad, `power2`≈cubic, `power3`≈quart, `power4`≈quint.
- Ne pas imbriquer `gsap.context()` dans `matchMedia` (il crée déjà un contexte).

## Liens
[[GSAP]] · [[GSAP - Timeline]] · [[GSAP - Utils]] · [[GSAP - Performance]] · [[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[GSAP Skills - Index]]

## 💎 À retenir
`duration 0.5` + `power1.out` par défaut ; pense **transforms + autoAlpha + stagger** et **matchMedia pour reduced-motion**. Le piège n°1 du core est `immediateRender` sur les `from()` empilés.
