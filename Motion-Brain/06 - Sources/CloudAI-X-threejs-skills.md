---
type: source
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills
licence: MIT (© 2026 CloudAI-X)
tags: [source, threejs, r3f, webgpu, tsl, skills]
---
# CloudAI-X/threejs-skills

> Pack de 13 skills (format `SKILL.md`) pour agents de code couvrant Three.js **r186** : fondamentaux, animation, matériaux, éclairage/ombres, textures, géométrie, loaders, asset pipeline, shaders/TSL, post-processing, interaction, performance, React Three Fiber. Le README annonce une vérification contre three@0.186.1, fiber 9.8.2, drei 10.7.9, gltf-transform cli 4.5.1 et gltfjsx 6.5.3.

## Contenu (lu)
- Les 13 `SKILL.md` complets et le README.
- Chaque skill contient des règles, des snippets WebGL et WebGPU/TSL, des tableaux d'API obsolètes (Clock → Timer, RGBELoader → HDRLoader, PCFSoftShadowMap → PCFShadowMap, PostProcessing → RenderPipeline…) et des pièges.

## Qualité : 5/5
Récent (r186), précis, version par version, et couvre le double chemin WebGL/WebGPU. C'est la meilleure source du lot pour éviter le code périmé que génèrent les IA. Limite : il est orienté temps réel et interactif, et ne dit rien sur le rendu vidéo image par image (déterminisme, Remotion).

## À quoi ça sert pour nous
C'est la base technique de toutes les notes `Three.js - …`. On s'y réfère avant de copier un tutoriel ancien.

## Notes dérivées
[[Three.js Skills - Index]], [[Three.js - Fondamentaux]], [[Three.js - Animation]], [[Three.js - Matériaux]], [[Three.js - Éclairage et ombres]], [[Three.js - Textures]], [[Three.js - Géométrie]], [[Three.js - Loaders]], [[Three.js - Asset pipeline (gltf-transform)]], [[Three.js - Shaders et TSL]], [[Three.js - Post-processing]], [[Three.js - Interaction et contrôles]], [[Three.js - Performance]], [[Three.js - React Three Fiber]], [[Three.js - Migration r160 à r186]], [[Three.js]], [[React Three Fiber]]

## 💎 À retenir
Il faut cibler r186+ : `Timer`, `HDRLoader`, `PCFShadowMap`, imports `three/addons`, `colorSpace`, `RenderPipeline` en WebGPU. Les warnings « Clock deprecated » viennent de fiber 9.8, pas de notre code.
