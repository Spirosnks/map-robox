---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-materials
licence: MIT
tags: [motion, 3d, threejs, materials, pbr, glass, toon, blending]
---
# Three.js – Matériaux (PBR, verre, toon, blending, stencil)
> Choisir et régler le bon matériau : du `MeshBasicMaterial` non éclairé au `MeshPhysicalMaterial` (verre, clearcoat, iridescence), plus les propriétés communes (transparence, blending, stencil) et les équivalents node/TSL.

## Quand l'utiliser
- Donner un look « produit » (plastique, métal, verre, peinture laquée) à un objet 3D.
- Styles graphiques : cel‑shading (toon), matcap, normal‑material pour un rendu illustratif.
- Masques (stencil), blending additif pour lueurs, lignes épaisses.

## Règles clés
| Matériau | Usage | Éclairage |
|---|---|---|
| MeshBasicMaterial | couleur/texture non éclairée, UI, wireframe | aucun |
| MeshLambertMaterial | mat diffus | diffus |
| MeshPhongMaterial | plastique brillant pas cher | diffus + spéculaire |
| MeshStandardMaterial | **PBR metal/rough, choix par défaut** | PBR |
| MeshPhysicalMaterial | PBR + clearcoat, transmission, sheen, iridescence, anisotropy, dispersion | PBR |
| MeshToonMaterial | cel‑shading | paliers |
| MeshMatcapMaterial | éclairage « cuit » dans une matcap, pas de lumières | baked |
| ShadowMaterial | sol transparent qui ne montre que les ombres reçues | ombres |

- Ordre de coût : Basic < Lambert < Phong < Standard < Physical.
- **Espace couleur** : maps de couleur (`map`, `emissiveMap`, `specularMap`, sheen/specular color, matcap LDR, canvas/vidéo) → `texture.colorSpace = THREE.SRGBColorSpace`. Maps scalaires (normal, bump, displacement, roughness, metalness, ao, alpha, gradientMap) → laisser `NoColorSpace`.
- **Standard** : `roughness` 0 = miroir, 1 = diffus ; `metalness` 0 = diélectrique, 1 = métal. Les maps multiplient le scalaire → garder `metalness: 1` quand on fournit une metalnessMap. Texture ORM glTF : AO = R, roughness = G, metalness = B.
- **Physical (valeurs de la skill)** : clearcoat 1 / clearcoatRoughness 0.1 (peinture auto) ; verre = `transmission 1, roughness 0, metalness 0, thickness 0.5, ior 1.5` ; `ior` 1→2.333 ; `attenuationDistance` (∞ par défaut) + `attenuationColor` ; sheen (tissu) ; iridescence 1, `iridescenceIOR 1.3`, `iridescenceThicknessRange [100, 400]` nm (bulle, film d'huile).
- La transmission réfracte les objets **opaques** et le background derrière ; `scene.environment` ajoute les reflets.
- **Recompile** (`material.needsUpdate = true`) après changement de : `transparent`, `side`, `blending`, `flatShading`, `vertexColors`, `dithering`, `premultipliedAlpha`, `alphaHash`, ajout/retrait d'une map. Couleur, roughness, opacity… = uniforms, pas de recompile.
- `toneMapped: false` : couleur exacte (overlays UI) — et indispensable pour faire « briller » au‑delà de 1 avec le bloom de [[React Postprocessing]].
- `dithering: true` réduit le banding des dégradés (utile en vidéo compressée, voir [[FFmpeg]]).

## Patterns / Code
Produit laqué + verre :
```js
const paint = new THREE.MeshPhysicalMaterial({ color: 0xb01020, metalness: 0.6, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1 });
const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: 0.5, ior: 1.5 });
```
Toon 2 paliers :
```js
const g = new THREE.DataTexture(new Uint8Array([120, 200]), 2, 1, THREE.RedFormat);
g.minFilter = g.magFilter = THREE.NearestFilter; g.needsUpdate = true; // Nearest = paliers nets
const toon = new THREE.MeshToonMaterial({ color: 0x00ff00, gradientMap: g });
```
Blending multiply/subtract : `material.blending = THREE.MultiplyBlending; material.premultipliedAlpha = true;` (sinon erreur et aucun blend).
Stencil (masque, ex. « fenêtre » sur une autre scène) : renderer créé avec `{ stencil: true }` ; masque `colorWrite:false, depthWrite:false, stencilWrite:true, stencilRef:1, stencilZPass: ReplaceStencilOp` ; contenu `stencilWrite:true, stencilRef:1, stencilFunc: EqualStencilFunc` ; `renderOrder` du masque plus bas.
Matériaux multiples : `BoxGeometry` a 6 groupes (+x, −x, +y, −y, +z, −z) → tableau de 6 matériaux. Groupes custom : `geometry.addGroup(start, count, index)` (indexé = nb d'indices, BoxGeometry = 36).
Lignes : WebGL/WebGPU dessinent **toujours 1 px** ; pour l'épaisseur → `Line2 + LineGeometry + LineMaterial({ linewidth })` de `three/addons/lines/` (version WebGPU : `three/addons/lines/webgpu/Line2.js` + `Line2NodeMaterial`). `LineDashedMaterial` exige `line.computeLineDistances()`.
Points : `PointsMaterial.size` en px, atténué par la profondeur si `sizeAttenuation` ; en WebGPU les Points font 1 px → `Sprite` + `PointsNodeMaterial({ positionNode: instancedBufferAttribute(...) })` et `sprite.count = n`.

Node materials (WebGPU) : `MeshBasicNodeMaterial` (unlit) ; `MeshStandardNodeMaterial` (lit — noir sans lumière) ; slots `colorNode`, `roughnessNode`, `positionNode`, `emissiveNode`… Import depuis `three/webgpu`, fonctions depuis `three/tsl` (`three/nodes` n'existe pas).

## Pièges à éviter
- Matériau lit sans lumière ni environnement → objet noir (cas n°1 des « mon modèle est noir »).
- `map.encoding = sRGBEncoding` → supprimé, ne fait rien ; c'est `colorSpace`.
- `material.envMapIntensity` pour baisser l'IBL global → c'est `scene.environmentIntensity`.
- `new RGBELoader()` → renommé `HDRLoader` (r180).
- `stencilMask` n'existe pas → `stencilFuncMask` / `stencilWriteMask`.
- `glslVersion: GLSL3` sur un ShaderMaterial casse `gl_FragColor` ; ShaderMaterial/RawShaderMaterial/`onBeforeCompile` n'existent pas sous WebGPU (voir [[Three.js - Shaders et TSL]]).
- Transparence empilée : tri par objet, ordre faux entre objets qui s'intersectent ; préférer `alphaTest` (reste opaque) pour les découpes.
- `aoMap` n'a **pas** besoin de `uv2` : elle lit `uv` (channel 0) ; un dépliage séparé va dans `uv1` + `aoMap.channel = 1`.

## Liens
- [[Three.js - Textures]], [[Three.js - Éclairage et ombres]], [[Three.js - Shaders et TSL]], [[Three.js - Post-processing]]
- Outils : [[Three.js]], [[React Three Fiber]], [[React Postprocessing]], [[Blender]] (export PBR glTF)
- Workflow : [[3D - Scène produit 3D animée pour vidéo]]

## 💎 À retenir
- Standard par défaut, Physical pour verre/laque/iridescence ; tout matériau lit exige lumières ou `scene.environment`.
- sRGB pour les maps couleur, rien pour les maps de données.
- Glow/bloom : `emissive` + `emissiveIntensity > 1` + `toneMapped: false`.
- Partager les instances de matériaux ; éviter de basculer les réglages « compilés » pendant l'animation (stall de compilation).
