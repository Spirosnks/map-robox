---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills
licence: MIT
tags: [motion, 3d, threejs, migration, deprecations, checklist]
---
# Three.js – Migration r160 → r186 (antisèche des API obsolètes)
> Synthèse transversale des sections « Common Mistakes » des 13 skills : ce que les LLM et les vieux tutos écrivent encore, et la forme correcte en r186. À relire avant de copier un snippet trouvé en ligne.

## Quand l'utiliser
- Un exemple CodePen/tuto de 2022‑2024 ne marche pas ou spamme des warnings.
- Relecture de code généré par une IA.

## Règles clés
| Ancien (à proscrire) | Correct r186 | Depuis |
|---|---|---|
| `new THREE.Clock()` / `getElapsedTime()` | `new THREE.Timer(); timer.connect(document); timer.update()` | déprécié r183 |
| `requestAnimationFrame(animate)` | `renderer.setAnimationLoop(animate)` | recommandé |
| `PCFSoftShadowMap` | `PCFShadowMap` (déjà soft) | déprécié r182 |
| `RGBELoader` | `HDRLoader` | r180 |
| `three/examples/jsm/...` | `three/addons/...` | import map |
| `three.min.js` / `<script src>` | ES modules + import map | supprimé r161 |
| `outputEncoding`, `texture.encoding`, `sRGBEncoding` | `outputColorSpace`, `texture.colorSpace`, `SRGBColorSpace` | supprimé |
| `physicallyCorrectLights`, `useLegacyLights` | rien : unités physiques toujours actives (candela) | supprimé |
| `new THREE.PostProcessing(renderer)` | `new THREE.RenderPipeline(renderer)` | renommé r183 |
| `renderAsync()` / `renderPipeline.renderAsync()` | `await renderer.init()` puis `render()` | déprécié r181 |
| `detectSupportAsync()` (KTX2) | `detectSupport(renderer)` après init | déprécié r181 |
| `WebGLMultipleRenderTargets` | `WebGLRenderTarget(w, h, { count })` | supprimé r162 |
| `BoxBufferGeometry` & co, `mergeBufferGeometries` | `BoxGeometry`, `mergeGeometries` | supprimé |
| `TextGeometry({ height })` | `{ depth }` | r163 |
| `CapsuleGeometry.parameters.length` | `.height` | r176 |
| `batchedMesh.addGeometry()` seul | `addInstance(addGeometry(g))` | r166 |
| `new SMAAPass(w, h)`, `new HalftonePass(w, h, p)` | `new SMAAPass()`, `new HalftonePass(p)` | r175 |
| `new FilmPass(0.35, 0.5, 648, false)` | `new FilmPass(0.35, false)` | — |
| `extensions: { derivatives: true }` | rien (GLSL ES 3.00 natif) | r163 |
| `#include <output_fragment>` | `#include <opaque_fragment>` | — |
| `USDZLoader` | `USDLoader` | r179 |
| `dracoLoader.setDecoderConfig({type:"js"})` | `new DRACOLoader()` (WASM) | r185 |
| `controls.getObject()`, `dragControls.activate()` | `controls.object`, `connect(el)` | r168 |
| TSL `uniforms()`, `PI2`, `label()`, `.uv()`, `rangeFog` | `uniformArray()`, `TWO_PI`, `setName()`, `.sample()`, `fog(c, rangeFogFactor())` | r168–r181 |
| `import … from "three/nodes"` | `three/webgpu` (classes) + `three/tsl` (fonctions) | — |
| GTAO `distanceFallOff` | `radius`, `scale` | r186 |

Erreurs de logique (pas des dépréciations) qui reviennent partout :
- `material.envMapIntensity` pour l'IBL → `scene.environmentIntensity`.
- `layers.set(n)` → `layers.enable(n)`.
- `model.clone()` d'un modèle skinné → `SkeletonUtils.clone(model)`.
- `mesh.dispose()` / `gltf.scene.dispose()` pour tout libérer → traverse + geometry/textures/material.
- `uv2` pour l'aoMap → aucun attribut requis (channel 0 = `uv`).
- `new PointLight(0xffffff, 1)` → candela, viser des centaines.
- `linewidth` → toujours 1 px, utiliser `Line2`.
- HDR en `scene.background` sans `mapping` → quad plat.

## Patterns / Code
Recherche rapide dans un projet (complément) :
```bash
grep -rnE "THREE\.Clock|PCFSoftShadowMap|RGBELoader|examples/jsm|sRGBEncoding|outputEncoding|BufferGeometry\(|PostProcessing\(|renderAsync" src/
```

## Pièges à éviter
- Les vieilles API **ne plantent pas toujours** : elles warnent et retombent sur un défaut (PCFSoft → PCF), ou deviennent des no‑op silencieux (`encoding`, `extensions`, `height` du TextGeometry) — le résultat visuel est faux sans erreur.
- La skill cible r186 ; le dépôt three.js est en 0.187.0 : relire le Migration Guide du wiki à chaque montée de version.

## Liens
- [[Three.js Skills - Index]], [[Three.js]], [[React Three Fiber]]
- [[Three.js - Fondamentaux]], [[Three.js - Post-processing]], [[Three.js - Shaders et TSL]]

## 💎 À retenir
- Timer, setAnimationLoop, PCFShadowMap, HDRLoader, `three/addons`, `colorSpace` : les 6 réflexes r186.
- Un warning de dépréciation = probablement un rendu silencieusement différent de l'intention.
