---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-interaction
licence: MIT
tags: [motion, 3d, threejs, raycasting, controls, orbitcontrols, interaction]
---
# Three.js – Interaction et contrôles caméra
> Raycasting (clic, survol, drag sur un plan), contrôles caméra (Orbit, Map, Fly, FirstPerson, PointerLock, Trackball), gizmos `TransformControls`, `DragControls`, sélection rectangle, conversions écran ↔ monde.

## Quand l'utiliser
- Prévisualiser/cadrer une scène avant de figer les mouvements de caméra d'une vidéo (OrbitControls pour trouver le bon angle, puis recopier `camera.position` / `controls.target`).
- Sites 3D interactifs, configurateurs produit.
- Placer un label HTML au‑dessus d'un objet (projection monde → écran).

## Règles clés
- Pointer events (`pointerdown/move/up`) couvrent souris, tactile et stylet.
- NDC relatives au **canvas** : `x = ((clientX - rect.left) / rect.width) * 2 - 1`, `y = -((clientY - rect.top) / rect.height) * 2 + 1`.
- `raycaster.intersectObjects(liste, false)` sur la plus petite liste possible (pas `scene.children` en récursif). Résultats triés du plus proche ; champs `distance, point, face{a,b,c,normal}, uv, normal, instanceId, batchId…`.
- Faces arrière non touchées (sauf `DoubleSide`) ; les meshes **invisibles sont quand même testés** (proxy simplifié possible) ; filtrage par `raycaster.layers.set(1)`.
- `params.Points.threshold` / `params.Line.threshold` (défaut 1, en unités monde).
- **OrbitControls** : `enableDamping = true` (+ `dampingFactor 0.05`) ⇒ `controls.update(delta)` chaque frame ; `minDistance/maxDistance`, `minPolarAngle/maxPolarAngle` (π/2 = s'arrêter à l'horizon), `minAzimuthAngle/maxAzimuthAngle`, `target`, `zoomToCursor`, `autoRotate` + `autoRotateSpeed 2.0` (passer le delta, sinon vitesse dépendante du refresh).
- `update(delta)` requis pour Orbit, Fly, FirstPerson (sans delta → position NaN pour Fly/FirstPerson) ; Trackball : `update()` sans argument.
- **TransformControls** n'est pas un Object3D : `scene.add(tc.getHelper())` ; couper l'orbite pendant le drag via l'événement `dragging-changed` ; snaps `setTranslationSnap(0.5)`, `setRotationSnap(degToRad(15))`, `setScaleSnap(0.25)`.
- API renommées r168 : `controls.object` (ex‑`getObject()`), `dragControls.objects/raycaster`, `connect(el)/disconnect()` (ex‑`activate/deactivate`).
- Raycaster et contrôles sont identiques sous WebGPU ; le raycaster ne voit pas les déplacements faits en shader.

## Patterns / Code
Drag sur le sol :
```js
const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
dom.addEventListener("pointermove", (e) => {
  setPointer(e); raycaster.setFromCamera(pointer, camera);
  if (e.buttons && raycaster.ray.intersectPlane(ground, hit)) mesh.position.copy(hit);
});
```
Monde → écran (ancrer un label DOM) :
```js
const ndc = mesh.getWorldPosition(new THREE.Vector3()).project(camera);
const x = (ndc.x + 1) / 2 * innerWidth, y = (-ndc.y + 1) / 2 * innerHeight; // ndc.z hors [-1,1] = hors near/far
```
Déplacement amorti au clavier (PointerLock) : `velocity.z = MathUtils.damp(velocity.z, 10 * dir, 10, delta); controls.moveForward(velocity.z * delta);`.
Sélection rectangle : `SelectionBox` + `SelectionHelper(renderer, "selectBox")` (styler `.selectBox` en CSS, sinon invisible).

## Pièges à éviter
- `new OrbitControls(camera)` sans élément DOM → aucun input.
- `scene.add(transformControls)` → erreur, gizmo absent.
- `mesh.layers.set(1)` pour le picking → disparaît du rendu.
- `hit.face instanceof THREE.Face3` → Face3 n'existe plus.
- Raycast récursif sur toute la scène à chaque `pointermove` → coûteux (voir `three-mesh-bvh`).

## Liens
- [[Three.js - Fondamentaux]], [[Three.js - React Three Fiber]] (pointer events déclaratifs, `<OrbitControls makeDefault />`), [[Three.js - Performance]]
- Outils : [[Three.js]], [[React Three Fiber]]

## 💎 À retenir
- En motion design, les contrôles servent surtout à **trouver** le cadrage ; ensuite on anime la caméra explicitement (keyframes / [[Easing]]), on ne laisse pas l'utilisateur la piloter.
- OrbitControls + damping ⇒ `update(delta)` à chaque frame.
- Raycaster sur une liste explicite + layers.
