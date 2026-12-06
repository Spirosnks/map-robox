---
type: outil
source: mrdoob/three.js
url: https://github.com/mrdoob/three.js
licence: MIT
tags: [motion, 3d, threejs, webgl, webgpu, outil]
---
# Three.js
> Bibliothèque JavaScript 3D généraliste (« easy‑to‑use, lightweight, cross‑browser ») avec renderers WebGL et WebGPU (+ SVG/CSS3D en addons). Le moteur derrière [[React Three Fiber]], `@remotion/three`, [[three.quarks]] et la plupart de la 3D sur le web.

## Quand l'utiliser
- Plans 3D en code pour la vidéo : packshots produit, logos/titres extrudés, data viz 3D, scènes abstraites (instancing, shaders), intégration de modèles [[Blender]] (glTF).
- Quand on veut du **paramétrique / data‑driven** et du rendu reproductible en CI (vs. [[Blender]] pour la modélisation et le rendu path‑tracé, [[After Effects]] pour la 2.5D).
- Pas idéal : rendu photoréaliste path‑tracé (→ Blender Cycles), animation de personnages complexe (→ animer dans Blender, exporter glTF).

## Règles clés
- Version : dépôt à `0.187.0` (package.json, 2026) ; les skills du vault ciblent r186. Installation `npm i three` ; addons via `three/addons/...` ; WebGPU via `three/webgpu` + `three/tsl`.
- Licence MIT. Cloner sans historique : `git clone --depth=1` (historique complet ≈ 2 Go).
- Deux renderers :
  - **WebGLRenderer** : mature, compatible partout, ShaderMaterial GLSL, EffectComposer.
  - **WebGPURenderer** : node materials + TSL, RenderPipeline, compute ; repli automatique WebGL 2 ; `await renderer.init()` obligatoire.
- Boucle : `renderer.setAnimationLoop(fn)` ; temps : `THREE.Timer` (Clock déprécié r183).
- Exemple officiel du README (anim en ms depuis le timestamp passé à la boucle) :
  ```js
  renderer.setAnimationLoop((time) => {
    mesh.rotation.x = time / 2000; mesh.rotation.y = time / 1000;
    renderer.render(scene, camera);
  });
  ```
- Ressources officielles : examples (threejs.org/examples), docs, manual, wiki **Migration Guide**, forum Discourse, Discord.

## Patterns / Code
Écosystème utile pour le motion design :
| Besoin | Outil |
|---|---|
| Scène en React / Remotion | [[React Three Fiber]] + drei, `@remotion/three` |
| Post‑process React (bloom, DOF, grain…) | [[React Postprocessing]] |
| Physique (chutes, collisions, ragdoll) | [[React Three Rapier]] |
| Particules / VFX (feu, étincelles, explosions) | [[three.quarks]] |
| Compression glTF | gltf‑transform, gltfjsx ([[Three.js - Asset pipeline (gltf-transform)]]) |
| Export vidéo | [[Remotion]] → [[FFmpeg]] |

## Pièges à éviter
- Tutos et code IA souvent périmés (Clock, RGBELoader, `examples/jsm`, `sRGBEncoding`) → [[Three.js - Migration r160 à r186]].
- Le temps réel (`setAnimationLoop`, delta) n'est pas reproductible pour un rendu vidéo image par image : piloter par numéro de frame.
- Pas de « render to MP4 » natif : passer par Remotion, ou capture de frames (`preserveDrawingBuffer`) + [[FFmpeg]] (complément).

## Liens
- Skills : [[Three.js Skills - Index]] et toutes les notes `Three.js - …`
- Outils : [[React Three Fiber]], [[React Postprocessing]], [[React Three Rapier]], [[three.quarks]], [[Remotion]], [[Blender]], [[FFmpeg]], [[GSAP]]
- Workflows : [[3D - Scène produit 3D animée pour vidéo]], [[3D - Three.js dans Remotion]], [[3D - Physique et particules pour vidéo]]
- Source : [[mrdoob-three.js]]

## 💎 À retenir
- Le standard de facto de la 3D web ; WebGL pour la robustesse, WebGPU/TSL pour l'avenir.
- Toujours vérifier la release ciblée (r186/r187) avant de copier un exemple.
- En vidéo : Three.js pour la scène, Remotion pour le temps et l'export.
