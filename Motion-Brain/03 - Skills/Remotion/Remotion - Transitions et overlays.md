---
type: skill
source: remotion-dev/remotion (packages/skills + packages/docs)
url: https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-markup/transitions.md
licence: Remotion License (source-available)
tags: [motion, remotion, transitions, transitionseries, light-leak, motion-blur]
---
# Remotion - Transitions et overlays
> `@remotion/transitions` : enchaîner des scènes avec des transitions (fondu, slide, wipe… qui **raccourcissent** la timeline) ou des overlays sur le cut (light leak… qui **ne la raccourcissent pas**). Sources : `transitions.md`, `light-leaks.md`, `motion-blur.md`, docs `transitions/*`.

## Quand l'utiliser
- Vidéo multi-scènes où les plans doivent rester collés (`TransitionSeries`).
- Habiller un cut sans changer la durée : `TransitionSeries.Overlay`.

## Règles clés
- Installer : `npx remotion add @remotion/transitions` (et `@remotion/effects` pour les light leaks).
- `<TransitionSeries.Transition presentation={…} timing={…} />` — les deux props sont obligatoires.
- **Durée totale** = somme des séquences − somme des transitions. Ex. 60 + 60 avec un fondu de 15 → **105 frames**. Trois scènes de 60 + transitions 15 et 20 → 145. Les overlays ne changent rien.
- `timing.getDurationInFrames({fps})` pour calculer ; `springTiming` sans `durationInFrames` dépend de la fps.
- **Règles de la doc** : une transition ne doit pas être plus longue que la séquence avant ou après ; pas deux transitions adjacentes ; pas deux overlays adjacents ; pas de transition collée à un overlay (même « slot ») ; au moins une séquence de chaque côté. Les scènes restent en position absolue (`layout="none"` interdit sur `TransitionSeries` en v5).
- Timings : `linearTiming({durationInFrames: 15–20})` (vitesse constante) ; `springTiming({config: {damping: 200}, durationInFrames: 25–30})` (organique).
- Overlay : `durationInFrames` (entier > 0), `offset` (décale par rapport au centre du cut ; ne doit pas sortir des séquences adjacentes).
- Mélanger : séparer overlay et transition par au moins une scène.
- Motion blur : `motionBlur={{shutterAngle: 180, samples: 16}}` sur `TransitionSeries.Transition` ; toutes les présentations intégrées le supportent ; incompatible avec `enterStyle/exitStyle/inner*/outer*` (erreur).

### Catalogue de présentations (import `@remotion/transitions/<slug>`)
| Présentation | Paramètres notables (défauts) |
|---|---|
| `fade()` | `shouldFadeOutExitingScene` |
| `slide({direction})` | `"from-left" \| "from-right" \| "from-top" \| "from-bottom"` |
| `wipe({direction})`, `flip({direction, perspective})`, `clockWipe({width,height})`, `iris({width,height})`, `none()` | |
| `cube({direction, perspective})` | 4.0.540 |
| `blurSlide` (blur 0.5), `bookFlip` ('from-right'), `crossZoom` (strength 0.4), `crosswarp`, `dissolve` (lineWidth 0.1, couleurs rouge/jaune), `dreamyZoom` (rotation 6, scale 1.2), `filmBurn` (seed 2.31), `linearBlur` (intensity 0.1), `ripple` (amplitude 100, speed 50), `swap` (reflection 0.4), `zoomBlur` (rotation π/6), `zoomInOut`, `pushCut` (flash configurable) | versions 4.0.456 → 4.0.523, basées HTML-in-canvas/WebGL |

## Patterns / Code
```tsx
import {linearTiming, springTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';

export const Video = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Opening" durationInFrames={60}><SceneA /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
    <TransitionSeries.Sequence name="Feature" durationInFrames={60}><SceneB /></TransitionSeries.Sequence>
    <TransitionSeries.Overlay durationInFrames={30}><LightLeakOverlay /></TransitionSeries.Overlay>
    <TransitionSeries.Sequence name="Outro" durationInFrames={60}><SceneC /></TransitionSeries.Sequence>
  </TransitionSeries>
); // durée = 180 - 15 = 165 frames
```
Light leak (Remotion ≥ 4.0.500, WebGL2) :
```tsx
import {lightLeak} from '@remotion/effects/light-leak';
import {interpolate, Solid, useCurrentFrame, useVideoConfig} from 'remotion';

const LightLeakOverlay = ({seed = 0, hueShift = 0}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  return (
    <Solid width={width} height={height} effects={[lightLeak({
      seed, hueShift, // 0 = jaune-orange, 120 = vert, 240 = bleu
      progress: interpolate(frame, [0, durationInFrames - 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    })]} />
  );
};
```
`progress` 0→0.5 = apparition, 0.5→1 = retrait (défaut 0.5 = pic).

Présentation custom : composant recevant `presentationDirection` (`'entering' | 'exiting'`) et `presentationProgress` (0→1), passé via `presentation={{component: SlideIn, props: {}}}`. Pour ajouter un son à une transition (doc `audio-transitions`) : wrapper la présentation et rendre `<Audio>` quand `presentationDirection === 'entering'`.

## Pièges à éviter
- Oublier de soustraire les transitions dans `durationInFrames` de la composition → fin vide/noire.
- Transition plus longue qu'une des scènes adjacentes → erreur.
- Effets WebGL (light leak, présentations shader) sans `Config.setChromiumOpenGlRenderer('angle')` / `--gl=angle` → rendu noir ou erreur (en v5 WebGL/WebGPU activés par défaut). Testé sur une machine **sans GPU** (`chrome-headless-shell`) : sans option, le light leak est simplement absent, sans erreur ; avec `--gl=angle`, `swangle` ou `swiftshader`, il se réduit à des images entièrement blanches. Toujours contrôler une image au milieu de l'overlay (`npx remotion still … --frame=N`) et rendre ces effets sur une machine avec GPU.
- Styles `enterStyle/exitStyle` + `motionBlur` → exception.

## Liens
[[Remotion]] · [[Remotion - Séquences, timing et Track]] · [[Remotion - Effets, color correction et motion blur]] · [[Timing et durées]] · [[Easing]] · [[After Effects]]

## 💎 À retenir
- Transition = chevauchement (durée totale diminue) ; Overlay = par-dessus le cut (durée inchangée).
- Durées typiques : 15–20 frames linéaire, 25–30 frames en spring `damping: 200` à 30 fps.
- Light leak en overlay de 20–30 frames + `hueShift` pour coller à la charte : l'habillage « premium » le moins cher.

> ⚠️ Testé le 2026-12-07 : Remotion 4.0.548 (`@remotion/transitions`, `@remotion/effects`), React 19.3.1, Node 22 — l'exemple `TransitionSeries` (fade 15 + overlay 30) se rend en **165 frames** comme calculé ; le découpage 5 scènes / 4 transitions de [[Remotion - Explainer 30s de A à Z]] donne 900 frames ; `fade()`, `slide()`, `linearTiming`, `springTiming` (23 frames par défaut avec `damping: 200`, 25 si `durationInFrames: 25`) et `motionBlur={{shutterAngle: 180, samples: 16}}` rendus et vérifiés à l'image. **Non validé** : le light leak compile et ne plante pas, mais son rendu est faux ici (pas de GPU : absent ou blanc selon `--gl`) ; non testés : présentations shader (`crossZoom`, `filmBurn`…), `wipe`/`flip`/`cube`, présentation custom.
