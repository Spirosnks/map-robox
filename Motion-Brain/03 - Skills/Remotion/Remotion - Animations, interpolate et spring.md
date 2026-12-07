---
type: skill
source: remotion-dev/remotion (packages/skills + packages/docs)
url: https://github.com/remotion-dev/remotion/tree/main/packages/skills/skills/remotion-markup
licence: Remotion License (source-available)
tags: [motion, remotion, animation, interpolate, spring, easing, keyframes]
---
# Remotion - Animations, interpolate et spring
> Comment animer dans Remotion : tout part de `useCurrentFrame()`, et la valeur animée se calcule avec `interpolate()` (keyframes + easing) ou `spring()` (physique). Fichiers source : `remotion-markup/SKILL.md`, `timing.md`, docs `interpolate.mdx`, `spring.mdx`, `easing.mdx`, `measure-spring.mdx` (Remotion 4.0.548).

## Quand l'utiliser
- Toute propriété qui bouge : opacité, `scale`, `translate`, `rotate`, couleur, volume, progression d'un effet.
- Dès qu'on serait tenté d'écrire une `transition` / `animation` CSS ou une classe Tailwind `animate-*` : **interdit**, ça ne se rend pas correctement (le rendu se fait image par image dans Chrome headless).

## Règles clés
- **Source unique du temps** : `const frame = useCurrentFrame()` ; `const {fps} = useVideoConfig()`. Toujours exprimer les durées en `n * fps` (jamais une constante `30` codée en dur) → reste juste si la fps change, et Studio peut éditer la valeur.
- Garder `useCurrentFrame()` dans le **plus petit composant** qui en a besoin (sinon toute la scène re-rend à chaque frame).
- `interpolate(input, inputRange, outputRange, options)` :
  - **Non clampé par défaut** (`extrapolateLeft/Right: 'extend'`) → à frame 40, `interpolate(frame,[0,20],[0,1])` vaut 2. Toujours mettre `extrapolateLeft: 'clamp', extrapolateRight: 'clamp'` pour une entrée/sortie.
  - Autres modes : `'wrap'` (boucle ; depuis 4.0.539 boucle sur *toutes* les keyframes), `'identity'` (renvoie l'input).
  - `easing` : une fonction (s'applique à **chaque segment** entre deux keyframes) ou un **tableau de n-1 easings** (un par segment, depuis 4.0.462).
  - `output: 'perceptual-scale'` (4.0.490) : pour `scale`, l'aire visible varie en `scale²` ; cette option rend la croissance *perçue* linéaire (à mi-parcours de [0,1] → `√0.5 ≈ 0.707`). **À mettre sur toutes les animations de scale.**
  - `posterize: n` (4.0.470) : n'échantillonne qu'une frame sur n → effet « stop-motion » / animation à 12 i/s.
  - Sorties non numériques : chaînes CSS (`'0px 0px'`→`'100px 50px'`, `'0deg'`→`'90deg'`, `transformOrigin`), tuples numériques, booléens et chaînes discrètes (avec `Easing.step1`). `outputType` pour forcer `'scale' | 'translate' | 'rotate' | 'transform-origin' | 'font-weight'`.
- **Easings recommandés par la skill** :
  - `Easing.bezier(0.16, 1, 0.3, 1)` — l'ease-out « expo » utilisé dans tous les exemples officiels (entrée nerveuse, atterrissage doux).
  - `Easing.spring({damping: 200})` — « push » sans rebond. Normalisé sur le segment ; mesuré comme s'il durait 30 frames ; options `damping`, `mass`, `stiffness`, `overshootClamping`, `durationRestThreshold`, `allowTail` (laisse la queue du ressort déborder sur le segment suivant).
  - Autres : `Easing.linear`, `ease` (= cubic-bezier .42,0,1,1), `quad`, `cubic`, `poly(n)`, `sin`, `circle`, `exp`, `elastic(bounciness)` (1 = un petit dépassement), `back(s)`, `bounce`, helpers `Easing.in/out/inOut(f)`, `step0/step1`.
- **`spring()` classique** (API physique, toujours valide) : `spring({frame, fps, config, from=0, to=1, durationInFrames?, delay?, reverse?})`.
  - Défauts : `mass 1`, `damping 10`, `stiffness 100`, `overshootClamping false` → **ça rebondit par défaut**. Pour un mouvement sans rebond : `damping: 200`.
  - Ordre d'application : stretch `durationInFrames` → `reverse` → `delay`.
  - `measureSpring({fps: 30, config: {damping: 200}})` → **23 frames** (seuil 0.005). Utile pour caler la suite.
- **Transforms** : préférer les propriétés CSS individuelles `scale`, `translate`, `rotate` à `transform: '...'` (seules éditables dans le Studio). `transform` seulement pour `skew()`, `perspective()` ou des chaînes dont l'ordre compte.

## Patterns / Code
```tsx
import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

export const Title = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <Interactive.Div
      name="Title"
      style={{
        fontSize: 96,
        // entrée : 0 → 1 en 0,5 s, ease-out expo, scale perçu linéaire
        scale: interpolate(frame, [0, 0.5 * fps], [0.6, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          output: 'perceptual-scale',
        }),
        // fade in / hold / fade out en une seule interpolation multi-keyframes
        opacity: interpolate(frame, [0, 0.3 * fps, durationInFrames - 0.3 * fps, durationInFrames], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        }),
        translate: interpolate(frame, [0, fps], ['0px 40px', '0px 0px'], {
          easing: Easing.spring({damping: 200}),
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        }),
      }}
    >
      Hello
    </Interactive.Div>
  );
};
```
Keyframes multiples avec un easing par segment (n keyframes → n-1 easings) :
```ts
const scale = interpolate(frame, [0, 1 * fps, 9 * fps, 10 * fps], [0, 1, 1, 0], {
  easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear, Easing.spring({damping: 200})],
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  output: 'perceptual-scale',
});
```
`spring()` comme « driver » réutilisé par `interpolate()` (pattern historique, très lisible) :
```ts
const s = spring({frame, fps, delay: 10, config: {damping: 200}}); // 0 → 1
const x = interpolate(s, [0, 1], [-200, 0]);
```

## Pièges à éviter
- Oublier le clamp → valeurs qui « continuent » après la fin (scale qui gonfle, opacité > 1).
- `spring()` sans `damping` élevé → rebond non voulu (damping par défaut = 10).
- Calculer la valeur dans une variable puis la passer au style : ça marche au rendu, mais le Studio ne peut plus éditer les keyframes. La skill exige l'`interpolate()` **inline** dans `style` avec des valeurs littérales (seuls `fps`, `durationInFrames`, `width`, `height` de `useVideoConfig()` sont tolérés dans l'input range, sous forme `2 * fps`, `durationInFrames - 1`).
- `Math.random()` : non déterministe entre frames/threads → utiliser `random(seed)` de `remotion` (complément).
- Animer `scale` linéairement de 0 à 1 : semble lent au début puis brutal → `output: 'perceptual-scale'`.

## Divergences entre sources
- **Ancien vs nouveau style** : beaucoup de tutos/skills tierces utilisent `spring()` + `transform: scale(${s})`. Les skills officielles 4.0.548 poussent `interpolate()` + `Easing.spring()` inline + propriétés `scale/translate/rotate`, pour l'édition visuelle dans le Studio. Les deux rendent pareil ; le nouveau style est préférable dans un projet piloté par Studio.
- `Easing.spring()` (normalisé, pas de `frame/fps`) ≠ `spring()` (physique, dépend de `fps`). Ne pas les confondre.

## Liens
[[Remotion]] · [[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Markup, compositions et interactivité Studio]] · [[Remotion - Transitions et overlays]] · [[Motion (Framer Motion)]] · [[GSAP]]

## 💎 À retenir
- Recette par défaut : `interpolate(frame, [0, 0.5*fps], [a, b], {easing: Easing.bezier(0.16,1,0.3,1), extrapolateLeft:'clamp', extrapolateRight:'clamp'})`.
- Scale → toujours `output: 'perceptual-scale'`. Pas de rebond → `damping: 200` (≈ 23 frames pour se poser à 30 fps).
- Jamais de CSS transition/animation, jamais de valeurs en dur en frames quand on pense en secondes : `n * fps`.

> ✅ Testé le 2026-12-07 : Remotion 4.0.548, React 19.3.1, Node 22 — valeurs vérifiées en Node : `interpolate(40,[0,20],[0,1])` = 2 (non clampé), `'wrap'`, `'identity'`, `output: 'perceptual-scale'` (0,5 → 0,7071), `posterize: 2`, sorties chaîne (`'0px 20px'`, `'45deg'`), tableau d'easings (n−1, sinon erreur explicite), `Easing.spring`, `spring()` par défaut qui dépasse (max 1,163) et `damping: 200` sans dépassement, `delay`, `measureSpring` = 23 frames (28 avec la config par défaut). Les trois extraits compilent (`tsc`) et se rendent en MP4. Aucune correction nécessaire. Non testé : édition des keyframes dans le Studio.
