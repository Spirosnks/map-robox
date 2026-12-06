---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-lighting
licence: MIT
tags: [motion, 3d, threejs, lighting, shadows, hdr, ibl, three-point]
---
# Three.js – Éclairage et ombres (unités physiques, IBL, ombres)
> Types de lumières et leurs **unités** (candela, nits, multiplicateurs), réglage des ombres, éclairage HDR (IBL), light probes et coût en perf. C'est ce qui fait passer une scène de « démo » à « plan produit ».

## Quand l'utiliser
- Éclairer un produit / un logo 3D (setup 3 points, studio HDR).
- Corriger l'acné d'ombre, des ombres floues ou coupées.
- Animer des lumières (balayage, pulsation) dans un plan.

## Règles clés
| Lumière | Ombres | Intensité | Notes |
|---|---|---|---|
| AmbientLight | non | multiplicateur | remplissage plat |
| HemisphereLight | non | multiplicateur | ciel (haut) / sol (bas) |
| DirectionalLight | oui | multiplicateur | rayons parallèles (soleil), vise sa `target` |
| SunLight (addon) | oui, cascadées | multiplicateur | frustum d'ombre ajusté automatiquement |
| PointLight | oui (6 faces) | **candela** | décroissance 1/d² (`decay` 2) |
| SpotLight | oui | **candela** | cône, 1/d² |
| RectAreaLight | non | **nits** | Standard/Physical uniquement |
| LightProbe | non | multiplicateur | harmoniques sphériques |

- **Unités physiques toujours actives** : Point/Spot en candela ; 1 cd à 5 m = 1/25 → valeurs utiles **dans les centaines** (docs officielles : 80 à 1000). `light.power` = lumens (ex. ampoule 800 lm). `distance` = coupure douce (0 = infini).
- Spot : `angle` = demi‑angle en rad (max π/2), `penumbra` 0→1 adoucit le bord.
- **Ombres = 3 interrupteurs** : `renderer.shadowMap.enabled`, `light.castShadow`, `mesh.castShadow / receiveShadow`.
- Types : `PCFShadowMap` (défaut, soft), `VSMShadowMap` (flou de la map, `shadow.blurSamples` 8 ; tout receveur devient aussi émetteur ; pas pour PointLight), `BasicShadowMap` (dur). `shadow.radius > 1` élargit le filtre PCF/VSM.
- **Directionnelle** : resserrer `shadow.camera.left/right/top/bottom` (ex. ±10), `near` 0.5, `far` 50 puis `updateProjectionMatrix()` ; `mapSize` puissance de 2 (2048) ; défaut 512².
- **Acné** : `shadow.normalBias = 0.02`, `shadow.bias = -0.0001` (commencer petit). `shadow.intensity = 0.7` éclaircit les ombres sans lumière de remplissage.
- Spot/Point : la caméra d'ombre est **recalculée** à chaque passe (fov spot = 2 × angle × `shadow.focus`, far = `distance`) → régler via `angle`, `shadow.focus` (ex. 0.9), `distance`.
- **IBL** : HDR équirect → `hdr.mapping = EquirectangularReflectionMapping; scene.environment = hdr;` — les deux renderers préfiltrent eux‑mêmes (pas de PMREM manuel). Réglages : `environmentIntensity`, `environmentRotation`, `backgroundBlurriness` (0–1), `backgroundIntensity`, `backgroundRotation`.
- PMREMGenerator seulement pour un environnement **généré** : `pmrem.fromScene(new RoomEnvironment(), 0.04)`.

## Patterns / Code
Trois points (valeurs de la skill, directionnelles) :
```js
const key  = new THREE.DirectionalLight(0xffffff, 2);   key.position.set(5, 6, 4);
const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(-5, 3, 5);
const rim  = new THREE.DirectionalLight(0xffffff, 1);   rim.position.set(-4, 5, -6);
scene.add(key, fill, rim);   // ratio key:fill = 4:1 → contraste « produit »
```
Lumière de fenêtre douce (RectArea, WebGL) :
```js
RectAreaLightUniformsLib.init(); // une fois (WebGPU : THREE.RectAreaLightNode.setLTC(RectAreaLightTexturesLib.init()))
const win = new THREE.RectAreaLight(0xffffff, 5, 4, 10); win.position.set(-5, 5, 0); win.lookAt(0, 0, 0);
```
Ombre de contact factice (1 quad, marche partout) : canvas 128 px avec dégradé radial `rgba(0,0,0,0.6)` → transparent, `CanvasTexture` (sRGB), plan `MeshBasicMaterial({ transparent: true, depthWrite: false })` posé à y = 0.001. Version silhouette : rendu depth par dessous + blur (exemple officiel `webgl_shadow_contact`) — c'est ce que fait `<ContactShadows>` de drei ([[Three.js - React Three Fiber]]).
Animer une lumière :
```js
const t = timer.getElapsed();
lamp.position.set(Math.cos(t) * 4, 3, Math.sin(t) * 4);
lamp.intensity = 100 + Math.sin(t * 2) * 30; // allumer/éteindre via intensity, pas via add/remove
```
Scène statique : `light.shadow.autoUpdate = false; light.shadow.needsUpdate = true;` (re‑flagger après un mouvement).
WebGPU : `material.lightsNode = lights([keyLight])` = matériau éclairé par une seule lumière ; `renderer.lighting = new ClusteredLighting()` pour beaucoup de point lights ; SunLight à enregistrer via `renderer.library.addLight(SunLightNode, SunLight)` ; ombres colorées avec `renderer.shadowMap.transmitted = true`.

## Pièges à éviter
- `new PointLight(0xffffff, 1, 100)` → quasi invisible ; penser candela (100+).
- Ajouter/retirer une lumière ou basculer `castShadow` → **recompile tous les matériaux lit** (hitch visible) ; préférer moduler `intensity`.
- Filtrer une lumière par `layers` → ne marche pas par mesh (teste la caméra) ; utiliser `lightsNode`.
- `shadow.camera.fov` sur un spot → écrasé ; `shadow.camera.far` sur une PointLight avec `distance ≠ 0` → écrasé.
- `LightProbeGenerator.fromCubeRenderTarget` est **async** (await).
- Les helpers (`DirectionalLightHelper`…) ne se mettent à jour que via `helper.update()`.
- `ContactShadows` n'est pas une classe three.js (c'est drei).

## Liens
- [[Three.js - Matériaux]], [[Three.js - Textures]], [[Three.js - Post-processing]], [[Three.js - Performance]]
- Outils : [[Three.js]], [[React Three Fiber]], [[Blender]]
- Workflow : [[3D - Scène produit 3D animée pour vidéo]]

## 💎 À retenir
- Un HDR studio en `scene.environment` + une key light directionnelle avec ombre = 80 % d'un beau plan produit.
- Point/Spot en candela (centaines), directionnelles en multiplicateurs (1–3).
- Ombres : frustum serré, `mapSize` 2048, `normalBias 0.02`, `bias -0.0001`.
- Ne jamais ajouter/retirer de lumières en cours d'animation : jouer sur l'intensité.
