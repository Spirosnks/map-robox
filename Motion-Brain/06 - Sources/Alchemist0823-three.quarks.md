---
type: source
source: Alchemist0823/three.quarks
url: https://github.com/Alchemist0823/three.quarks
licence: MIT (© 2019 Forrest Sun)
tags: [source, threejs, vfx, particules, r3f, webgpu]
---
# Alchemist0823/three.quarks

> Moteur de particules et de VFX pour Three.js, version 0.18.0 (three 0.187). Monorepo `three.quarks` (core), `quarks.r3f` (React Three Fiber) et `quarks.nodes`. Il s'accompagne d'un éditeur visuel (quarks.art) et d'un import Unity Shuriken.

## Contenu (lu)
- README, README de `quarks.r3f`, CHANGELOG (0.16 → 0.18), `ParticleSystem.ts`, `VFXBatch.ts`, `Gradient.ts`, `webgpu/index.ts`, `QuarksContext.tsx`, ainsi que les démos `muzzleFlashDemo.js` et `explosionDemo.js`.

## Qualité : 4/5
L'API est riche et cohérente : émetteurs, une vingtaine de behaviors, courbes Bézier, bursts, trails, rendu batché. Le support WebGPU est récent. On retire un point pour une doc légère et parfois fausse :
- le README de r3f passe `[Vector4, pos]` à `Gradient`, alors que le constructeur attend des tableaux RGB et alpha séparés ;
- la roadmap affiche WebGPU comme non livré ;
- la démo utilise `RenderMode.LocalSpace`, qui n'existe pas ;
- le Quick Start repose sur `Clock` et `requestAnimationFrame`.

## À quoi ça sert pour nous
Feu, étincelles, explosions, poussière, confettis et traînées dans des plans 3D. L'éditeur permet aussi de faire des effets « dirigés ». Limite majeure pour la vidéo : `Math.random()` non seedé et `update(delta)` temps réel.

## Notes dérivées
[[three.quarks]], [[3D - Physique et particules pour vidéo]]

## 💎 À retenir
Le schéma de base est `BatchedRenderer` + `addSystem` + `scene.add(emitter)` + `update(delta)`. Pour la vidéo, il faut re-simuler depuis 0 jusqu'à la frame avec un pas fixe et un RNG seedé (complément).
