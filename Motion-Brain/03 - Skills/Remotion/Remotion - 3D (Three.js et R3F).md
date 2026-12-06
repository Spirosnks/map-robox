---
type: skill
source: remotion-dev/remotion (packages/skills/skills/remotion-markup/3d.md + docs/three.mdx)
url: https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-markup/3d.md
licence: Remotion License (source-available)
tags: [motion, remotion, 3d, threejs, r3f, webgl]
---
# Remotion - 3D (Three.js et R3F)
> Intégrer une scène React Three Fiber dans une vidéo Remotion via `@remotion/three` et `<ThreeCanvas>`, avec une animation pilotée par la frame (jamais par l'horloge). Sources : skill `3d.md`, docs `three.mdx`.

## Quand l'utiliser
- Objets 3D (produit, logo extrudé, téléphone avec vidéo dedans), shaders, scènes simples. Pour du terrain/vol → [[Remotion - Cartes (maps)]] (CesiumJS).

## Règles clés
- Installer : `npx remotion add @remotion/three` (doc : `three @react-three/fiber @remotion/three @types/three`).
- **MUST** : envelopper dans `<ThreeCanvas width={width} height={height}>` (largeur/hauteur obligatoires) + éclairage (ex. `ambientLight 0.4` + `directionalLight [5,5,5] 0.8`).
- **Interdit** : `useFrame()` de R3F, shaders/modèles qui s'animent seuls (horloge, `clock.elapsedTime`, animations GLTF en autoplay) → **flicker au rendu**. Tout passe par `useCurrentFrame()`.
- `<Sequence>` dans `<ThreeCanvas>` → `layout="none"` obligatoire (un `<div>` n'est pas autorisé dans un canvas R3F).
- Rendu : OpenGL `angle` (`Config.setChromiumOpenGlRenderer('angle')` dans `remotion.config.ts`) ; **le fichier config ne s'applique pas au SSR** → passer `chromiumOptions: {gl: 'angle'}` à `renderMedia()`, `renderMediaOnLambda()`, etc.
- Alternatives : `<ThreeWebGPUCanvas>` (WebGPURenderer, matériaux TSL). `useVideoTexture()`/`useOffthreadVideoTexture()` sont **dépréciés** → utiliser `@remotion/media` comme texture.
- Template officiel : `remotion-dev/template-three` (téléphone 3D avec vidéo).

## Patterns / Code
```tsx
import {ThreeCanvas} from '@remotion/three';
import {interpolate, Sequence, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

export const Cube3D = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const rotY = interpolate(frame, [0, 2 * fps], [0, Math.PI], {
    easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateRight: 'clamp',
  });
  return (
    <ThreeCanvas width={width} height={height}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <Sequence layout="none" from={15}>
        <mesh rotation={[0, rotY, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#4a9eff" />
        </mesh>
      </Sequence>
    </ThreeCanvas>
  );
};
```

## Pièges à éviter
- `useFrame` copié depuis un tuto R3F → animation qui dépend de la vitesse du rendu, saccades/flicker.
- Oublier `layout="none"` → erreur « div in canvas ».
- SSR/Lambda sans `gl: 'angle'` → canvas noir.
- `Math.random()` dans la génération de particules → positions différentes à chaque frame ; utiliser `random('seed')` (complément).

## Liens
[[Remotion]] · [[Three.js]] · [[React Three Fiber]] · [[Remotion - Effets, color correction et motion blur]] · [[Remotion - Rendu, Lambda et export]] · [[Blender]]

## 💎 À retenir
- R3F normal, sauf : `<ThreeCanvas width height>`, zéro `useFrame`, tout via `useCurrentFrame()`.
- `Sequence layout="none"` dans le canvas ; `gl: 'angle'` en rendu serveur.
