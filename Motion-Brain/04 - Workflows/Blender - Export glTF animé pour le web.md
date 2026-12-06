---
type: workflow
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/web-engines/threejs-gltf-loading
licence: Apache-2.0
tags: [motion, blender, gltf, glb, threejs, r3f, web, animation, export, optimisation]
---
# Blender - Export glTF animé pour le web

> Recette pour faire passer un objet ou personnage animé de Blender à une page web ([[Three.js]] / [[React Three Fiber]]) sans perdre l'échelle, les noms ni les clips : préparation dans Blender, export GLB, inspection et optimisation `gltf-transform`, lecture avec `AnimationMixer`.

## Quand l'utiliser
Hero 3D animé d'une landing page, scroll-story, configurateur, motion design interactif.

## Règles clés
- **Mètres**, **transforms appliqués**, **une racine propre sans transform**, **noms explicites** (nœuds et actions = noms des clips côté web).
- **GLB** (un seul fichier) par défaut.
- Ne jamais aplatir/fusionner les nœuds que le code anime.

## Patterns / Code
1. **Blender** : `Ctrl+A` > *All Transforms* sur les objets (pas sur un personnage déjà skinné sans précaution, complément) ; vérifier l'unité de scène en mètres ; renommer les actions (`Idle`, `Walk`, `Open`) ; pousser chaque action dans une piste NLA ou la garder comme action (complément : l'exporteur glTF peut exporter toutes les actions, option *Animation > Mode*, à vérifier selon la version).
2. **Exporter** : File > Export > glTF 2.0 (`.glb`), inclure animations, appliquer les modificateurs ; Y-up par défaut côté glTF (Blender convertit depuis Z-up).
3. **Inspecter** :
   ```bash
   npx @gltf-transform/cli inspect model.glb     # extensions, clips, tailles de textures
   npx @gltf-transform/cli validate model.glb
   ```
4. **Optimiser sans casser les noms** :
   ```bash
   npx @gltf-transform/cli optimize model.glb out.glb --compress meshopt \
     --texture-compress webp --texture-size 1024 --flatten false --join-named false --instance false
   ```
5. **Charger** (r187) : `GLTFLoader` + `setMeshoptDecoder(MeshoptDecoder)` (et DRACO/KTX2 si présents) ; logger la bbox (`Box3().setFromObject`) et `gltf.animations.map(c => c.name)`.
6. **Jouer** : un `AnimationMixer` par racine, `mixer.update(dt)` en **secondes**, delta clampé à 0.1, `THREE.Timer` ; transitions par `crossFadeTo(next, 0.3, false)` après `next.reset().play()`. Code complet : [[Three.js - glTF et animation]].
7. **Éclairer** : HDR environment + key directionnelle ~2.5, tone mapping ACES, `OutputPass` en fin de post-process ([[Three.js - matériaux et lumière]]).

## Pièges à éviter
- Modèle invisible : pas de lumière/environnement, ou échelle ×100 (export en cm).
- `optimize` par défaut : flatten + join + instancing (≥ 5 copies) → nœuds nommés introuvables.
- Clips figés : `mixer.update` reçoit des millisecondes.
- Plusieurs exemplaires d'un perso skinné : `SkeletonUtils.clone` + un mixer par clone.
- Sous-parties animées par le code dont le pivot est mauvais : ré-exporter avec transforms appliqués ou re-parenter sous un `Object3D` propre.

## 💎 À retenir
- Blender propre (mètres, transforms, noms) → GLB → `inspect`/`validate` → `optimize` avec les 3 flags `false` → `AnimationMixer` en secondes.

## Liens
[[Blender]] · [[Three.js]] · [[React Three Fiber]] · [[Three.js - glTF et animation]] · [[Three.js - matériaux et lumière]] · [[Assets - direction artistique et pipeline 3D]] · [[Index Gamedev]]
