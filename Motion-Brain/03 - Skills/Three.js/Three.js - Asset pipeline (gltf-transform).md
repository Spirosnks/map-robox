---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-asset-pipeline
licence: MIT
tags: [motion, 3d, threejs, gltf, gltf-transform, draco, meshopt, ktx2, gltfjsx]
---
# Three.js – Asset pipeline (gltf-transform, gltfjsx)
> Alléger un glTF avant de le charger : inspecter, valider, compresser (Draco / meshopt / quantize), recompresser les textures (KTX2 / WebP / AVIF), réduire les draw calls, puis brancher le bon loader. `gltfjsx` transforme un modèle en composant React.

## Quand l'utiliser
- Un export [[Blender]] de 40 Mo qui doit charger vite dans un player web ou une prévisualisation [[Remotion]].
- Modèle avec trop de draw calls (centaines de meshes) ou trop de triangles.
- Projet [[React Three Fiber]] : générer un composant JSX éditable.

## Règles clés
- **Mesurer d'abord** : `npx @gltf-transform/cli inspect model.glb` (tables scenes/meshes/materials/textures/animations) avant et après. `validate` = validateur officiel, code de sortie ≠ 0 si erreurs (CI).
- `extensionsRequired` = contrat runtime : `KHR_draco_mesh_compression` → DRACOLoader ; `EXT_meshopt_compression` → MeshoptDecoder ; `KHR_texture_basisu` → KTX2Loader. `KHR_mesh_quantization`, `EXT_mesh_gpu_instancing`, `EXT_texture_webp/avif` → rien à brancher.
- `optimize` enchaîne dedup, instance, palette, flatten, join, weld, simplify, resample, prune, sparse, puis textures, puis compression géométrie **en dernier**. Sans flag : meshopt + recompression dans le format d'origine.
- Flags : `--compress draco|meshopt|quantize` (défaut meshopt) ; `--texture-compress ktx2|webp|avif` ; `--texture-size 2048` (défaut) ; `--simplify`, `--simplify-ratio` (0 par défaut), `--simplify-error` (0.0001) ; `--instance-min` (5) ; `--join` exige `--flatten` ; booléens explicites (`--simplify false`).
- **Choisir le codec géométrie par modèle** :
  - Draco : triangles seulement (pas animation/morphs/points/lignes).
  - meshopt : géométrie + morphs + **pistes d'animation**, décodage très rapide ; + gzip/brotli au transport.
  - quantize : attributs 8/16 bits, aucun décodeur.
- **Textures** : KTX2 (ETC1S couleur, plus petit ; UASTC normal/ORM, plus propre) = économise la **VRAM** ; WebP/AVIF = économise le **téléchargement** mais 4–8× plus en VRAM une fois décompressé. KTX2 demande l'outil `ktx` (KTX‑Software ≥ 4.4.0).
- `optimize --texture-compress ktx2` fait le split auto (UASTC pour normal/occlusion/metallic‑roughness, ETC1S sinon).
- **Ordre** : `draco`/`meshopt`/`optimize` toujours en dernier — toute autre commande décode la géométrie compressée et la réécrit non compressée.
- `weld` avant `simplify` et `meshopt`. `join` gonfle les sommets si un mesh est très réutilisé → `instance`. `instance` saute les fichiers **animés**.

## Patterns / Code
```bash
npx @gltf-transform/cli inspect model.glb
npx @gltf-transform/cli optimize model.glb model.opt.glb --compress draco --texture-compress webp --texture-size 2048
npx @gltf-transform/cli optimize model.glb model.opt.glb --texture-compress ktx2 --simplify false   # VRAM, tous les triangles
npx @gltf-transform/cli meshopt model.glb out.glb --level high && npx @gltf-transform/cli gzip out.glb
npx gltfjsx model.glb --transform   # Model.jsx + model-transformed.glb (Draco, WebP ≤ 1024 px, normal maps JPEG)
```
Script Node (SDK) : `NodeIO().registerExtensions(ALL_EXTENSIONS)` + dépendances `draco3d.decoder/encoder`, puis `document.transform(dedup(), weld(), prune(), draco({ method: "edgebreaker", quantizePosition: 14 }))` — enregistrer **toutes** les extensions sinon fichier invalide.

## Pièges à éviter
- `--compress ktx2` (n'existe pas) → `--texture-compress ktx2`.
- Faire `webp` après `draco` → géométrie décompressée.
- Oublier le décodeur côté runtime → erreurs explicites : « No DRACOLoader instance provided », « setMeshoptDecoder must be called… », « setKTX2Loader must be called… », « Missing initialization with `.detectSupport( renderer )` ».
- `dequantize` inutile : GLTFLoader lit le quantifié nativement.

## Liens
- [[Three.js - Loaders]], [[Three.js - Performance]], [[Three.js - React Three Fiber]]
- Outils : [[Three.js]], [[Blender]], [[React Three Fiber]]
- Workflow : [[3D - Scène produit 3D animée pour vidéo]]

## 💎 À retenir
- Pour un modèle **animé** : meshopt (compresse aussi les animations). Pour un modèle statique lourd : Draco + KTX2.
- Compression géométrie toujours en dernière étape.
- `gltfjsx --transform` = le raccourci R3F (composant + asset optimisé en une commande).
