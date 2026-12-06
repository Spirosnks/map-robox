---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-utils
licence: MIT
tags: [motion, gsap, utils, interpolation, generatif]
---
# GSAP — Utils (`gsap.utils`)
> Boîte à outils mathématique de GSAP (aucun register) : mapper, borner, interpoler, randomiser, snapper, distribuer des valeurs sur une grille. Indispensable pour l'interactif (souris, scroll) et le génératif.

## Quand l'utiliser
- Convertir une progression (0–1) ou une position souris en valeur d'anim ; placer/randomiser des éléments ; staggers en grille ; boucles infinies.

## Règles clés
**Forme fonction** : la plupart des utils acceptent la valeur en **dernier** argument ; si on l'omet, on obtient une fonction réutilisable. **Exception : `random()`** → passer `true` en dernier argument.
| Util | Exemple | Résultat |
|---|---|---|
| `clamp(min, max, v)` | `clamp(0, 100, 150)` | 100 |
| `mapRange(inMin, inMax, outMin, outMax, v)` | `mapRange(0, 1, 0, 360, 0.5)` | 180 |
| `normalize(min, max, v)` | `normalize(100, 300, 200)` | 0.5 |
| `interpolate(a, b, p)` | nombres, **couleurs**, objets | `{x:50,y:25}` |
| `random(min, max, snap?, fn?)` / `random(array)` | `random(0, 500, 5)` | multiple de 5 |
| `snap(inc \| array, v)` | `snap(10, 23)` | 20 |
| `wrap(min, max, v)` | `wrap(0, 360, 370)` | 10 |
| `wrapYoyo(min, max, v)` | `wrapYoyo(0, 100, 150)` | 50 |
| `distribute({ base, amount \| each, from, grid, axis, ease })` | voir ci-dessous | fonction `(i, el, arr)` |
| `toArray(sel, scope?)`, `selector(scope)` | scoping composant | tableau / fonction |
| `pipe(f1, f2, …)` | composition | f3(f2(f1(v))) |
| `getUnit`, `unitize`, `splitColor(c, hsl?)`, `shuffle` | parsing | |
- Chaînes dans les vars : `x: "random(-100, 100, 5)"`, `backgroundColor: "random([red, blue])"` (évalué par cible).
- `snap` comme var de tween : `{ x: 200, snap: { x: 20 } }`.

## Patterns / Code
```js
// Suiveur de souris mappé + borné (combiner avec quickTo, cf. Performance)
const toRot = gsap.utils.pipe(
  gsap.utils.mapRange(0, innerWidth, -15, 15),
  gsap.utils.clamp(-15, 15)
);
addEventListener("pointermove", e => gsap.to(".card", { rotationY: toRot(e.clientX) }));

// Échelle distribuée depuis le centre d'une grille
gsap.to(".cell", { scale: gsap.utils.distribute({ base: 0.5, amount: 2.5, from: "center", grid: "auto", ease: "power1.inOut" }) });
```

## Pièges à éviter
- `mapRange` / `normalize` ne gèrent **pas les unités** → `getUnit` / `unitize`.
- `random()` sans `true` renvoie une valeur, pas une fonction.
- Recréer les fonctions utilitaires à chaque `pointermove` : les créer une fois (forme fonction).

## Liens
[[GSAP]] · [[GSAP - Core (tweens, eases, stagger)]] · [[GSAP - Performance]] · [[Motion (Framer Motion)]] (équivalent : `useTransform(value, inputRange, outputRange)`)

## 💎 À retenir
`mapRange` + `clamp` + `pipe` en **forme fonction** = tout l'interactif ; `distribute({ grid: "auto", from: "center" })` = les staggers en vague/radial des sites primés.
