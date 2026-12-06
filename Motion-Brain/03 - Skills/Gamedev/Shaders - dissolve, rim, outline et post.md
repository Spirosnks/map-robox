---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/shader-programming
licence: Apache-2.0
tags: [motion, shader, glsl, hlsl, dissolve, fresnel, outline, vignette, color-grading, vfx]
---
# Shaders - dissolve, rim, outline et post

> La skill `shader-programming` : la **mathématique** des effets courants en GLSL (avec équivalents HLSL), indépendante du moteur — UV qui défilent, dissolve à bord lumineux, rim fresnel, outline 2D, vignette, étalonnage. Pour le motion design : ce sont les briques de transitions et de looks réalisables en temps réel ([[Three.js]], [[React Three Fiber]], PixiJS, Godot) ou en shader nodes Blender.

## Quand l'utiliser
- Concevoir/déboguer un effet (dissolve, outline, rim, vignette, grading) ou le porter GLSL ↔ HLSL.
- Raisonner sur étages, espaces, interpolation, précision.
- Pour écrire *dans* un moteur, charger aussi la skill moteur (voir [[Godot - shaders]], [[Three.js - matériaux et lumière]]).

## Règles clés
1. **Nommer l'étage** : vertex (positions → clip space) vs fragment (couleur par pixel). La plupart des effets sont en fragment.
2. **Un seul espace** (world ou view) pour l'éclairage ; tout convertir dedans.
3. Piloter par **UV (0..1), uniforms, temps** ; temps = uniform **absolu** en secondes, pas un accumulateur par frame.
4. Préférer `mix`, `step`, `smoothstep`, `clamp` aux branches par pixel ; une branche sur un uniform est bon marché.
5. **Peu d'échantillons de texture** (le coût principal).
6. Compiler (`glslangValidator effect.frag`, `naga shader.wgsl`) **avant** de regarder ; vérifier les **valeurs extrêmes** (dissolve à 0 = aucun bord, à 1 = tout coupé ; vignette à 0 = image inchangée).

## Patterns / Code
Dissolve à bord lumineux (correct aux deux extrêmes) :
```glsl
uniform sampler2D tex, noise_tex;
uniform float amount;            // 0 = visible, 1 = dissous
uniform float edge;              // largeur du bord, ex. 0.05 (> 0)
uniform vec4 edge_color;
in vec2 uv; out vec4 frag;
void main() {
    vec4 c = texture(tex, uv);
    float n = texture(noise_tex, uv).r;
    float cut = amount * (1.0 + edge) - edge;   // bord sous 0 à amount=0 -> aucun point lumineux
    if (n <= cut) discard;
    float e = smoothstep(cut, cut + edge, n);
    frag = mix(edge_color, c, e);
}
// FAUX : seuiller directement à `amount` -> à 0 des pixels n<edge restent teintés (« specks »).
```
Rim fresnel : `f = pow(1.0 - clamp(dot(normalize(N), normalize(V)), 0.0, 1.0), power)` avec `power` ≈ 3 ; **renormaliser** N et V dans le fragment.
Vignette : `d = distance(uv, 0.5)` (0 centre → ~0.707 coin) ; `v = 1.0 - smoothstep(radius*0.5, radius, d)` ; `c *= mix(1.0 - strength, 1.0, v)` (défauts strength 0.6, radius 0.75).
Grading, **ordre** : contraste autour de 0.5 → saturation (luma Rec.709 `0.2126, 0.7152, 0.0722`) → luminosité → clamp.
Outline 2D : un pixel transparent devient bord si l'un de ses 4 voisins (± `texel_size`) a alpha > 0.5 ; 8 voisins ou distance field pour plus épais. En 3D : back-faces extrudées le long des normales, ou détection d'arêtes depth/normal en post.
UV qui défilent : `fract(uv + speed * time)` — avec mipmaps, préférer un sampler en *repeat* sans `fract` (sinon couture fine).

### GLSL ↔ HLSL
| GLSL | HLSL |
|---|---|
| `vec2/3/4` | `float2/3/4` |
| `mix` / `fract` | `lerp` / `frac` |
| `mod(a,b)` | `a - b*floor(a/b)` (`fmod` tronque : diffère en négatif) |
| `texture(s, uv)` | `tex.Sample(samp, uv)` |
| `M * v` | `mul(M, v)` (garder l'ordre du moteur source) |
| `dFdx/dFdy` | `ddx/ddy` |
Profondeur clip : OpenGL `-1..1`, D3D/Vulkan/Metal/WebGPU `0..1` ; Y de Vulkan vers le bas.

## Pièges à éviter
- **`smoothstep(e0, e1, x)` avec e0 ≥ e1 = indéfini** : écrire `1.0 - smoothstep(0.5, 1.0, d)`.
- Vecteurs interpolés **non normalisés** → `dot()` dérive.
- **V inversé** entre moteurs/APIs → effet à l'envers.
- `discard` désactive l'early-Z, coûteux sur GPU mobiles tuilés.
- **Précision mobile** : `mediump` sur le temps ou de grandes UV → scintillement ; `highp` + temps rebouclé.
- GLSL ES (WebGL2, three.js `ShaderMaterial`, Pixi) : `precision highp float;` et **pas d'initialiseur d'uniform** (`uniform float edge = 0.05;` est refusé ; Godot l'accepte).
- **three.js `WebGPURenderer` n'exécute que des node materials (TSL)** : un `ShaderMaterial` GLSL n'y rend rien.
- PixiJS 8 : un filtre GL exige aussi un vertex shader (`defaultFilterVert`) ; `vTextureCoord` n'est pas 0..1 sur le sprite.
- Outline coupé : prévoir une **marge transparente** ≥ épaisseur, et clamp UV dans un atlas.

## 💎 À retenir
- Dissolve : `cut = amount·(1+edge) − edge` → zéro artefact à 0 et à 1.
- `mix/step/smoothstep` > `if` ; temps absolu en uniform ; renormaliser dans le fragment.
- Vérifier numériquement les extrêmes de chaque paramètre avant de juger à l'œil.
- Web 2026 : garder un chemin WebGL2 ; WebGPU encore inégal (Linux/Android).

## Liens
[[Godot - shaders]] · [[Three.js - matériaux et lumière]] · [[Three.js]] · [[React Three Fiber]] · [[Procédural - seeds, bruit et WFC]] · [[Unreal - Niagara VFX]] · [[Blender]] · [[Index Gamedev]]
