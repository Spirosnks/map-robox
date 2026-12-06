---
type: outil
source: pmndrs/react-three-fiber
url: https://github.com/pmndrs/react-three-fiber
licence: MIT
tags: [motion, 3d, r3f, react, drei, outil]
---
# React Three Fiber (R3F)
> Renderer React pour [[Three.js]] : la scène s'écrit en JSX (`<mesh>`, `<meshStandardMaterial>`), avec hooks (`useFrame`, `useThree`, `useLoader`) et l'écosystème pmndrs (drei, [[React Postprocessing]], [[React Three Rapier]]). C'est la porte d'entrée de la 3D dans [[Remotion]].

## Quand l'utiliser
- Toute 3D dans une app React ou une composition Remotion (`@remotion/three` enveloppe le `<Canvas>`).
- Scènes déclaratives pilotées par des props/données (produit configurable, data viz).
- Pas indispensable pour un script vanilla simple ou un export one‑shot.

## Règles clés
- Versions de référence : fiber **9.8** (React 19), drei **10.7** ; React 18 → fiber 8 (et `@react-three/rapier` v1). (Sources : [[CloudAI-X-threejs-skills]], README de [[pmndrs-react-three-rapier]].) Remotion `<ThreeWebGPUCanvas>` exige fiber ≥ 9 et React 19.
- Défauts à connaître : **ACESFilmic** tone mapping (`flat` pour désactiver), sortie sRGB, `antialias` + `alpha` activés, caméra fov 75 à z = 5.
- `frameloop` : `always` / `demand` / `never` (+ `advance(t_secondes)`). Remotion force `never` pendant le rendu.
- `shadows="percentage"` plutôt que `shadows` (warning PCFSoft).
- `useFrame((state, delta) => …)` = boucle temps réel ; muter des `ref`, jamais de `setState`.
- Interop pmndrs : [[React Postprocessing]] (`<EffectComposer>`), [[React Three Rapier]] (`<Physics>`), quarks.r3f ([[three.quarks]]) — tous trois **avancent leur simulation dans `useFrame` avec le delta réel**.

## Patterns / Code
```jsx
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, OrbitControls } from "@react-three/drei";
function Spinner() {
  const ref = useRef();
  useFrame((_, dt) => { ref.current.rotation.y += dt; });     // temps réel
  return <mesh ref={ref}><torusKnotGeometry args={[0.8, 0.3, 128, 24]} /><meshStandardMaterial metalness={0.9} roughness={0.2} /></mesh>;
}
<Canvas shadows="percentage" dpr={[1, 2]} camera={{ position: [3, 2, 4], fov: 50 }}>
  <Suspense fallback={null}><Environment preset="city" /><Spinner /><ContactShadows frames={1} /></Suspense>
  <OrbitControls makeDefault />
</Canvas>
```
Version Remotion (pas de `useFrame`) : voir [[3D - Three.js dans Remotion]].

## Pièges à éviter
- `position={{x,y,z}}` → throw ; `[x,y,z]` ou nombre.
- `useFrame(cb, 1)` (priorité > 0) → tu dois rendre toi‑même.
- `state.clock.getElapsedTime()` → fausse le delta ; `state.clock.elapsedTime`.
- Warnings « Clock deprecated » : viennent de fiber 9.8, pas de ton code.
- Helpers drei non compatibles WebGPU : `Text`, `ContactShadows`, `Environment` avec enfants/ground…
- **Conflit tone mapping** : `<EffectComposer>` de [[React Postprocessing]] met `gl.toneMapping = NoToneMapping` → l'ACES par défaut de fiber disparaît ; ajouter `<ToneMapping />` en fin de chaîne.

## Liens
- Skill détaillée : [[Three.js - React Three Fiber]]
- Outils : [[Three.js]], [[React Postprocessing]], [[React Three Rapier]], [[three.quarks]], [[Remotion]], [[GSAP]] / [[Motion (Framer Motion)]] (tweens sur des refs, hors sources de ce dossier)
- Workflows : [[3D - Three.js dans Remotion]], [[3D - Scène produit 3D animée pour vidéo]], [[3D - Physique et particules pour vidéo]]

## 💎 À retenir
- R3F = Three.js en React ; incontournable pour la 3D dans Remotion.
- Ses défauts (ACES, sRGB, DPR) diffèrent du vanilla : en tenir compte en comparant des rendus.
- Tout l'écosystème pmndrs est pensé temps réel (`useFrame` + delta) : en vidéo, il faut reprendre la main sur le temps.
