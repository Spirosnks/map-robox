---
type: skill
source: iart-ai/webgl-animation-skills
url: https://github.com/iart-ai/webgl-animation-skills
licence: MIT
tags: [webgl, glsl, shader, noise, fbm, sdf, domain-warping, transition, glitch, threejs]
---
# iArt — Shaders GLSL (`shader-glsl`)

> Fragment shaders pour fonds génératifs, formes SDF et transitions d'images : squelette, palettes cosinus, bruit et fbm, domain warping, dissolve / displacement / glitch, câblage `ShaderMaterial`.

## Quand l'utiliser
Fond animé (dégradé, plasma, aurore, marbre), transition entre deux images, distorsion ou aberration chromatique, forme nette indépendante de la résolution, passe de post-traitement.

## Règles clés
- **Squelette** : `uv = gl_FragCoord.xy / u_resolution` (0..1) → `p = uv * 2 - 1` → `p.x *= aspect`. Uniforms standards : `u_time`, `u_resolution`, `u_mouse`, `u_progress`.
- **Palette cosinus** (Inigo Quilez) : `a + b * cos(6.28318 * (c * t + d))`. Défaut arc-en-ciel `a = b = vec3(0.5)`, `c = vec3(1.0)`, `d = vec3(0.0, 0.33, 0.67)` ; coucher de soleil `c = (1, 1, 0.5)`, `d = (0.8, 0.9, 0.3)`. Piloter `t` par `length(p) + u_time * 0.2` (pulsations radiales) ou par `fbm(p)`.
- `smoothstep` + `mix` font presque tout. Bord antialiasé d'un SDF : `smoothstep(fwidth(d), -fwidth(d), d)`.
- **fbm** : 5 à 6 octaves maximum, amplitude ×0,5 et fréquence ×2 par octave, rotation `mat2(0.8, 0.6, -0.6, 0.8)` entre octaves pour masquer la grille.
- **Domain warping** : `q = (fbm(p), fbm(p + (5.2, 1.3)))` puis `fbm(p + 4.0 * q + u_time * 0.1)`.
- **Transitions** pilotées par `u_progress` (0 → 1) : dissolve (bruit ×18-20, bord `±0.05` à `±0.08`), displacement (décalage d'UV ×0,3-0,4 par une texture de déplacement), glitch (20-24 bandes, décalage ≤ 0,1-0,12, séparation RVB de 0,005-0,006, rafraîchi 10-18 fois par seconde).
- Mobile : `precision mediump float` si possible, mais `highp` pour les grands domaines de bruit (mediump ≈ 10 bits de mantisse) ; boucles à **bornes constantes** ; éviter les `if`, limiter les `texture2D` ; rendre les shaders lourds dans une cible demi-résolution puis agrandir.
- WebGL2 : `#version 300 es` en première ligne, `attribute → in`, `varying → out/in`, `texture2D → texture`, `out vec4 fragColor` ; dans Three.js `glslVersion: THREE.GLSL3`.

## Patterns / Code
```glsl
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), u.x),
             mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}
float sdCircle(vec2 p, float r){ return length(p) - r; }
float sdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
```
Dissolve :
```glsl
float n = noise(vUv * 18.0);
float t = smoothstep(u_progress - 0.08, u_progress + 0.08, n);
gl_FragColor = mix(texture2D(u_to, vUv), texture2D(u_from, vUv), t);
```
Passe plein écran dans Three.js : `vertexShader: "void main(){ gl_Position = vec4(position, 1.0); }"` sur un plan couvrant le clip space ; sur une vraie géométrie, transmettre `vUv = uv` et appliquer `projectionMatrix * modelViewMatrix`.

## Pièges à éviter
- `fwidth` exige l'extension `OES_standard_derivatives` en WebGL1.
- Images non puissances de deux : `minFilter = THREE.LinearFilter`, `generateMipmaps = false`, sinon texture noire. Couleur : `texture.colorSpace = THREE.SRGBColorSpace`.
- `uv * 1000.0` en `mediump` produit des marches visibles.
- Le hash `fract(sin(dot(...)))` varie selon les GPU : acceptable pour un fond, pas pour un rendu qui doit être identique partout (complément).
- **Recoupements** : complète [[Three.js - Shaders et TSL]] (qui pousse TSL et les node materials, l'avenir côté WebGPU) ; cette skill reste en GLSL brut WebGL1/2, utile pour des passes autonomes. Mêmes transitions que [[Shaders - dissolve, rim, outline et post]] côté moteurs de jeu. Pour un rendu vidéo, remplacer `u_time` par `frame / fps` ([[Général - Rendu déterministe image par image]]).

## Liens
[[Three.js]] · [[Three.js - Matériaux]] · [[Three.js - Post-processing]] · [[Procédural - seeds, bruit et WFC]] · [[Transitions]] · [[iArt - WebGL - Three.js, R3F et nettoyage GPU]] · [[iArt - WebGL - Systèmes de particules]] · [[iArt - Web - Glassmorphism et ASCII]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Normaliser et corriger l'aspect, colorer avec une palette cosinus, texturer avec un fbm à 5 octaves, déformer en réinjectant le bruit dans lui-même, et antialiaser tout SDF avec `fwidth`. Une transition n'est qu'un `mix` de deux textures piloté par `u_progress`.
