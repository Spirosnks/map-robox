---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-markup)
url: https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-markup/effects.md
licence: Remotion License (source-available)
tags: [motion, remotion, effects, webgl, color-grading, lut, motion-blur, html-in-canvas]
---
# Remotion - Effets, color correction et motion blur
> Le système `effects={[…]}` (`@remotion/effects`, WebGL2/WebGPU) pour flou, glow, grain, distorsions, étalonnage (Levels, Curves, LUT .cube), plus `<HtmlInCanvas>` et le motion blur. Sources : `effects.md`, `color-correction.md`, `html-in-canvas.md`, `motion-blur.md`, `light-leaks.md`, `remotion-interactivity/inline-effects.md`.

## Quand l'utiliser
- Donner du « grain » cinéma, étalonner des rushs, glow sur un sujet détouré, flou de mouvement réaliste, post-process d'un groupe HTML.

## Règles clés
- `npx remotion add @remotion/effects` ; import par effet : `@remotion/effects/<slug>` (ex. `blur`, `color-correction`, `light-leak` ; `uvTranslate`/`xyTranslate` → `@remotion/effects/translate`).
- **Composants qui acceptent `effects`** : `remotion` → `<Img>`, `<CanvasImage>`, `<AnimatedImage>`, `<Solid>`, `<HtmlInCanvas>` ; `@remotion/media` → `<Video>` ; `@remotion/gif` → `<Gif>` ; `@remotion/rive` ; `@remotion/shapes` (Rect, Circle, Star…). **Pas** les `div`, `Interactive.*`, `AbsoluteFill`, `Sequence` → les envelopper dans `<HtmlInCanvas>`.
- Ordre : les effets s'exécutent **dans l'ordre du tableau**.
- Rendu : WebGL2 (la plupart) / WebGPU (`cylinder`, `sphere`, `pageTurn`) → `Config.setChromiumOpenGlRenderer('angle')` ou `--gl=angle`.
- `growBounds` sur `<HtmlInCanvas>` : marge transparente (px) pour que blur/ombre/distorsion ne soient pas coupés (ex. `wave()` d'amplitude 69 px → `growBounds={69}`).
- **Catalogue** (≈ 80 effets) — couleur : `brightness, colorCorrection, colorKey, contrast, curves, duotone, exposure, grayscale, hue, invert, levels, lut, saturation, shadowsHighlights, tint, vibrance, whiteBalance…` ; flou : `blur, lightTrail, linear/radialProgressiveBlur, regionBlur, zoomBlur` ; lumière : `dropShadow, longShadows, glow, lightLeak, shine, starburst, vignette` ; distorsion : `barrelDistortion, chromaticAberration, cornerPin, fisheye, mirror, noiseDisplacement, wave…` ; textures : `halftone, noise, paper, scanlines, dotGrid, tvSignalOff, whiteNoise…` ; bords : `outline, roughenEdges, tear` ; pixel/transition : `pixelate, pixelDissolve, venetianBlinds, evolve`.
- **Étalonnage** `colorCorrection({…})` (une seule passe WebGL, contrôles Studio) :

| Contrôle | Plage | Neutre |
|---|---|---|
| `exposure` | −5 à 5 stops | 0 |
| `temperature` / `tint` | −1 à 1 | 0 |
| `shadows`, `highlights`, `blacks`, `whites` | −1 à 1 | 0 |
| `contrast` (pivot 0.5) | ≥ 0 | 1 |
| `saturation` | ≥ 0 (0 = N&B) | 1 |
| `vibrance` | −1 à 1 | 0 |
  Ordre interne : exposition → balance des blancs → zones tonales → contraste → saturation → vibrance.
- `levels({blackPoint, whitePoint, gamma 0.01–10, outputBlack, outputWhite, channel})` ; `curves({points: 2–32 paires [in,out] croissantes, interpolation: 'smooth'|'linear', amount, channel})` (≥ 4.0.537). Points de Curves non keyframables dans le Studio.
- `lut({content})` : contenu **texte** d'un `.cube` 3D (`LUT_3D_SIZE` 2–256), pas de `src` ni d'intensité ; mettre l'étalonnage primaire **avant** la LUT. Glisser un `.cube` sur une vidéo dans le Studio l'applique.
- **Motion blur** :
  - Transitions : `motionBlur={{shutterAngle: 180, samples: 16}}` (performant, à préférer quand c'est une transition).
  - Contenu quelconque : `<HtmlInCanvasMotionBlur width height samples={8} shutterAngle={180}>` (`@remotion/motion-blur`), samples 1–64.
  - Exposition = `(shutterAngle/360)/fps` → 180° à 30 fps = 1/60 s. 0° = pas de flou, 360° = une frame entière.
- **Custom** : `createEffect({type: 'com.example.x', label, documentationLink, backend: '2d'|'webgl2'|'webgpu', calculateKey, setup, apply, cleanup, schema, validateParams})`. Préférer `backend: '2d'` sauf besoin shader ; réinitialiser l'état du contexte 2D (filter, globalAlpha…).
- `<HtmlInCanvas onPaint={({canvas, elementImage}) => ctx.drawElementImage(elementImage, 0, 0)}>` pour un post-process ad hoc (peut être `async`, Remotion attend).

## Patterns / Code
```tsx
import {colorCorrection} from '@remotion/effects/color-correction';
import {lut} from '@remotion/effects/lut';
import {vignette} from '@remotion/effects/vignette';
import {Video} from '@remotion/media';
import {staticFile} from 'remotion';

<Video src={staticFile('footage.mp4')} effects={[
  colorCorrection({exposure: 0.25, temperature: 0.1, shadows: 0.15, highlights: -0.1, contrast: 1.1, saturation: 1.05, vibrance: 0.15}),
  lut({content: cubeText}), // contenu d'un .cube
  vignette({}),
]} />;
```
Inline obligatoire pour l'édition Studio : pas de tableau calculé, pas d'effet conditionnel (`enabled ? [...] : []` ❌) → utiliser `disabled: true` ou deux éléments distincts.

## Pièges à éviter
- Rendu noir / erreur d'effet → OpenGL `angle` non activé (v4) ; en v5 WebGL/WebGPU sont activés par défaut.
- `effects` sur un `div` → ignoré : envelopper dans `<HtmlInCanvas>`.
- Effet rogné aux bords → `growBounds`.
- Les effets n'animent rien tout seuls : piloter leurs paramètres (`progress`, `rotation`…) avec `interpolate(frame, …)`.

## Liens
[[Remotion]] · [[Remotion - Transitions et overlays]] · [[Remotion - Images, vidéos et GIF]] · [[After Effects]] · [[Three.js]] · [[12 principes de l'animation]]

## 💎 À retenir
- `effects={[colorCorrection(), lut(), vignette()]}` = un mini-DaVinci dans le JSX ; ordre = ordre du tableau.
- Motion blur : 180° / 16 samples sur transitions, `<HtmlInCanvasMotionBlur>` (8 samples) sur le reste.
- Toujours `--gl=angle` (v4) pour tout ce qui est effet/3D.
