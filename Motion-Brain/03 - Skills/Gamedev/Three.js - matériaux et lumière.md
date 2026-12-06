---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/web-engines/threejs-materials-lighting
licence: Apache-2.0
tags: [motion, threejs, pbr, eclairage, ibl, hdr, tone-mapping, ombres, color-space, web]
---
# Three.js - matériaux et lumière

> La skill `threejs-materials-lighting` (three.js r187) : choisir le bon matériau, poser une lumière key + fill, faire marcher les ombres, l'éclairage HDR (IBL), le tone mapping et les espaces colorimétriques. Indispensable pour qu'un modèle Blender rende « comme dans Blender » sur le web.

## Quand l'utiliser
Mesh noir, délavé, ombres absentes ou pleines d'acné, image assombrie après ajout d'un `EffectComposer`.

## Règles clés
- Diagnostic : remplacer par `MeshNormalMaterial` — si toujours invisible, c'est caméra/échelle/chargement, pas la lumière.
- **`MeshStandardMaterial` par défaut** (PBR glTF) ; `MeshPhysicalMaterial` pour clearcoat/transmission/sheen ; `MeshBasicMaterial` pour l'unlit (UI, sprites, aplats motion design).
- Éclairage physique depuis **r155** : les intensités des vieux tutos sont bien trop faibles. Key `DirectionalLight` ≈ **2 à 3**, fill `HemisphereLight(0xbbddff, 0x443322, 1.0)` ou un environnement.
- Ombres = **3 interrupteurs** : `renderer.shadowMap.enabled`, `light.castShadow`, `mesh.castShadow/receiveShadow` ; `shadow.mapSize` 2048 (défaut 512) ; ajuster la caméra orthographique d'ombre (`CameraHelper`) ; `PCFShadowMap` est doux depuis r182.
- **Textures couleur en sRGB** (`tex.colorSpace = THREE.SRGBColorSpace`), cartes de données (normal, roughness, metalness) **linéaires** ; `GLTFLoader` les tague déjà.
- IBL : `HDRLoader` (ex-`RGBELoader` avant r180), `mapping = EquirectangularReflectionMapping`, `scene.environment = hdr` ; intensité globale via `scene.environmentIntensity`.
- Tone mapping : défaut `NoToneMapping` → choisir une courbe (ex. `ACESFilmicToneMapping`, exposure 1.0) ; **terminer toute chaîne `EffectComposer` par `OutputPass`**.

## Patterns / Code
```js
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(8, 12, 6); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { near: 1, far: 40, left: -15, right: 15, top: 15, bottom: -15 });
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
```
Pour un niveau plus grand que le frustum d'ombre : **déplacer la lumière et sa `target`** avec le sujet (et `scene.add(sun.target)`), plutôt que d'agrandir le frustum.

## Pièges à éviter
- Mesh noir pur : matériau éclairé sans lumière ni environnement.
- Couleurs délavées : texture couleur non sRGB.
- Image sombre/non tonemappée avec post-process : `OutputPass` manquant.
- Acné / ombres flottantes : `shadow.bias` légèrement négatif + `normalBias`.
- **Ombres de point lights** = scène rendue 6 fois → une seule directionnelle qui projette, simuler le reste.
- `material.envMapIntensity` n'affecte que l'`envMap` propre du matériau.

## 💎 À retenir
- Standard material + HDR environment + une key directionnelle à ~2.5.
- sRGB pour la couleur, linéaire pour les données ; `OutputPass` en fin de chaîne.
- Pour du motion design flat : `MeshBasicMaterial` (aucun calcul de lumière, couleurs exactes).

## Liens
[[Three.js]] · [[React Three Fiber]] · [[Three.js - glTF et animation]] · [[Shaders - dissolve, rim, outline et post]] · [[Blender]] · [[Index Gamedev]]
