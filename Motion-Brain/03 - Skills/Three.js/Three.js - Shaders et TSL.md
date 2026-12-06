---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-shaders
licence: MIT
tags: [motion, 3d, threejs, shaders, glsl, tsl, webgpu, fresnel, dissolve]
---
# Three.js – Shaders (GLSL) et TSL
> Écrire des effets sur mesure : `ShaderMaterial` / `RawShaderMaterial` et `onBeforeCompile` sous WebGLRenderer, et leurs équivalents **TSL + node materials** sous WebGPURenderer (qui retombe seul en WebGL 2). Patterns prêts à l'emploi : déplacement de sommets, fresnel, dissolve.

## Quand l'utiliser
- Transitions matière (dissolve, apparition par bruit), halos fresnel, surfaces ondulantes, dégradés animés.
- Étendre un matériau PBR existant (ondulation sur un `MeshStandardMaterial`).
- Porter un shader GLSL vers TSL pour WebGPU.

## Règles clés
- **ShaderMaterial = GLSL ES 3.00 toujours** (`#version 300 es` préfixé). `texture()`, `textureLod`, `dFdx` marchent ; `texture2D`/`gl_FragColor`/`varying`/`attribute` restent des alias. **Ne pas** mettre `glslVersion: GLSL3` (supprime l'alias `gl_FragColor`).
- Déclarés pour toi : `modelMatrix, modelViewMatrix, projectionMatrix, viewMatrix, normalMatrix, cameraPosition` ; attributs `position, normal, uv`, `instanceMatrix` (InstancedMesh, **à appliquer toi‑même**), `instanceColor`, `color` (vertexColors). `uv1..uv3`, `tangent` : à déclarer.
- **RawShaderMaterial** : rien de déclaré → `glslVersion: THREE.GLSL3`, `precision highp float;`, `in/out`, sortie propre ; déclarer les matrices dans le source, **jamais** dans `uniforms` (écrasées ou remplacent la caméra).
- **Couleur de sortie** : finir le fragment par
  ```glsl
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  ```
  sinon les tons moyens sortent plus sombres qu'un matériau intégré (les uniforms `THREE.Color` sont linéaires).
- Ne jamais nommer un uniform `position`, `normal`, `uv`, `modelViewMatrix`, `cameraPosition`.
- ShaderMaterial n'envoie pas `material.opacity` → uniform `opacity` maison.
- `onBeforeCompile` : points d'injection vertex `#include <begin_vertex>` (`vec3 transformed`), `<beginnormal_vertex>`, `<project_vertex>` ; fragment `<color_fragment>` (`diffuseColor`), `<opaque_fragment>` (avant tone mapping), `<fog_fragment>`. **`output_fragment` n'existe pas**. Variantes multiples → `customProgramCacheKey()`.
- **TSL** : node materials depuis `three/webgpu`, fonctions depuis `three/tsl`. Slots `colorNode, opacityNode, emissiveNode, normalNode, positionNode, fragmentNode`. `MeshBasicNodeMaterial` = unlit ; `MeshStandardNodeMaterial` = lit (noir sans lumière).
- `time` (s) et `deltaTime` sont des nœuds auto‑mis à jour ; `uniform(v)` + `.value` pour piloter depuis JS ; `Fn(() => …)` compile en GLSL **et** WGSL ; `varying(node, "nom")`.
- `glslFn` = WebGL 2 seulement, `wgslFn` = WebGPU seulement → non portables ; réécrire en `Fn`.
- Renommages TSL : `uniforms()`→`uniformArray()` (r168), `PI2`→`TWO_PI` (r181), `label()`→`setName()` (r179), `texture(map).uv()`→`.sample()` (r172), `screen`→`blendScreen`, `viewportTopLeft`→`viewportUV`, `directionToColor`→`packNormalToRGB` (r185), `rangeFog`→`fog(color, rangeFogFactor(near, far))`.

## Patterns / Code
Déplacement de sommets (plan subdivisé 64×64 minimum) :
```glsl
uniform float time; uniform float amplitude;
void main() {
  vec3 pos = position;
  pos.z += sin(pos.x * 5.0 + time) * amplitude;   // amplitude 0.2
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```
Fresnel (tout en espace monde) :
```glsl
// vertex : vWorldNormal = normalize(mat3(modelMatrix) * normal); vWorldPosition = (modelMatrix * vec4(position,1.)).xyz;
vec3 V = normalize(cameraPosition - vWorldPosition);
float f = pow(1.0 - max(dot(V, vWorldNormal), 0.0), 3.0);    // exposant 3 (rim : 4 en espace vue)
gl_FragColor = vec4(mix(vec3(0.0,0.0,0.5), vec3(0.5,0.8,1.0), f), 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
```
Dissolve — `progress` animé 0 → 1, liseré de 0.1 :
```glsl
float n = texture(noiseMap, vUv).r;
if (n < progress) discard;
float edge = smoothstep(progress, progress + 0.1, n);
gl_FragColor = vec4(mix(vec3(1.0, 0.5, 0.0), vec3(0.5), edge), 1.0);
```
Même dissolve en TSL :
```js
import { Fn, color, mix, smoothstep, texture, uniform, uv } from "three/tsl";
const progress = uniform(0);
mat.colorNode = Fn(() => {
  const n = texture(noiseMap, uv()).r;
  n.lessThan(progress).discard();
  return mix(color(1, 0.5, 0), color(0.5, 0.5, 0.5), smoothstep(progress, progress.add(0.1), n));
})();
// par frame : progress.value = frame / durationInFrames;
```
Ondulation d'un matériau PBR (WebGL) : `onBeforeCompile` → ajouter `uniform float time;` et remplacer `#include <begin_vertex>` par lui‑même + `transformed.y += sin(position.x * 10.0 + time) * 0.1;` ; garder `material.userData.shader` pour mettre à jour l'uniform.
Bruit procédural TSL : `mx_fractal_noise_float(uv().mul(10).add(time.mul(0.2)))`.
Debug : `renderer.debug.onShaderError = (gl, program, vs, fs) => …` (shaders assemblés) ; visualiser `vUv` ou `vNormal * 0.5 + 0.5` ; WebGPU : `await renderer.debug.getShaderAsync(scene, camera, mesh)`.

## Pièges à éviter
- Fresnel avec `normalMatrix * normal` (espace vue) et `cameraPosition` (monde) → dérive quand la caméra tourne.
- Shader sur InstancedMesh sans `instanceMatrix` → toutes les instances au même endroit.
- `extensions: { derivatives: true }` → ignoré (supprimé r163).
- Multiply/Subtractive blending sans `premultipliedAlpha: true` (+ `#include <premultiplied_alpha_fragment>`).
- Sous WebGPU : ShaderMaterial → « not compatible », `onBeforeCompile` jamais appelé.
- Le raycaster ne voit pas un déplacement fait en shader / `positionNode` → picking sur un proxy.
- **Vidéo** : un uniform nourri par `timer.getElapsed()` ou le nœud TSL `time` avance en temps réel → non déterministe en rendu image par image. Dans [[Remotion]], piloter un `uniform()` avec `frame / fps` (cohérent avec la règle Remotion « aucune animation qui ne vienne pas de `useCurrentFrame()` »).

## Liens
- [[Three.js - Matériaux]], [[Three.js - Post-processing]], [[Three.js - Textures]], [[Three.js - Animation]]
- Outils : [[Three.js]], [[React Three Fiber]], [[Remotion]]
- Workflow : [[3D - Three.js dans Remotion]]

## 💎 À retenir
- GLSL : ne pas toucher `glslVersion`, finir par `tonemapping_fragment` + `colorspace_fragment`.
- Nouveau code : TSL (`Fn`, `uniform`, node slots) → un seul code pour WebGPU et WebGL 2.
- Les transitions « matière » de motion design = un uniform `progress` 0→1 + `smoothstep` + `discard`, piloté par l'[[Easing]] de ton choix.
