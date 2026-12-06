---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-textures
licence: MIT
tags: [motion, 3d, threejs, textures, colorspace, video-texture, render-target, ktx2]
---
# Three.js – Textures (espaces couleur, UV, vidéo, render targets)
> Charger et configurer les textures : espace couleur, wrap/repeat, filtrage, types (canvas, vidéo, data, KTX2), environnements HDR, render targets et mémoire GPU.

## Quand l'utiliser
- Plaquer une image, un **texte dessiné sur canvas** ou une **vidéo** sur un objet 3D (écran de téléphone, panneau).
- Faire défiler / tourner une texture (animation d'UV).
- Rendre une scène dans une texture (écran dans l'écran, miroir, effets).

## Règles clés
- Toute texture démarre en `NoColorSpace`. **Couleur LDR → `SRGBColorSpace`** (sinon délavée) ; données (normal, roughness, metalness, ao, alpha, displacement) → laisser tel quel ; HDR → `LinearSRGBColorSpace` posé par les loaders. GLTFLoader pose les bons espaces lui‑même.
- **Transform** : tiling = `wrapS/wrapT = RepeatWrapping` + `repeat.set(4,4)` ; `offset` (unités UV) ; `center.set(0.5,0.5)` + `rotation` (rad). `repeat/offset/rotation/center` s'appliquent à chaque frame (animables sans coût) ; `wrap`, filtres, `anisotropy`, `colorSpace`, `flipY` s'appliquent à l'upload (`needsUpdate`).
- **Filtrage** : min par défaut `LinearMipmapLinearFilter` (trilinéaire), mag `LinearFilter` ; look pixel = `NearestFilter`. Pas de mipmaps = `generateMipmaps = false` (le filtre seul ne suffit pas). `anisotropy = renderer.capabilities.getMaxAnisotropy()` (WebGPU : `renderer.getMaxAnisotropy()`).
- Tailles non‑puissance de 2 : OK en WebGL 2 (mipmaps + repeat).
- `TextureLoader` : `onProgress` **ne se déclenche jamais** → passer par `LoadingManager.onProgress`.
- `DataTexture` : défauts différents (Nearest, `flipY` false, pas de mipmaps).
- **KTX2** : reste compressé en VRAM ; `flipY` impossible (auteur dans le bon sens), mipmaps embarqués ; `ktx2Loader.detectSupport(renderer)` obligatoire (après `await renderer.init()` en WebGPU).
- Canaux des slots Standard : aoMap = R, roughnessMap = G, metalnessMap = B, alphaMap = G.
- Mémoire : RGBA8 = 4 o/px, ×1,333 avec mipmaps → une 2048² ≈ 22 Mo de VRAM ([[Three.js - Performance]]).

## Patterns / Code
Texte / graphisme dynamique sur canvas :
```js
const c = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
const ctx = c.getContext("2d"); ctx.fillStyle = "#404040"; ctx.fillRect(0, 0, 256, 256);
ctx.fillStyle = "#fff"; ctx.font = "48px sans-serif"; ctx.fillText("Hello", 40, 150);
const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
// après chaque redessin : tex.needsUpdate = true;
```
Vidéo :
```js
const video = Object.assign(document.createElement("video"), { src: "video.mp4", loop: true, muted: true });
video.play();
const vt = new THREE.VideoTexture(video); vt.colorSpace = THREE.SRGBColorSpace; // ré‑upload chaque frame, sans mipmaps
```
`VideoFrameTexture` + WebCodecs (`frameTexture.setFrame(frame)`, fermer l'ancienne `VideoFrame` sinon le décodeur cale) — pertinent pour un rendu frame‑exact. ⚠ Dans un ShaderMaterial, une VideoTexture n'est pas décodée sRGB → `sRGBTransferEOTF(texture(videoMap, vUv))`.
Défilement d'UV (tapis, ruban, fond animé) :
```js
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
// par frame : tex.offset.x = (frame / fps) * 0.1;  // 0.1 UV/s
```
Atlas / sprite sheet : cloner la texture par sprite (`atlas.clone()` partage l'image, upload unique), `offset.set(col/n, 1-(row+1)/n)`, `repeat.set(1/n, 1/n)` ; laisser du padding (le filtrage déborde).
Render target :
```js
const rt = new THREE.WebGLRenderTarget(512, 512, { samples: 4 }); // MSAA résolu auto
renderer.setRenderTarget(rt); renderer.render(rtScene, rtCam); renderer.setRenderTarget(null);
screen.material.map = rt.texture; // la scène rendue ne doit pas contenir ce mesh
```
MRT : `new WebGLRenderTarget(w, h, { count: 2 })` → `rt.textures[i]` (`WebGLMultipleRenderTargets` supprimé r162). Profondeur : `rt.depthTexture = new DepthTexture(w, h)`.
Environnements : `HDRLoader` (.hdr), `EXRLoader` (.exr), `UltraHDRLoader` (JPEG gain‑map) → `mapping = EquirectangularReflectionMapping` puis `scene.environment/background`. Cube : `CubeTextureLoader` dans l'ordre px, nx, py, ny, pz, nz.

## Pièges à éviter
- Oublier `colorSpace = SRGBColorSpace` sur une map couleur (le bug n°1 de « couleurs délavées »).
- Mettre `LinearSRGBColorSpace` sur une normal map → c'est `NoColorSpace`.
- Ajouter une `map` à un matériau déjà rendu sans `material.needsUpdate = true` → invisible.
- `PMREMGenerator.fromEquirectangular` sur un HDR chargé : inutile.
- `ktx2Loader.detectSupportAsync` (déprécié r181) ; `setTranscoderPath` vers une autre release → mismatch.
- Texture chargée à la main pour un glTF : `flipY = false` pour matcher GLTFLoader.
- `WebGLCubeRenderTarget` sous WebGPU → `CubeRenderTarget` de `three/webgpu`.

## Liens
- [[Three.js - Matériaux]], [[Three.js - Loaders]], [[Three.js - Asset pipeline (gltf-transform)]], [[Three.js - Shaders et TSL]]
- Outils : [[Three.js]], [[Remotion]] (vidéo comme texture : voir [[3D - Three.js dans Remotion]]), [[FFmpeg]]

## 💎 À retenir
- sRGB pour la couleur, rien pour les données — c'est 90 % des bugs de texture.
- `offset/repeat/rotation` = animation d'UV gratuite ; `CanvasTexture` = typographie/graphisme 2D dans la 3D.
- KTX2 pour la VRAM, WebP/AVIF pour le poids de téléchargement.
- En rendu vidéo, préférer une source vidéo synchronisée à la frame (Remotion `@remotion/media`, `VideoFrameTexture`) plutôt qu'un `<video>` qui joue en temps réel.
