---
type: skill
source: iart-ai/webgl-animation-skills
url: https://github.com/iart-ai/webgl-animation-skills
licence: MIT
tags: [webgl, threejs, r3f, gltf, animationmixer, instancing, camera, scroll, dispose, vram, post-processing]
---
# iArt — Three.js, R3F et nettoyage GPU (`threejs-animation`)

> Motion 3D temps réel pour le web : boucle de rendu, clips glTF, caméra amortie et liée au scroll, instancing, React Three Fiber, bloom/DOF, et un chapitre très complet sur la **libération de la mémoire GPU**.

## Quand l'utiliser
Hero 3D, visionneuse produit, fond WebGL lié au scroll, lecture et fondu de clips glTF, milliers d'objets, ou canvas qui devient noir après quelques navigations (`CONTEXT_LOST_WEBGL`).

## Règles clés
- **Plafonner le DPR** : `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` (R3F : `dpr={[1, 2]}`) : le gain le plus important sur retina et mobile.
- Mouvement indépendant du framerate : multiplier par `clock.getDelta()` ; boucle via `renderer.setAnimationLoop` (compatible WebXR, se met en pause onglet masqué).
- **Clips glTF** : `mixer.update(dt)` avec le **delta**, jamais le temps écoulé (sinon les clips s'emballent). Fondu : `to.reset().setEffectiveWeight(1).play(); from.crossFadeTo(to, 0.4, false)`. One-shot : `setLoop(THREE.LoopOnce)` + `clampWhenFinished = true` + événement `finished`.
- **Caméra amortie** : `current.lerp(goal, 1 - Math.exp(-lambda * dt))`, `lambda` entre 3 et 8 (5 par défaut, 6 pour un parallaxe pointeur).
- Caméra au scroll : `p = scrollY / (scrollHeight - innerHeight)` → cible, l'amortissement lisse ; trajectoire courbe avec `CatmullRomCurve3.getPointAt(p)`. R3F : drei `ScrollControls` + `useScroll()` (`offset`, `range(start, distance)`, `curve(start, distance)`).
- **Instancing** : `InstancedMesh` + `setMatrixAt` + `instanceMatrix.needsUpdate = true` ; `setUsage(THREE.DynamicDrawUsage)` si mis à jour chaque frame ; `computeBoundingSphere()` après pose des matrices pour le frustum culling ; couleur par `setColorAt`.
- Préférer matcaps ou éclairage baké à de nombreuses lumières temps réel ; une pulsation d'émissif se lit souvent mieux et coûte moins que déplacer de la géométrie.
- **Post** : `UnrealBloomPass(size, 0.8, 0.4, 0.85)` (force, rayon, seuil) ; seuls les pixels au-dessus du seuil brillent → `emissiveIntensity > 1`. R3F : `<Bloom intensity={0.8} luminanceThreshold={0.85} mipmapBlur />`, `<DepthOfField focusDistance={0.02} focalLength={0.05} bokehScale={3} />` (coûteux sur mobile).
- Résolution adaptative : drei `<PerformanceMonitor onIncline={() => setDpr(2)} onDecline={() => setDpr(1)} />`.

### Qui libère quoi
| Ressource | Libération | Remarque |
|---|---|---|
| `BufferGeometry` | `.dispose()` | VBO |
| Material | `.dispose()` | programme shader ; **ne libère pas ses textures** |
| Texture | `.dispose()` | une par slot (`map`, `normalMap`, `envMap`…) |
| `WebGLRenderTarget` | `.dispose()` | post-processing, FBO : fuite la plus rapide |
| Renderer | `.dispose()` + `forceContextLoss()` | démontage final seulement |
| Ombre | `light.shadow.map.dispose()` | render target |
| Mesh, Group, Scene, Vector3… | rien | le GC s'en charge |

- `scene.remove(mesh)` **ne libère rien** côté GPU.
- R3F : ce qui est déclaré en JSX est libéré automatiquement ; ce qui est créé par `new THREE.X()` dans un hook, une ref ou un loader fuit sans nettoyage explicite.
- Vérité terrain : `renderer.info.memory` (R3F : `useThree().gl.info.memory`). Monter/démonter 10 fois ; si `geometries` ou `textures` ne revient pas à la valeur de départ, il y a une fuite.

## Patterns / Code
Démontage d'un sous-arbre (tableaux de matériaux et tous les slots de texture) :
```js
function disposeObject(root) {
  root.traverse((obj) => {
    obj.geometry?.dispose();
    const mats = obj.material ? [].concat(obj.material) : [];
    for (const m of mats) {
      for (const k in m) if (m[k]?.isTexture) m[k].dispose();
      if (m.uniforms) for (const u of Object.values(m.uniforms)) u.value?.isTexture && u.value.dispose();
      m.dispose();
    }
  });
}
```
Ressource impérative en R3F :
```jsx
const geometry = useMemo(() => new THREE.BufferGeometry(), [count]);
useEffect(() => () => geometry.dispose(), [geometry]);   // au démontage ET au changement de dépendance
```
glTF : `useEffect(() => () => { disposeObject(scene); useGLTF.clear(url); }, [scene, url])`. Ressource partagée entre montages : `dispose={null}` sur l'objet JSX, libération à l'arrêt de l'app.

## Pièges à éviter
- Un mesh multi-matériaux a `material` en **tableau**.
- Les textures d'un `ShaderMaterial` vivent dans `uniforms`, pas dans les slots nommés.
- `useLoader.clear(Loader, url)` vide le cache mais n'appelle pas `dispose()` : faire les deux.
- Libérer une ressource partagée au démontage d'un seul consommateur corrompt les autres.
- `EffectComposer` possède deux render targets internes (`renderTarget1/2`) et ses passes ont leur propre `dispose()`.
- HMR : un `new THREE.X()` au niveau module s'accumule à chaque rechargement ; nettoyer dans `import.meta.hot.dispose`.
- La référence `r3f-and-perf.md` écrit « R3F disposes automatically » sans nuance, alors que `resource-disposal.md` précise que seul le déclaratif l'est : retenir la seconde.
- **Recoupements** : le plafond DPR 2 et l'instancing concordent avec [[Three.js - Performance]] et [[Three.js - React Three Fiber]] ; l'amortissement exponentiel est la même formule que [[Caméra - follow, damping et cadrage]]. Le vault n'avait pas de traitement aussi détaillé du `dispose()` : cette note sert de référence. Pour de la vidéo (rendu image par image), ne pas utiliser `clock.getDelta()` mais le numéro de frame : voir [[3D - Three.js dans Remotion]] et [[Remotion - 3D (Three.js et R3F)]].

## Liens
[[Three.js]] · [[React Three Fiber]] · [[Three.js - Animation]] · [[Three.js - glTF et animation]] · [[Three.js - Post-processing]] · [[React Postprocessing]] · [[iArt - WebGL - Shaders GLSL]] · [[iArt - WebGL - Systèmes de particules]] · [[iArt - Nettoyer une scène Three.js sans fuite GPU]] · [[iArt Motion Skills - index]]

## 💎 À retenir
DPR plafonné à 2, delta time partout, amortissement `1 - exp(-λ·dt)`, `InstancedMesh` pour le nombre. Et surtout : géométries, matériaux, **chaque texture** et render targets se libèrent à la main, puis on le prouve avec `renderer.info.memory`.
