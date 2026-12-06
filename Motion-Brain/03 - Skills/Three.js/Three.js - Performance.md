---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-performance
licence: MIT
tags: [motion, 3d, threejs, performance, draw-calls, instancing, vram, compute]
---
# Three.js – Performance (mesurer, draw calls, VRAM, fill rate)
> Mesurer avant d'optimiser (`renderer.info`, temps de frame), réduire les draw calls (merge, instancing, batching, LOD), la VRAM (KTX2, tailles), le fill rate (DPR, overdraw, ombres), le CPU par frame, et les stalls de compilation ; particules en compute WebGPU.

## Quand l'utiliser
- Une scène saccade en preview (le rendu vidéo offline tolère plus de lenteur, mais la preview et les temps de rendu en dépendent).
- Trop d'objets, trop de textures, ombres coûteuses, hitches au 1er affichage d'un matériau.

## Règles clés
- **Lire `renderer.info` après `render()`** : `render.calls`, `render.triangles`, `memory.geometries`, `memory.textures`, `programs.length`. Les compteurs se remettent à zéro à chaque `render()` ; plusieurs rendus par frame → `info.autoReset = false` + `info.reset()` une fois par frame.
- Les passes d'ombre apparaissent dans `calls` (chaque lumière ombrée redessine ses casters ; PointLight jusqu'à 6×).
- Temps de frame : moyenner sur 60 frames ; l'intervalle ne descend pas sous 16,7 ms à 60 Hz → mesurer le CPU avec `performance.now()` autour de `render()`. Overlay : `stats-gl`.
- **Draw calls** : 1 par mesh visible (×groupes de matériaux) ; `transparent + DoubleSide` = 2 draws (`forceSinglePass: true` → 1) ; un `MeshPhysicalMaterial` avec `transmission > 0` à l'écran redessine **tous** les opaques une 2e fois.
- Réducteurs : `mergeGeometries` (statique, culling tout‑ou‑rien), `InstancedMesh` (même géométrie), `BatchedMesh` (géométries différentes, culling par instance), `LOD` (moins de triangles, mêmes calls).
- Culling par bounding **sphere** : après édition CPU → `computeBoundingSphere()` ; déplacement en shader → `frustumCulled = false` sur ce mesh seulement.
- **VRAM** : RGBA8 = 4 o/px, ×1,333 avec mips (2048² ≈ 22 Mo). KTX2 reste compressé (ASTC/BC7/ETC…) ; texture 1024 = ¼ d'une 2048.
- **Fill rate** : coût ∝ DPR² → `setPixelRatio(Math.min(devicePixelRatio, 2))` ; transparents empilés = overdraw invisible dans `info`.
- Ombres : défaut 512², monter « en connaissance de cause » (1024) ; scène statique → `renderer.shadowMap.autoUpdate = false; needsUpdate = true`.
- CPU : `matrixAutoUpdate = false` pour le décor fixe ; **aucune allocation dans la boucle** (réutiliser Vector3/Matrix4).
- **Compilation** : `await renderer.compileAsync(scene, camera)` pendant le chargement (KHR_parallel_shader_compile) ; éviter de basculer `transparent/side/blending/...` en cours d'anim.

## Patterns / Code
Mesure CPU moyenne :
```js
let cpu = 0, frames = 0;
renderer.setAnimationLoop(() => {
  const t0 = performance.now(); renderer.render(scene, camera); cpu += performance.now() - t0;
  if (++frames === 60) { console.log((cpu / 60).toFixed(2), "ms CPU"); cpu = frames = 0; }
});
```
Préchauffage avant la 1re frame (idéal avant un rendu vidéo) :
```js
await renderer.compileAsync(scene, camera); // programmes prêts ; les programmes d'ombre se compilent au 1er rendu d'ombre
```
Particules en compute (WebGPU, 100 000 particules, zéro boucle JS) :
```js
const pos = instancedArray(count, "vec3");
const sim = Fn(() => { const r = hash(instanceIndex); const a = r.mul(TWO_PI).add(time);
  pos.element(instanceIndex).assign(vec3(cos(a).mul(8), sin(r.mul(97).add(time.mul(2))).mul(2).add(2), sin(a).mul(8))); })().compute(count);
const mat = new THREE.SpriteNodeMaterial(); mat.positionNode = pos.toAttribute();
const sprites = new THREE.Sprite(mat); sprites.count = count; sprites.frustumCulled = false;
renderer.setAnimationLoop(() => { renderer.compute(sim); renderer.render(scene, camera); });
```
Compteurs WebGPU : `info.render.drawCalls` (par frame), `info.render.calls` (= passes, cumulatif !), `info.memory.total` (octets estimés ; KTX2 sous‑estimé).

## Pièges à éviter
- Lire `info` avant `render()` → frame précédente.
- `scene.traverse(c => c.frustumCulled = false)` → tout est dessiné tout le temps.
- `new THREE.Vector3()` dans la boucle → pics de GC périodiques.
- `renderer.compile()` (non async) suivi d'un render → bloque quand même.
- WebGPU : confondre `render.calls` (passes cumulées) et `render.drawCalls`.

## Liens
- [[Three.js - Géométrie]], [[Three.js - Asset pipeline (gltf-transform)]], [[Three.js - Éclairage et ombres]], [[Three.js - React Three Fiber]] (`frameloop="demand"`, `PerformanceMonitor`)
- Outils : [[Three.js]], [[three.quarks]] (particules batchées), [[Remotion]]

## 💎 À retenir
- Mesurer (`info.render.calls`, triangles, textures) → agir sur le chiffre qui coince.
- DPR ≤ 2, instancing pour la répétition, KTX2 pour la VRAM, ombres gelées si statiques.
- `compileAsync` avant de lancer un rendu : supprime les hitches de 1re apparition.
- Note vidéo : en rendu offline le framerate importe peu, mais un temps par frame élevé × des milliers de frames = des heures ; et les stalls de compilation peuvent produire des frames manquantes en preview.
