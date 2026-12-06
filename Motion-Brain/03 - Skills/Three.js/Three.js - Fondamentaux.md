---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-fundamentals
licence: MIT
tags: [motion, 3d, threejs, renderer, camera, scene, timer]
---
# Three.js – Fondamentaux (scène, caméra, renderer, boucle)
> Le squelette de toute scène Three.js r186 : renderer, scène, caméra, boucle d'animation pilotée par `Timer`, transforms, maths et nettoyage. À lire avant toute autre note du dossier [[Three.js Skills - Index]].

## Quand l'utiliser
- Créer une scène from scratch (vanilla, sans React) ou comprendre ce que [[React Three Fiber]] fait à ta place.
- Régler tone mapping / exposition / pixel ratio avant un rendu vidéo.
- Gérer resize, coordonnées, hiérarchie d'objets, dispose.

## Règles clés
- **Cible : three r186** (`three@0.186`). Le dépôt three.js est déjà en `0.187.0` (package.json) : les API ci‑dessous restent valides, mais vérifier le Migration Guide à chaque bump.
- **Boucle** : `renderer.setAnimationLoop(animate)` (pas `requestAnimationFrame`) — obligatoire pour WebXR et pour WebGPU (init async).
- **Temps** : `THREE.Clock` est **déprécié en r183** → `const timer = new THREE.Timer(); timer.connect(document);` puis **`timer.update()` en premier dans chaque frame**, ensuite `getDelta()` / `getElapsed()` (en secondes). `connect(document)` gèle le delta quand l'onglet est caché.
- **Pixel ratio** : `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` — le coût de fill‑rate croît au carré du ratio (3× = 9× de pixels).
- **Tone mapping** : `NoToneMapping` par défaut en vanilla ; options `ACESFilmicToneMapping`, `AgXToneMapping`, `NeutralToneMapping`, + `toneMappingExposure` (1.0). `outputColorSpace` = `SRGBColorSpace` par défaut : ne pas y toucher.
- **Ombres** : `renderer.shadowMap.type = THREE.PCFShadowMap` (défaut, déjà soft). `PCFSoftShadowMap` est **déprécié r182** (warning + fallback PCF).
- **Caméra perspective** : `PerspectiveCamera(fov°, aspect, near, far)` ; après tout changement de fov/aspect/near/far → `camera.updateProjectionMatrix()`.
- **Repère** : main droite, +Y en haut, +Z vers le spectateur ; une caméra sans rotation regarde −Z.
- **Layers** : `obj.layers.enable(1)` (ajoute) ≠ `set(1)` (remplace le masque et retire du layer 0 où vivent caméra et lumières par défaut).
- **Environnement** : `scene.environment` éclaire Standard/Physical (les deux renderers) ; Lambert/Phong seulement en WebGL. Atténuer avec `scene.environmentIntensity`, **pas** `material.envMapIntensity` (qui ne touche que `material.envMap`).
- `preserveDrawingBuffer: true` à la création si tu veux faire des captures (`readPixels` / screenshots de frames).

## Patterns / Code
Squelette minimal (WebGL) :
```js
import * as THREE from "three";
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111318);
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.5, 5);

const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: 0x3a86ff }));
scene.add(cube, new THREE.AmbientLight(0xffffff, 0.4));
const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(3, 4, 5); scene.add(sun);

const timer = new THREE.Timer(); timer.connect(document);
renderer.setAnimationLoop(() => {
  timer.update();                         // 1) toujours en premier
  cube.rotation.y += timer.getDelta();    // 1 rad/s, indépendant du framerate
  renderer.render(scene, camera);
});
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
```
Sans bundler : import map vers `three@0.186.0/build/three.module.js` + clé `three/addons/` → `examples/jsm/`. Pour WebGPU, mapper **les 4 clés** (`three`, `three/webgpu`, `three/tsl`, `three/addons/`).

Hiérarchie et transforms :
- `obj.add(child)` garde la transform **locale** ; `obj.attach(child)` garde la transform **monde** (utile pour « détacher » un objet d'un parent animé sans saut).
- Requêtes monde : `getWorldPosition(v)`, `getWorldQuaternion(q)`, `getWorldDirection(v)` (cible à fournir).
- Objets statiques : `matrixAutoUpdate = false; updateMatrix();` (économise le CPU).

Utilitaires utiles pour l'animation procédurale : `MathUtils.lerp`, `mapLinear`, `smoothstep(x, min, max)`, `clamp`, `damp(current, target, lambda, dt)` (voir [[Three.js - Animation]]), `Quaternion.slerp`, `Vector3.lerp`, `Color.lerp`.
- `Color.setRGB(r,g,b)` est en **linéaire** ; hex et chaînes CSS sont en sRGB. `setRGB(1, 128/255, 0, THREE.SRGBColorSpace)` = `0xff8000`.

WebGPU (même scène) : `import * as THREE from "three/webgpu"`, `await renderer.init()` **avant tout usage** ; fallback auto en WebGL 2 (`forceWebGL: true` pour forcer) ; le canvas WebGPU est transparent par défaut → fixer `scene.background`. Pas de `renderer.capabilities` → `renderer.getMaxAnisotropy()`.

Nettoyage d'un mesh (rien n'est récursif) :
```js
scene.remove(mesh);
mesh.geometry.dispose();
for (const m of [mesh.material].flat()) {
  for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); // material.dispose() ne libère pas les textures
  m.dispose();
}
mesh.dispose();                     // état renderer propre à l'objet seulement
renderer.setAnimationLoop(null); renderer.dispose(); renderer.forceContextLoss();
```

## Pièges à éviter
- `requestAnimationFrame` manuel, `new THREE.Clock()`, `getElapsedTime()` suivi de `getDelta()` (le 2e renvoie ~0).
- `renderer.outputEncoding = sRGBEncoding`, `physicallyCorrectLights`, `useLegacyLights` : API supprimées.
- `<script src="three.min.js">` : builds non‑module supprimés en r161.
- Importer depuis `three/examples/jsm/...` : ne résout pas sous l'import map officielle → `three/addons/...`.
- `scene.background = texture` sans `texture.mapping = EquirectangularReflectionMapping` → quad plat, pas de skybox.
- CubeCamera : cacher le mesh réfléchissant pendant `cubeCamera.update()` sinon il se reflète lui‑même.
- ArrayCamera : viewports en **pixels du drawing buffer** (×DPR) en WebGL, pas en fractions.
- `await renderer.renderAsync()` déprécié r181 → `await renderer.init()` une fois, puis `render()` synchrone.

## Liens
- Outils : [[Three.js]], [[React Three Fiber]], [[Remotion]], [[Blender]]
- Suite : [[Three.js - Géométrie]], [[Three.js - Matériaux]], [[Three.js - Éclairage et ombres]], [[Three.js - Animation]], [[Three.js - Performance]], [[Three.js - Migration r160 à r186]]
- Principes : [[Timing et durées]], [[Easing]]
- Workflow : [[3D - Three.js dans Remotion]]

## 💎 À retenir
- `setAnimationLoop` + `Timer` (update en premier) = la seule boucle correcte en r186.
- Pour la vidéo, le temps **ne doit pas** venir du Timer temps réel mais d'un numéro de frame (`t = frame / fps`) — voir [[3D - Three.js dans Remotion]].
- `layers.enable` jamais `set` ; `scene.environmentIntensity` jamais `envMapIntensity` pour l'IBL global.
- Cap DPR à 2, dispose explicite de géométries + matériaux + textures.
