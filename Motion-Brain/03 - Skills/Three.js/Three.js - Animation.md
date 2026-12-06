---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-animation
licence: MIT
tags: [motion, 3d, threejs, animation, keyframes, mixer, skinning, morph, tsl]
---
# Three.js – Animation (clips, mixer, squelette, morphs, procédural)
> Le système d'animation de Three.js : `AnimationClip` (données) → `AnimationMixer` (lecteur par objet racine) → `AnimationAction` (contrôle d'un clip). Plus l'animation procédurale (`damp`) et l'animation GPU en TSL.

## Quand l'utiliser
- Jouer les animations d'un glTF (perso, objet riggé exporté de [[Blender]]).
- Créer des keyframes en code (position, rotation, couleur, opacité, morph).
- Crossfader des clips (idle → walk), blender par poids, couches additives.
- Animer un mesh au GPU (vagues, pulsations) sans JS par frame.

## Règles clés
- **Trois objets** : Clip = pistes (times + values), aucun état ; Mixer = un par racine animée, atteint tous les descendants ; Action = `mixer.clipAction(clip)` (mis en cache : même clip + même racine ⇒ même action).
- `mixer.update(deltaSecondes)` **obligatoire** chaque frame. Le système est 100 % CPU, identique sous WebGL et WebGPU.
- **Pistes** : `values.length === times.length × valueSize` (1 Number, 3 Vector/Color, 4 Quaternion). Un ratio fractionnaire fait boucler `play()` à l'infini.
- Rotation : `QuaternionKeyframeTrack` (x,y,z,w), **pas** d'Euler.
- Noms de piste : `.position`, `.position[y]`, `.material.opacity` (matériau `transparent: true` requis), `.morphTargetInfluences[smile]`, `Hips.position` (os nommé).
- **Interpolation** : `InterpolateLinear` (défaut), `InterpolateSmooth` (cubique passant par les clés), `InterpolateDiscrete` (step), `InterpolateBezier` avec `track.settings = { inTangents, outTangents }` en points de contrôle **absolus (time, value)**, 2 nombres par clé et par composante.
- **Boucles** : `LoopRepeat, Infinity` (défaut), `LoopOnce` (+ `clampWhenFinished = true` pour tenir la dernière pose), `LoopPingPong, n`.
- `action.timeScale = -1` lit à l'envers ; `action.time = t` pour scrubber ; `action.paused = true` fige.
- **Crossfade** : `idle.crossFadeTo(walk, 0.4, warp)` — 0,4 s est la valeur de la skill ; `warp = true` aligne les durées de cycle pendant le fondu. Équivalent : `walk.reset().fadeIn(0.4).play(); idle.fadeOut(0.4);` (une forme, pas les deux).
- **Additif** : `AnimationUtils.makeClipAdditive(clip)` re‑base chaque piste sur sa frame 0 (respiration par‑dessus une marche).
- **Ordre** : tout contrôle procédural d'un os se fait **après** `mixer.update()`, sinon le clip l'écrase.

## Patterns / Code
Keyframes en code + mixer :
```js
const track = new THREE.NumberKeyframeTrack(".rotation[y]", [0, 2], [0, Math.PI * 2]);
const clip = new THREE.AnimationClip("spin", 2, [track]);   // -1 = durée déduite des pistes
const mixer = new THREE.AnimationMixer(mesh);
const action = mixer.clipAction(clip);
action.setLoop(THREE.LoopOnce, 1); action.clampWhenFinished = true; action.play();
mixer.addEventListener("finished", (e) => console.log(e.action.getClip().name));
renderer.setAnimationLoop(() => { timer.update(); mixer.update(timer.getDelta()); renderer.render(scene, camera); });
```
glTF animé + 2e instance :
```js
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";
const gltf = await new GLTFLoader().loadAsync("model.glb");
const walk = THREE.AnimationClip.findByName(gltf.animations, "Walk");
const m1 = new THREE.AnimationMixer(gltf.scene); m1.clipAction(walk).play();
const copy = SkeletonUtils.clone(gltf.scene);        // PAS gltf.scene.clone() (squelette partagé)
const m2 = new THREE.AnimationMixer(copy); m2.clipAction(walk).play(); // même clip, 2 mixers
```
Blend par poids (vitesse 0 → 5 = idle → run) :
```js
const t = Math.min(speed / 5, 1);
idle.setEffectiveWeight(1 - t); run.setEffectiveWeight(t);
```
Mouvement procédural amorti, indépendant du framerate :
```js
scale = THREE.MathUtils.damp(scale, target, 4, dt); // lambda 4 ; plus haut = plus sec
```
Morph targets : `mesh.morphTargetDictionary["Mouth_Smile"]` → index ; `mesh.morphTargetInfluences[i] = 0..1`. Ajout à la main : `geometry.morphAttributes.position = [attr]` puis `mesh.updateMorphTargets()`. Piste keyframe : `NumberKeyframeTrack(".morphTargetInfluences[raised]", [0,0.5,1], [0,1,0])` — jamais une StringKeyframeTrack.

Utilitaires de clip : `AnimationUtils.subclip(clip, "half", 0, 31, 30)` (garde les clés des frames [0,31) à 30 fps, **ne rééchantillonne pas**), `clip.optimize()`, `clip.validate()`, `clip.resetDuration()` (recalcule la durée, **ne rembobine pas** → c'est `action.reset()`).

Animation GPU (TSL, WebGPURenderer) :
```js
import { positionLocal, time, vec3, oscSine, mix, color } from "three/tsl";
mat.positionNode = positionLocal.add(vec3(0, 0, positionLocal.x.mul(2).sin().mul(time.mul(2).cos()).mul(0.2)));
mat.colorNode = mix(color(0x202030), color(0xffd24a), oscSine()); // oscSine : onde 0→1, période 1 s
```
`time` et `deltaTime` sont des uniforms mis à jour par le renderer ; `oscSine/oscSquare/oscTriangle/oscSawtooth(t)` renvoient 0→1 en 1 s (`oscSine(time.mul(0.5))` = 2 s). Toujours partir de `positionLocal` (porte skinning, morphs, instancing), jamais `positionGeometry`.

## Pièges à éviter
- Fixer un os puis `mixer.update()` → la pose du clip écrase ta valeur.
- `clock.getElapsedTime()` puis `clock.getDelta()` → delta ≈ 0, mixer figé (et Clock est déprécié).
- `model.clone()` d'un modèle skinné → les copies suivent les os de l'original.
- `values` de mauvaise longueur → valeurs fausses ou `play()` qui ne rend jamais la main.
- SkinnedMesh qui sort de sa bounding sphere initiale → culled au bord de l'écran : `skinnedMesh.computeBoundingSphere()` après update, ou `frustumCulled = false`.
- Uniform `uTime` nourri depuis le Timer en TSL → inutile, utiliser le nœud `time`.
- **Vidéo** : en rendu image par image ([[Remotion]]), ne pas appeler `mixer.update(delta)` avec un delta temps réel ; poser `mixer.setTime(frame / fps)` (complément : `AnimationMixer.setTime` existe dans l'API Three.js) ou `action.time = frame / fps` pour un résultat déterministe.

## Liens
- [[Three.js - Fondamentaux]], [[Three.js - Loaders]], [[Three.js - Shaders et TSL]], [[Three.js - React Three Fiber]]
- Principes : [[Easing]], [[Timing et durées]], [[12 principes de l'animation]]
- Outils : [[Three.js]], [[Blender]], [[GSAP]] (alternative pour tweener des propriétés), [[Remotion]]

## 💎 À retenir
- Clip / Mixer / Action ; `mixer.update(dt)` chaque frame ; procédural **après** l'update.
- Crossfade 0,3–0,5 s pour les transitions de cycles ; `LoopOnce + clampWhenFinished` pour les one‑shots d'intro.
- `SkeletonUtils.clone` pour dupliquer un perso ; un mixer par instance, clips partagés.
- Pour la vidéo, piloter le temps de façon absolue (`setTime`) plutôt qu'incrémentale.
