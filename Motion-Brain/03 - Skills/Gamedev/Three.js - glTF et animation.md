---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/web-engines/threejs-gltf-loading
licence: Apache-2.0
tags: [motion, threejs, gltf, glb, animationmixer, crossfade, draco, meshopt, ktx2, blender-export, web]
---
# Three.js - glTF et animation

> Les skills `threejs-gltf-loading` et `threejs-scene-setup` (three.js **r187**) : charger un `.glb` (exporté de Blender), le cadrer, jouer et **cross-fader** ses clips avec `AnimationMixer`, compresser (DRACO, Meshopt, KTX2), et piloter la boucle avec `THREE.Timer`. C'est le pont **Blender → web** pour du motion 3D interactif.

## Quand l'utiliser
- Animation 3D web (landing, scroll-story, configurateur) à partir de modèles/clips Blender.
- Modèle invisible ou minuscule, décodeurs en 404, clips qui ne jouent pas, clones qui partagent un squelette.

## Règles clés
- **glTF/GLB par défaut** (OBJ n'a ni graphe ni animation ; FBX est lourd à parser dans un navigateur). Unités glTF = **mètres**.
- Inspecter d'abord : `npx @gltf-transform/cli inspect model.glb` (extensions de compression, clips, tailles de textures).
- **Un `AnimationMixer` par racine animée** ; `mixer.update(secondes)` chaque frame.
- Boucle : `renderer.setAnimationLoop` + **`THREE.Timer`** (`Clock` déprécié depuis r183), **delta clampé** `Math.min(Math.max(dt, 0), 0.1)` ; `timer.connect(document)` évite un énorme delta après un onglet masqué.
- `setPixelRatio(Math.min(devicePixelRatio, 1.5))` comme budget de départ.
- Depuis **r185**, `DRACOLoader` et `KTX2Loader` trouvent leurs décodeurs intégrés (`DRACO_GLTF_CONFIG`).
- AnimationAction : `setLoop(THREE.LoopOnce)` + `clampWhenFinished = true` pour tenir la pose finale ; `timeScale` pour la vitesse ; `weight` pour mélanger ; event `finished` sur le mixer.

## Patterns / Code
```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const gltf = await new GLTFLoader().loadAsync('assets/robot.glb');
scene.add(gltf.scene);
const timer = new THREE.Timer(); timer.connect(document);
const mixer = new THREE.AnimationMixer(gltf.scene);
const actions = Object.fromEntries(gltf.animations.map(c => [c.name, mixer.clipAction(c)]));
let current = actions.Idle; current.play();

function transitionTo(name, duration = 0.3) {       // cross-fade 0.3 s par défaut
  const next = actions[name];
  if (!next || next === current) return;
  next.reset().play();
  current.crossFadeTo(next, duration, false);
  current = next;
}
renderer.setAnimationLoop(() => {
  timer.update();
  mixer.update(Math.min(timer.getDelta(), 0.1));    // secondes
  renderer.render(scene, camera);
});
```
Optimiser **sans casser les noms** utilisés par le code :
```bash
npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp \
  --texture-size 1024 --flatten false --join-named false --instance false
```
Clones animés : `SkeletonUtils.clone(gltf.scene)` + **un mixer par clone** (les clips se partagent) ; objets statiques massifs : `InstancedMesh`.

### Hygiène d'export Blender → glTF
- **Apply All Transforms** avant export ; une racine propre sans transform ; noms explicites (nœuds et clips) ; travailler en **mètres** ; préférer `.glb`.

## Pièges à éviter
- Rien ne s'affiche : matériaux PBR sans lumière/environnement, ou échelle ×100 (export en cm) → logger la bbox.
- Animation figée : `mixer.update` absent, reçoit des **millisecondes**, ou `play()` jamais appelé.
- `gltf-transform optimize` par défaut **aplatit, fusionne et instancie** (≥ 5 copies) → les nœuds nommés (`Wheel_FL`, portes) disparaissent.
- Ajouter deux fois le même objet le **déplace** (un seul parent).
- `.clone()` simple d'un skinned mesh partage le squelette.
- `KTX2Loader.detectSupport` avant `await renderer.init()` en WebGPU.

## 💎 À retenir
- Blender : apply transforms + mètres + noms → GLB.
- Un mixer par racine, delta en secondes clampé à 0.1, `Timer` au lieu de `Clock`.
- Cross-fade : `next.reset().play(); current.crossFadeTo(next, 0.3, false)`.
- `optimize` avec `--flatten false --join-named false --instance false` dès que le code anime des sous-parties.

## Liens
[[Three.js]] · [[React Three Fiber]] · [[Three.js - matériaux et lumière]] · [[Blender]] · [[Blender - Export glTF animé pour le web]] · [[Index Gamedev]]
