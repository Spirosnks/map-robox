---
type: outil
source: pmndrs/react-postprocessing
url: https://github.com/pmndrs/react-postprocessing
licence: MIT
tags: [motion, 3d, r3f, postprocessing, bloom, dof, chromatic-aberration, grain, vignette, lut, outil]
---
# React Postprocessing (`@react-three/postprocessing`)
> Wrapper R3F de la lib **postprocessing** (pmndrs) : on empile des effets en JSX dans `<EffectComposer>` (bloom, profondeur de champ, aberration chromatique, grain, vignette, LUT, glitch, god rays…). Les effets consécutifs sont **fusionnés en un seul shader** (EffectPass), plein écran sur un triangle unique. Version lue : 3.2.2 (peer : fiber ≥ 9.7, postprocessing ^6.36, React 19, three ≥ 0.156).

## Quand l'utiliser
- « Finition caméra » d'un plan 3D : glow, bokeh, grain pellicule, vignette, étalonnage LUT, aberration chromatique — l'équivalent des effets d'[[After Effects]] mais en temps réel.
- Styles : pixel, ASCII, halftone, kuwahara (peinture), scanlines, glitch, shockwave.
- Préférer à l'`EffectComposer` vanilla de three ([[Three.js - Post-processing]]) dès qu'on est en React.

## Règles clés
- `<EffectComposer>` enveloppe tous les effets. Props : `multisampling` (**4** par défaut, MSAA WebGL2 ; 0 pour utiliser SMAA/FXAA), `frameBufferType` (HalfFloat par défaut), `enableNormalPass`, `resolutionScale`, `renderPriority`, `autoClear`, `mergeMode` (`'auto'` = fusionne, ≤ 1 effet de convolution type DOF par passe ; `'all'` ; `'none'`), `enabled`.
- ⚠ Le composer force **`gl.toneMapping = NoToneMapping`** (three refuse le tone mapping sur les render targets) → l'ACES par défaut de [[React Three Fiber]] disparaît. Ajouter `<ToneMapping />` (mode par défaut **AGX**) en fin de chaîne pour retrouver un rendu tone‑mappé.
- Le composer rend dans `useFrame` avec le **delta réel** (`composer.render(delta)`).
- `<EffectGroup enabled>` : regroupe des effets dans une passe activable à coût nul (bascule chaque frame possible) ; ne marche pas avec les passes autonomes (N8AO).
- `<Selection>` / `<Select enabled>` (+ `exclude`) : sélection déclarative pour `Outline` et `SelectiveBloom`.

Paramètres par défaut (tables de la doc) :
| Effet | Défauts clés |
|---|---|
| Bloom | `intensity 1`, `luminanceThreshold 0.9`, `luminanceSmoothing 0.025`, `mipmapBlur true`, `radius 0.85`, `levels 8`, `kernelSize LARGE`, `resolutionScale 0.5`, blend ADD |
| SelectiveBloom | `lights` **requis**, `selectionLayer 10`, `luminanceThreshold 1.0`, `luminanceSmoothing 0.03` |
| DepthOfField | `focusDistance 3`, `focusRange 2` (unités **monde**), `bokehScale 1`, `target` (Vector3, prioritaire), `resolutionScale 0.5` |
| Autofocus | étend DOF : `mouse false`, `manual false`, `smoothTime 0.25`, ref `{ dofRef, hitpoint, update }` |
| ChromaticAberration | `offset [0.001, 0.0005]`, `radialModulation false`, `modulationOffset 0.15` |
| Noise (grain) | `premultiply false`, blend **SCREEN** |
| Vignette | `offset 0.5`, `darkness 0.5`, `technique DEFAULT` (`eskil` déprécié) |
| ToneMapping | `mode AGX`, `middleGrey 0.6`, `whitePoint 4`, `minLuminance 0.01` (`adaptive`, `maxLuminance` dépréciés) |
| Glitch | `delay [1.5, 3.5]` s, `duration [0.6, 1.0]` s, `strength [0.3, 1.0]`, `ratio 0.85`, `columns 0.05`, `mode SPORADIC` |
| SMAA | `preset MEDIUM` (avec `multisampling={0}`) |
| FXAA | `minEdgeThreshold 0.0312`, `maxEdgeThreshold 0.125`, `subpixelQuality 0.75`, `samples 12` |
| LUT | `lut` texture requise, `tetrahedralInterpolation false` |
| N8AO (passe) | `aoRadius 5`, `intensity 1`, `quality performance…ultra` |

Autres (exemples de la doc) : GodRays (`sun` ref, `samples 60`, `density 0.96`, `decay 0.9`, `weight 0.4`, `exposure 0.6`), TiltShift2 (`blur 0.15`, `taper 0.5`, `samples 10`), Scanline (`density 1.25`, OVERLAY), Pixelation (`granularity 5`), LensDistortion, HueSaturation (rad), BrightnessContrast (−1…1), Ramp, Halftone (`radius 4` px), ShockWave (`speed 2`, `maxRadius 1`, `waveSize 0.2`, `amplitude 0.05`, `ref.explode()`), Outline (`edgeStrength`, `pulseSpeed`, `xRay`, blend `ALPHA` pour contours sombres), SSAO, Depth, Sepia, ASCII, Kuwahara, Linocut, ColorDepth, DotScreen, Grid, Water, Texture, LensFlare.

## Patterns / Code
« Look ciné » pour un packshot :
```jsx
import { EffectComposer, Bloom, DepthOfField, ChromaticAberration, Noise, Vignette, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode, BlendFunction } from "postprocessing";
<EffectComposer multisampling={4}>
  <DepthOfField target={[0, 0.5, 0]} focusRange={2} bokehScale={2} />
  <Bloom mipmapBlur luminanceThreshold={1} intensity={0.8} />
  <ChromaticAberration offset={[0.0008, 0.0004]} radialModulation modulationOffset={0.15} />
  <Noise premultiply opacity={0.15} blendFunction={BlendFunction.SOFT_LIGHT} />
  <Vignette offset={0.3} darkness={0.6} />
  <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
</EffectComposer>
```
(valeurs de départ « complément » à ajuster à l'œil ; seules les valeurs des tables ci‑dessus viennent de la doc.)
Bloom **sélectif par matériau** (recommandé par la doc) : `luminanceThreshold={1}` ⇒ rien ne brille par défaut ; ne brillent que les matériaux poussés au‑delà de 1 **avec `toneMapped={false}`** :
```jsx
<meshStandardMaterial emissive="red" emissiveIntensity={2} toneMapped={false} />  // ✅ glow
<meshBasicMaterial color={[2, 0, 0]} toneMapped={false} />                        // ✅ glow
<meshBasicMaterial color={[2, 0, 0]} />                                           // ❌ clampé à 1
```
Animer la mise au point : `<Autofocus manual ref={af} />` puis dans la boucle `af.current.update(delta, false)` et un damping (`maath/easing.damp3`) de `dofRef.current.target` vers `hitpoint`.
Effet custom : `createEffectComponent(MyEffect)` pour une classe à constructeur sans argument (props live, dispose auto) ; sinon `useMemo` + `useLiveDefaults` + `useDispose` + `<primitive>`. Une classe `Effect` maison : `super(name, fragmentShader, { uniforms: new Map([["param", new Uniform(0.1)]]) })`, état par instance dans `update(renderer, inputBuffer, deltaTime)`.

## Pièges à éviter
- **Contradictions README ↔ docs** : l'exemple du README (`<DepthOfField focusDistance={0} focalLength={0.02} bokehScale={2} height={480} />`, `<Vignette eskil={false} …/>`) utilise des props **dépréciées** (`focalLength`, `height`, `eskil`) et l'ancienne convention de distance normalisée 0–1 ; la doc actuelle exprime `focusDistance/focusRange` en **unités monde** (défaut 3 / 2).
- Doc Bloom : l'extrait d'exemple écrit `mipmapBlur={false}` alors que la table indique `true` par défaut.
- Oublier `toneMapped={false}` → aucun glow malgré une couleur > 1.
- `SelectiveBloom` sans `lights` → ne marche pas ; si on n'a pas besoin de sélection, Bloom simple est plus rapide.
- MSAA peut créer des artefacts sur certains effets → `multisampling={0}` + `<SMAA />`.
- Plusieurs effets de convolution (ex. 2 DOF) dans une même passe avec `mergeMode="all"` → throw au rendu.
- **Vidéo** : `Noise` et `Glitch` sont temporels/aléatoires et pilotés par le delta réel du `useFrame` → grain/glitch différents à chaque rendu et dépendants de la cadence. Pour un glitch « monté », le piloter soi‑même (`active` / `mode` selon la frame) ; pour le grain, accepter la variation ou ajouter le grain en post ([[FFmpeg]] `noise`, [[After Effects]]).

## Liens
- Skill : [[Three.js - Post-processing]] (vanilla + WebGPU)
- Outils : [[React Three Fiber]], [[Three.js]], [[Remotion]], [[After Effects]], [[FFmpeg]]
- Workflow : [[3D - Scène produit 3D animée pour vidéo]], [[3D - Three.js dans Remotion]]
- Source : [[pmndrs-react-postprocessing]]

## 💎 À retenir
- Un `<EffectComposer>` = effets fusionnés, MSAA ×4, HalfFloat : performant par défaut.
- Bloom propre = `luminanceThreshold 1` + `mipmapBlur` + émissifs `> 1` en `toneMapped={false}`.
- Remettre un `<ToneMapping />` en fin de chaîne (le composer coupe celui de fiber).
- Ordre conseillé (complément) : DOF → Bloom → aberration → grain → vignette → tone mapping.
