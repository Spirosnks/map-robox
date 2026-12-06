---
type: workflow
source: remotion-dev/skills (remotion-markup/3d.md) + remotion-dev/remotion (docs three, three-canvas, three-webgpu-canvas, ThreeCanvas.tsx) + CloudAI-X/threejs-skills + synthèse
url: https://www.remotion.dev/docs/three-canvas
licence: Remotion License (source-available) / MIT
tags: [motion, 3d, remotion, r3f, threejs, workflow, determinisme]
---
# 3D - Three.js dans Remotion
> Comment écrire une scène [[React Three Fiber]] qui se rend **image par image** dans [[Remotion]] sans scintillement : temps dérivé de `useCurrentFrame()`, `<ThreeCanvas>`, rendu GL `angle`. Ce workflow sert de socle à [[3D - Scène produit 3D animée pour vidéo]] et à [[3D - Physique et particules pour vidéo]].

## Quand l'utiliser
- Tout plan 3D destiné à une vidéo (MP4, ProRes, séquence) produite avec Remotion : packshot, logo 3D, data viz 3D, transitions 3D.
- Si la scène est vanilla Three.js, on l'enveloppe dans R3F (`<primitive object={scene} />`) plutôt que de gérer un canvas à la main (complément).

## Règles clés
- Installation : `npx remotion add @remotion/three`. Prévoir aussi `three` et `@react-three/fiber` (fiber 9 / React 19 recommandé).
- `<ThreeCanvas width={width} height={height}>` : **les deux props sont obligatoires**. Elles contournent un bug de layout causé par le `scale` CSS du Studio. On les prend dans `useVideoConfig()`.
- **Interdit** : `useFrame()` de fiber, les shaders qui lisent leur propre horloge, les `autoRotate`, les `mixer.update(delta)`… Toute animation doit être une fonction **pure** de `useCurrentFrame()`. Sinon la vidéo scintille, parce que Remotion rend les frames dans le désordre et sur plusieurs onglets en parallèle.
- `<Sequence>` à l'intérieur du canvas → `layout="none"`. Sans cette prop, la séquence rend un `<div>`, interdit dans un canvas.
- Depuis la v4.0.528, `<ThreeCanvas>` hérite des props de `<Sequence>` : `from`, `durationInFrames`, `premountFor`, `freeze`, `loop`…
- **Pendant le rendu, le `frameloop` est forcé à `'never'`.** Le composant appelle `advance(performance.now())` à chaque changement de frame (lu dans `ThreeCanvas.tsx` : `useEffect(() => advance(performance.now()), [frame])`). Si une texture est mise à jour de façon asynchrone (vidéo, canvas 2D), il faut appeler soi‑même `advance(performance.now())`, et non `invalidate()`.
- Rendu serveur : `Config.setChromiumOpenGlRenderer('angle')` dans `remotion.config.ts` (présent par défaut dans les nouveaux projets), ou `chromiumOptions: { gl: "angle" }` dans l'API. Le renderer OpenGL par défaut ne rend pas Three.js.
- WebGPU : `<ThreeWebGPUCanvas>` est **expérimental** (three ≥ 0.167, fiber ≥ 9, React 19). Pour une livraison, on reste en WebGL.

## Patterns / Code
Squelette d'un plan 3D :
```tsx
import { ThreeCanvas } from "@remotion/three";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";

export const Shot3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;                                              // secondes (pur)
  const rotY = interpolate(frame, [0, 90], [-0.6, 0.6], {
    easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pop = spring({ frame, fps, config: { damping: 14 } });        // 0 → 1
  return (
    <ThreeCanvas width={width} height={height} camera={{ position: [0, 1, 5], fov: 35 }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <mesh rotation={[0, rotY, 0]} scale={pop} position={[0, Math.sin(t * 2) * 0.05, 0]}>
        <torusKnotGeometry args={[0.8, 0.3, 160, 32]} />
        <meshStandardMaterial color="#4a9eff" metalness={0.8} roughness={0.25} />
      </mesh>
    </ThreeCanvas>
  );
};
```
Conversions « temps réel → frame » :
| Temps réel (interdit) | Version Remotion |
|---|---|
| `useFrame((_, dt) => ref.current.rotation.y += dt)` | `rotation={[0, frame / fps, 0]}` |
| `mixer.update(delta)` (clip glTF) | `mixer.setTime(frame / fps)` dans un `useEffect([frame])` ou un `useLayoutEffect` (complément, non couvert par les sources) |
| `uniforms.uTime.value += dt` | `uniforms.uTime.value = frame / fps` (TSL : `uniform(0)` mis à jour pareil) |
| `OrbitControls autoRotate` | position de caméra calculée par `interpolate` |
| `Math.random()` à chaque rendu | `random("seed-" + i)` de `remotion` (complément) ou valeurs générées une fois dans `useMemo` avec une graine |
| Video texture `onVideoFrame` | `@remotion/media` `<Video>` + `advance(performance.now())` (doc « as-threejs-texture ») |

Animation de caméra : on anime `camera.position` et `lookAt` à partir de `frame`, via un petit composant qui lit `useThree().camera` dans un `useLayoutEffect([frame])` (complément).

Post‑processing : `<EffectComposer>` de [[React Postprocessing]] rend dans un `useFrame`. Ce callback est déclenché par l'`advance()` que `<ThreeCanvas>` appelle à chaque frame, donc le post‑process apparaît bien au rendu (déduction tirée du code, à confirmer sur un rendu test). Le `delta` qu'il reçoit est en revanche du **temps mur** : les effets temporels (`Noise`, `Glitch`) ne sont pas reproductibles.

## Pièges à éviter
- Oublier `width`/`height` → canvas mal dimensionné dans le Studio.
- `<Sequence>` sans `layout="none"` → erreur.
- Un composant drei qui « s'anime tout seul » (`Float`, `autoRotate`, `MeshWobbleMaterial`, `Sparkles`…) → scintillement ou désynchronisation au rendu (complément : ils dépendent de l'horloge de fiber).
- Charger un glTF/HDR sans `Suspense` : Remotion attend le chargement via `delayRender` dans le canvas. Pour les très gros assets, utiliser `premountFor` sur la séquence (complément).
- Rendu noir ou vide en CLI → vérifier `gl: "angle"`.
- Physique ([[React Three Rapier]]) et particules ([[three.quarks]]) avancent avec le delta réel → voir [[3D - Physique et particules pour vidéo]].
- `ContactShadows` sans `frames={1}` se recalcule à chaque frame : c'est correct mais coûteux. Avec `frames={1}`, l'ombre est figée au premier rendu, donc fausse si l'objet bouge.

## Liens
- Outils : [[Remotion]], [[React Three Fiber]], [[Three.js]], [[React Postprocessing]], [[React Three Rapier]], [[three.quarks]], [[FFmpeg]]
- Skills : [[Three.js - React Three Fiber]], [[Three.js - Animation]], [[Three.js - Shaders et TSL]]
- Workflows : [[3D - Scène produit 3D animée pour vidéo]], [[3D - Physique et particules pour vidéo]], [[Remotion - Explainer 30s de A à Z]]
- Sources : [[remotion-dev-skills]], [[remotion-dev-remotion]], [[CloudAI-X-threejs-skills]]

## 💎 À retenir
- La 3D dans Remotion, c'est `ThreeCanvas` + `useCurrentFrame()`. Jamais `useFrame`.
- Chaque propriété animée doit être une fonction pure de `frame / fps`.
- `angle` en rendu serveur, et WebGL plutôt que WebGPU pour livrer.
- `advance()` est appelé à chaque frame : les `useFrame` tournent toujours, mais avec un delta non maîtrisé.
