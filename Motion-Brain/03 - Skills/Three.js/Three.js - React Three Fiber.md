---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-react-three-fiber
licence: MIT
tags: [motion, 3d, threejs, r3f, react, drei, webgpu]
---
# Three.js – React Three Fiber 9 + drei 10 (skill)
> La scène Three.js écrite en JSX : `<Canvas>`, éléments, hooks (`useFrame`, `useThree`, `useLoader`), pointer events, chargement avec Suspense, sous‑ensemble **vérifié** de drei, perf adaptative, disposal et chemin WebGPU. Cible `@react-three/fiber` 9.8 / React 19 / drei 10.7.

## Quand l'utiliser
- Toute 3D dans un projet React — et donc dans [[Remotion]] (via `@remotion/three`).
- Scène produit avec HDR (`<Environment>`), ombres de contact, texte SDF, cadrage auto (`<Bounds>`).

## Règles clés
- `<Canvas>` remplit son parent (donner une hauteur). Caméra par défaut : Perspective fov 75, near 0.1, far 1000, z = 5.
- **Différences avec three vanilla** : fiber applique **ACESFilmicToneMapping par défaut** (`flat` → NoToneMapping) et sRGB en sortie (`linear` → linéaire) ; renderer par défaut `antialias: true, alpha: true, powerPreference: "high-performance"`.
- `dpr={[1, 2]}` = clamp contre `devicePixelRatio`.
- `shadows` : `true` / `"soft"` / défaut ⇒ PCFSoftShadowMap → **warning** de dépréciation ; écrire `shadows="percentage"` (ou `"basic"`, `"variance"`).
- `frameloop` : `"always"`, `"demand"` (rend seulement après un changement React ou `invalidate()`), `"never"` (tu appelles `advance(timestamp)` **en secondes**, sinon delta ×1000). ← C'est ce mode que [[Remotion]] impose pendant le rendu.
- Éléments : tag minuscule = classe three (`<mesh>` → `THREE.Mesh`) ; `args` = arguments du constructeur (changer `args` reconstruit l'objet) ; props « perçantes » `rotation-x`, `material-color` ; `position={[1,2,3]}`, `position={5}` (setScalar) — **jamais** un objet `{x,y,z}` (throw).
- `<primitive object={obj} />` pour un objet existant (non disposé par fiber) ; `extend({ Water })` pour un addon ; en TS `<threeLine>` au lieu de `<line>`.
- `useFrame((state, delta) => …, priority)` : avant le rendu ; **priorité > 0 = tu prends le rendu en charge** (`state.gl.render(...)` sinon écran noir). Muter via `ref`, **jamais `setState` dans useFrame**. Utiliser `state.clock.elapsedTime`, pas `getElapsedTime()` (casse le delta). Fiber 9.8 crée un `THREE.Clock` → warning de dépréciation qui ne vient pas de ton code.
- `useThree(selector)` : `gl, camera, scene, size, viewport, invalidate, setDpr, controls…`.
- `useLoader(Loader, url, ext?)` suspend + cache (par loader et URL) ; `useGraph(obj)` → `{ nodes, materials, meshes }`.
- Pointer events sur les meshes : `onClick`, `onPointerOver/Out/Enter/Leave/Move/Down/Up`, `onPointerMissed`… ; `event.stopPropagation()` ; `event.delta` (px depuis pointerdown).

## Patterns / Code
Scène produit type :
```jsx
<Canvas shadows="percentage" dpr={[1, 2]} camera={{ position: [3, 2, 4], fov: 50 }}>
  <color attach="background" args={["#111827"]} />
  <Suspense fallback={null}>
    <Environment preset="city" />
    <Model url="model.glb" />
    <ContactShadows position={[0, -1, 0]} opacity={0.6} scale={12} blur={2.4} far={4} />
    <Preload all />          {/* compile tout une fois, dans la Suspense, après les assets */}
  </Suspense>
  <OrbitControls makeDefault enableDamping dampingFactor={0.1} target={[0, 1, 0]} maxPolarAngle={Math.PI / 2} />
</Canvas>
```
Modèle :
```jsx
function Model({ url }) {
  const { scene } = useGLTF(url);                 // Draco + meshopt activés par défaut (décodeur Draco depuis gstatic)
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]); // si plusieurs copies d'un perso skinné
  return <primitive object={clone} />;
}
useGLTF.preload("model.glb");
```
drei vérifié par la skill : `OrbitControls` (damping on, `invalidate` auto, `makeDefault`, `regress`), `CameraControls` (`fitToBox`…), `Environment` (`preset`, `files`, `resolution`, enfants `Lightformer` `form="rect|circle|ring|box"`), `ContactShadows` (`frames={1}` = cuite une fois pour plan fixe), `Text` (SDF troika : `maxWidth`, `textAlign`, `lineHeight`, `letterSpacing`, `outlineWidth`), `Html` (`transform`, `occlude`, `portal`), `Center` (`top`…), `Bounds` (`fit clip observe margin={1.5}`), `Instances/Instance`, `Detailed` (LOD : `distances={[0,15,40]} hysteresis={0.1}`), `AdaptiveDpr`, `PerformanceMonitor`, `useProgress`, `useTexture` (sRGB auto sur les maps couleur), `Preload`.
Rendu à la demande : `const invalidate = useThree(s => s.invalidate)` puis `invalidate()` après chaque mutation impérative sous `frameloop="demand"`.
Perf adaptative : `PerformanceMonitor` ne touche pas au DPR → piloter `dpr` du Canvas via un `useState` dans ses callbacks (`onDecline={() => setDpr(1)}`), sans `AdaptiveDpr` dans le même Canvas.
Disposal : fiber dispose ce qu'il crée (géométries/matériaux/textures en JSX) ; jamais les `primitive`, les objets passés en props, ni les assets en cache (`useGLTF`…) ; `dispose={null}` pour exclure.
WebGPU :
```jsx
import * as THREE from "three/webgpu"; extend(THREE);
<Canvas gl={async (props) => { const r = new THREE.WebGPURenderer(props); await r.init(); return r; }}>
```
Construire les nœuds TSL une fois (`useMemo`) et animer via `uniform().value` (un nouveau nœud n'est pas recompilé sans `material.needsUpdate`). Sous WebGPU, le fond `<color attach="background">` est tone‑mappé (plus sombre) sauf `flat`.
Non compatibles WebGPU (selon la skill) : `<Text>` (quad vide), `<ContactShadows>`, `Html occlude="blending"`, `Environment` avec `ground` ou fichiers gain‑map `.jpg/.webp`, et `Environment` avec enfants (reflets noirs sur le fallback WebGL 2).

## Pièges à éviter
- Boucle `requestAnimationFrame` parallèle ; rotation `+= 0.01` (dépend du refresh) → utiliser `delta`.
- `useGLTF(url).scene.clone()` pour un perso skinné ; `scene.add(gltf.scene)` impératif (pas d'events, reste après unmount).
- `<Canvas shadows>` booléen → warning ; lumière sans `castShadow`.
- `gl={new WebGPURenderer()}` → canvas invisible, `render()` throw.
- `Center` autour de drei `<Text>` → mal placé (géométrie = quad unité) ; utiliser `anchorX/anchorY`.
- `Html` monté dans le même commit qu'un Canvas WebGL (fiber 9.8 / drei 10.7 / React 19.2) → vide ; passer `portal` vers un div overlay.
- **Remotion** : `useFrame` est interdit pour animer (voir [[3D - Three.js dans Remotion]]) — tout doit dériver de `useCurrentFrame()`.

## Liens
- Outil : [[React Three Fiber]], [[Three.js]], [[React Postprocessing]], [[React Three Rapier]], [[three.quarks]], [[Remotion]]
- Skills : [[Three.js - Fondamentaux]], [[Three.js - Loaders]], [[Three.js - Performance]], [[Three.js - Asset pipeline (gltf-transform)]]
- Workflows : [[3D - Three.js dans Remotion]], [[3D - Scène produit 3D animée pour vidéo]]

## 💎 À retenir
- Fiber ≠ vanilla : ACES + sRGB par défaut, `shadows="percentage"`, DPR en `[1,2]`.
- Mutations par `ref` dans `useFrame(delta)` en temps réel ; en vidéo, dériver tout du numéro de frame.
- `Environment preset` + `ContactShadows frames={1}` + `Bounds` = plan produit propre en 10 lignes.
- Vérifier la compatibilité WebGPU de chaque helper drei avant de basculer de renderer.
