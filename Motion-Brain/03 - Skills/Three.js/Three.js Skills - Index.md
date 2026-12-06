---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills
licence: MIT
tags: [motion, 3d, threejs, index, moc]
---
# Three.js Skills – Index
> Point d'entrée du dossier : 13 skills CloudAI‑X (three r186, R3F 9.8, drei 10.7, gltf‑transform 4.5) réécrites en français et orientées motion design / vidéo, + une antisèche de migration. Compléments : physique ([[React Three Rapier]]), effets React ([[React Postprocessing]]), particules ([[three.quarks]]).

## Quand l'utiliser
- Tu dois produire un plan 3D (packshot, logo, titre, data viz, abstrait) pour une vidéo ou une page web.
- Tu relis du code Three.js généré par une IA (voir d'abord [[Three.js - Migration r160 à r186]]).

## Règles clés — par où commencer
| Besoin | Note |
|---|---|
| Scène, caméra, renderer, boucle, tone mapping | [[Three.js - Fondamentaux]] |
| Formes, texte 3D, instancing, points/lignes | [[Three.js - Géométrie]] |
| PBR, verre, toon, blending, stencil | [[Three.js - Matériaux]] |
| Lumières (unités), ombres, HDR/IBL | [[Three.js - Éclairage et ombres]] |
| Textures, espaces couleur, vidéo, render targets | [[Three.js - Textures]] |
| Keyframes, mixer, skinning, morphs, TSL time | [[Three.js - Animation]] |
| glTF, Draco/meshopt/KTX2, HDR, progression | [[Three.js - Loaders]] |
| Optimiser un glTF (gltf‑transform, gltfjsx) | [[Three.js - Asset pipeline (gltf-transform)]] |
| GLSL, onBeforeCompile, TSL, fresnel, dissolve | [[Three.js - Shaders et TSL]] |
| Bloom, DOF, SSAO, grain, RenderPipeline | [[Three.js - Post-processing]] |
| Raycasting, OrbitControls, gizmos | [[Three.js - Interaction et contrôles]] |
| Mesurer et accélérer, compute particles | [[Three.js - Performance]] |
| React Three Fiber + drei | [[Three.js - React Three Fiber]] |
| Anciennes API → r186 | [[Three.js - Migration r160 à r186]] |

Structure commune des skills d'origine : Quick Start exécutable → sections API → « WebGPU and TSL » → « Common Mistakes » (ancien → correct, avec la raison) → See Also. Le README annonce une vérification contre `three@0.186.1`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `@gltf-transform/cli@4.5.1`, `gltfjsx@6.5.3` (imports, parsing ES module, chunks shader, flags CLI).

## Patterns / Code
Parcours type pour une vidéo 3D :
1. [[Three.js - Fondamentaux]] (tone mapping, DPR) → 2. [[Three.js - Loaders]] + [[Three.js - Asset pipeline (gltf-transform)]] → 3. [[Three.js - Éclairage et ombres]] + [[Three.js - Matériaux]] → 4. [[Three.js - Animation]] → 5. [[Three.js - Post-processing]] / [[React Postprocessing]] → 6. [[3D - Three.js dans Remotion]] pour le rendu image par image.

## Pièges à éviter
- **Contradiction de contexte** : toutes les skills supposent une boucle **temps réel** (`Timer`, `useFrame(delta)`, nœud TSL `time`). En vidéo ([[Remotion]]) c'est l'inverse : le temps doit venir du numéro de frame ; la skill R3F ne le mentionne pas, la skill Remotion l'impose (« `useFrame()` est interdit »).
- Les skills préconisent WebGPU/TSL pour le code neuf ; mais plusieurs helpers drei (Text, ContactShadows…) ne sont pas compatibles WebGPU, et Remotion classe `<ThreeWebGPUCanvas>` comme expérimental → **WebGL reste le choix sûr pour la vidéo**.

## Liens
- Outils : [[Three.js]], [[React Three Fiber]], [[React Three Rapier]], [[React Postprocessing]], [[three.quarks]], [[Remotion]], [[Blender]]
- Workflows : [[3D - Scène produit 3D animée pour vidéo]], [[3D - Three.js dans Remotion]], [[3D - Physique et particules pour vidéo]]
- Sources : [[CloudAI-X-threejs-skills]], [[mrdoob-three.js]]

## 💎 À retenir
- La meilleure source « à jour » sur Three.js r186 de ce vault ; ses sections « Common Mistakes » valent de l'or pour relire du code IA.
- Orientée temps réel/web : pour la vidéo, combiner avec [[3D - Three.js dans Remotion]].
