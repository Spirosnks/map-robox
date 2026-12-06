---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-geometry
licence: MIT
tags: [motion, 3d, threejs, geometry, text3d, instancing, points, lines]
---
# Three.js – Géométrie (formes, texte 3D, buffers, instancing)
> Construire des formes : primitives, extrusions, tubes, texte 3D, `BufferGeometry` sur mesure, `InstancedMesh` / `BatchedMesh`, nuages de points et lignes.

## Quand l'utiliser
- Titres en **texte 3D extrudé**, logos extrudés depuis un `Shape` SVG‑like.
- Grilles / foules de milliers d'objets (instancing) pour des plans « data viz » ou abstraits.
- Tubes le long d'une courbe (tracés animés), points (galaxies, poussière).

## Règles clés
- Primitives (arguments principaux) : `BoxGeometry(w,h,d, segs…)`, `SphereGeometry(r, 32, 16)` (32×16 suffit hors gros plan), `PlaneGeometry(w,h,ws,hs)`, `CylinderGeometry(rTop,rBot,h,radial)`, `TorusGeometry(r, tube, 16, 100, arc)`, `TorusKnotGeometry(1, 0.4, 100, 16, p=2, q=3)`, `CapsuleGeometry(r, height, capSegs, radialSegs, heightSegs)` (param `length` renommé `height` en r176), polyèdres `Icosahedron/Dodeca/Octa/TetrahedronGeometry(r, detail)`.
- Courbes : `LatheGeometry(profileVec2[], 32)`, `ExtrudeGeometry(shape, { depth, bevelEnabled, bevelThickness, bevelSize, bevelSegments })`, `TubeGeometry(CatmullRomCurve3, 64, 0.2, 8, closed)`.
- **Texte 3D** : `FontLoader` (`.typeface.json`) + `TextGeometry(text, { font, size, depth, curveSegments: 12, bevelEnabled, bevelThickness: 0.03, bevelSize: 0.02 })` puis `geometry.center()`. L'option d'extrusion est **`depth`** (ancien `height` ignoré depuis r163 → extrusion par défaut 50 unités !).
- Les alias `*BufferGeometry` (ex. `BoxBufferGeometry`) n'existent plus ; `mergeBufferGeometries` → `mergeGeometries`.
- Mise à jour de sommets : `attr.setXYZ(i,…)`, `attr.needsUpdate = true`, puis `computeVertexNormals()`, `computeBoundingBox/Sphere()`. Un buffer ne grandit pas après le 1er rendu → allouer le max et `setDrawRange(0, n)` (idéal pour un tracé qui « se dessine »).
- Couleurs Uint8 : `new BufferAttribute(arr, 3, true)` (normalized), sinon 0–255 explosé.
- Index Uint16 : 0–65534.
- **InstancedMesh** : 1 draw call, `setMatrixAt` + `instanceMatrix.needsUpdate = true`, `setColorAt` + `instanceColor.needsUpdate = true` ; après déplacement d'instances → `computeBoundingSphere()` (culling/raycast).
- **BatchedMesh** : géométries différentes, même matériau ; `addInstance(addGeometry(geo))` obligatoire (r166+).
- **Pivot** : `mesh.pivot = new Vector3(1,0,0)` fait tourner/scaler autour d'un point local sans toucher aux sommets.
- WebGPU : Points à 1 px → Sprite + `PointsNodeMaterial` ; `LineLoop` non supporté (répéter le 1er point avec `Line`).

## Patterns / Code
Titre 3D centré :
```js
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
const font = await new FontLoader().loadAsync("fonts/helvetiker_regular.typeface.json");
const geo = new TextGeometry("LAUNCH", { font, size: 1, depth: 0.2, curveSegments: 12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02 });
geo.center();
scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.8, roughness: 0.2 })));
```
Grille instanciée (animable par frame) :
```js
const n = 1000, im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshStandardMaterial(), n);
const d = new THREE.Object3D();
for (let i = 0; i < n; i++) { d.position.set(i % 32 - 16, 0, Math.floor(i / 32) - 16); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
im.instanceMatrix.needsUpdate = true;
```
Tracé qui se dessine (complément, technique classique) : `geometry.setDrawRange(0, Math.floor(progress * count))` sur une `Line`/`TubeGeometry` indexée.
Contours : `EdgesGeometry(geo, 15)` (arêtes dont l'angle ≥ 15°) + `LineSegments` = look « blueprint » ; `WireframeGeometry` = toutes les arêtes.
Morph sur primitive : copier `position.array`, modifier, `geometry.morphAttributes.position = [attr]` **avant** de créer le mesh (sinon `updateMorphTargets()`).
Utilitaires : `BufferGeometryUtils.mergeGeometries([a,b], true)` (mêmes attributs, tous indexés ou non), `mergeVertices`, `geometry.computeTangents()` (index + position + normal + uv), MikkTSpace pour les normal maps glTF.

## Pièges à éviter
- `TextGeometry({ height })` → extrusion 50 unités ; utiliser `depth`.
- `InstancedBufferGeometry.copy()` remet `instanceCount` à undefined → rien ne s'affiche ; le réassigner.
- `computeTangents` n'existe pas dans BufferGeometryUtils (méthode de la géométrie).
- `linewidth` ignoré (1 px) → `Line2` ([[Three.js - Matériaux]]).
- Déplacer des sommets en shader → la bounding sphere CPU ne suit pas ; `frustumCulled = false` sur ce mesh uniquement.

## Liens
- [[Three.js - Fondamentaux]], [[Three.js - Matériaux]], [[Three.js - Performance]], [[Three.js - Shaders et TSL]], [[Three.js - Animation]]
- Principes : [[Typographie animée]]
- Outils : [[Three.js]], [[React Three Fiber]] (drei `<Text>` vérifié par la skill ; `<Text3D>` existe aussi dans drei — complément, non couvert), [[Blender]]

## 💎 À retenir
- Texte 3D = `TextGeometry` avec **`depth`** + `center()` ; pour du texte plat net, préférer SDF (drei `<Text>`).
- Beaucoup d'objets identiques = `InstancedMesh` (1 draw call) ; formes variées = `BatchedMesh`.
- Animation de « tracé » = `setDrawRange` ; animation de forme = morph targets.
