---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-loaders
licence: MIT
tags: [motion, 3d, threejs, gltf, draco, meshopt, ktx2, hdr, loaders]
---
# Three.js – Loaders (glTF, compression, HDR, progression)
> Charger modèles, textures et environnements : glTF/GLB avec Draco, meshopt et KTX2, autres formats (OBJ, FBX, STL, PLY, USD), HDR/EXR, progression, cache, clonage et libération.

## Quand l'utiliser
- Importer un modèle exporté de [[Blender]] (glTF/GLB = format de référence web).
- Afficher une barre de chargement / attendre que tout soit prêt avant de démarrer un rendu vidéo.
- Instancier plusieurs fois un personnage animé.

## Règles clés
- `loader.loadAsync(url)` partout (promesse native, rejette en cas d'erreur) — pas de `new Promise` maison.
- `LoadingManager` coordonne plusieurs loaders : `onStart`, `onProgress(url, loaded, total)`, `onLoad`, `onError` ; `manager.abort()` annule les requêtes FileLoader (modèles, HDR, EXR, KTX2), pas les images (TextureLoader).
- **glTF compressé** : brancher **chaque** décodeur que le pipeline peut produire :
  - Draco → `setDRACOLoader(new DRACOLoader())`
  - meshopt → `setMeshoptDecoder(MeshoptDecoder)` (sinon échec)
  - KTX2 → `setKTX2Loader(new KTX2Loader().detectSupport(renderer))`
  Les décodeurs se chargent depuis le paquet three par défaut ; `setDecoderPath/setTranscoderPath` seulement si auto‑hébergés **et épinglés à la même release**.
- Le résultat glTF : `scene`, `animations`, `cameras`, `asset`, `userData`.
- Les matériaux PBR glTF sont **noirs sans lumière ni environnement** → `scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture` (setup minimal).
- FBX souvent en centimètres → `scale.setScalar(0.01)`.
- PLY : attributs `double` en Float64 non uploadables → convertir en `Float32BufferAttribute`.
- `USDLoader` lit USD/USDA/USDC/USDZ (`USDZLoader` déprécié r179).
- Gaussian splats (`SPLATLoader`, `SPZLoader`, `KSPLATLoader`, `GaussianSplatPLYLoader` + `GaussianSplat`) : **WebGPURenderer uniquement**.
- `THREE.Cache.enabled = true` pour servir les URL répétées depuis la mémoire.

## Patterns / Code
Chargeur glTF « tout terrain » :
```js
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
const gltfLoader = new GLTFLoader()
  .setDRACOLoader(new DRACOLoader())
  .setMeshoptDecoder(MeshoptDecoder)
  .setKTX2Loader(new KTX2Loader().detectSupport(renderer)); // un seul KTX2Loader pour toute l'app
```
Chargement parallèle + attente globale :
```js
const [model, env, color] = await Promise.all([
  gltfLoader.loadAsync("model.glb"),
  new HDRLoader().loadAsync("studio.hdr"),
  new THREE.TextureLoader().loadAsync("color.jpg"),
]);
env.mapping = THREE.EquirectangularReflectionMapping; scene.environment = env;
color.colorSpace = THREE.SRGBColorSpace;
```
Centrer et normaliser un modèle dans une boîte unité :
```js
const box = new THREE.Box3().setFromObject(model);
const center = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
const s = 1 / Math.max(size.x, size.y, size.z);
model.scale.setScalar(s); model.position.copy(center).multiplyScalar(-s);
```
Ombres sur tout le modèle : `model.traverse(c => { if (c.isMesh) { c.castShadow = c.receiveShadow = true; } })`.
Autres : `parseAsync(arrayBuffer, "")` pour un fichier déjà en mémoire ; Blob URL ; `setPath` / `setResourcePath` ; `manager.setURLModifier()` pour réécrire vers un CDN ; timeout via `setTimeout(() => manager.abort(), 30000)`.
Libérer un glTF : `traverse` → `geometry.dispose()`, textures de chaque matériau, `material.dispose()`, `child.dispose()`.

## Pièges à éviter
- `RGBELoader` → `HDRLoader` (r180) ; imports `three/examples/jsm` → `three/addons`.
- `gltf.scene.clone()` sur un perso skinné → squelette partagé ; `SkeletonUtils.clone`.
- `child.material.envMapIntensity` pour baisser l'IBL → `scene.environmentIntensity`.
- `ktx2Loader.detectSupport` avant `await renderer.init()` en WebGPU → throw.
- `dracoLoader.setDecoderConfig({type:"js"})` déprécié r185.
- `gltf.scene.dispose()` ne libère rien de récursif.

## Liens
- [[Three.js - Asset pipeline (gltf-transform)]], [[Three.js - Textures]], [[Three.js - Animation]], [[Three.js - React Three Fiber]] (`useGLTF`)
- Outils : [[Three.js]], [[Blender]]

## 💎 À retenir
- `loadAsync` + `Promise.all` + `LoadingManager` : tout est prêt avant la première frame (crucial pour un rendu vidéo sans pop‑in).
- Brancher Draco + meshopt + KTX2 une fois pour toutes ; un seul KTX2Loader.
- Un glTF PBR a besoin d'un environnement (RoomEnvironment ou HDR) pour ne pas être noir.
