---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/godot/godot-shaders
licence: Apache-2.0
tags: [motion, godot, shader, gdshader, canvas_item, spatial, vfx, post-process]
---
# Godot - shaders

> La skill `godot-shaders` (Godot 4.7) : syntaxe du Godot Shading Language, types de shaders, built-ins, câblage `ShaderMaterial`, check de compilation headless et portage 3.x → 4.x. Complément « moteur » de [[Shaders - dissolve, rim, outline et post]].

## Quand l'utiliser
Écrire/porter un `.gdshader`, corriger un `SHADER ERROR`, choisir les render modes, régler des uniforms depuis GDScript — par exemple pour des motion graphics temps réel ou des transitions dans une app Godot.

## Règles clés
| `shader_type` | Pour | Fonctions | Sorties |
|---|---|---|---|
| `canvas_item` | 2D (Sprite2D, Control…) | `vertex`, `fragment`, `light` | `COLOR` |
| `spatial` | meshes 3D | `vertex`, `fragment`, `light` | `ALBEDO`, `EMISSION`, `ALPHA`, `ROUGHNESS`, `METALLIC`, `NORMAL_MAP` |
| `particles` | GPUParticles | `start`, `process` | `VELOCITY`, `TRANSFORM`, `COLOR` |
| `sky` / `fog` | ciel / FogVolume | `sky` / `fog` | `COLOR` / `DENSITY`… |
| `texture_blit` | DrawableTexture2D (4.7+) | `blit` | `COLOR0`–`COLOR3` |

- Uniforms avec hints : `source_color` pour les couleurs (gestion sRGB), `hint_range(min, max[, step])` pour les sliders, `group_uniforms` pour grouper.
- Samplers : `filter_nearest|linear[_mipmap]`, `repeat_enable|disable`.
- Render modes canvas : `blend_mix` (défaut), `blend_add`, `blend_sub`, `blend_mul`, `blend_premul_alpha`, `unshaded`, `light_only`. Spatial : `unshaded`, `cull_disabled`, `blend_add`, `diffuse_toon`, `specular_toon`, `shadows_disabled`…
- `TIME` reboucle à **3600 s** (`rendering/limits/time/time_rollover_secs`) → choisir des périodes qui divisent 3600 ou fournir son propre uniform de temps.

## Patterns / Code
UV qui défilent (2D) :
```glsl
shader_type canvas_item;
uniform vec4 tint : source_color = vec4(1.0);
uniform float scroll_speed : hint_range(0.0, 2.0) = 0.3;
void fragment() {
    COLOR = texture(TEXTURE, UV + vec2(TIME * scroll_speed, 0.0)) * tint;
}
// la texture doit être en repeat (texture_repeat du node, ou sampler `repeat_enable`)
```
Rim émissif (3D, reste opaque) :
```glsl
shader_type spatial;
uniform vec3 rim_color : source_color = vec3(0.6, 0.8, 1.0);
uniform float rim_power : hint_range(0.5, 8.0) = 3.0;
void fragment() {
    ALBEDO = vec3(0.2, 0.5, 1.0);
    EMISSION = rim_color * pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), rim_power);
}
```
Post-effet écran (4.x) : `uniform sampler2D screen_tex : hint_screen_texture, filter_linear_mipmap;` puis `texture(screen_tex, SCREEN_UV)`.
Ondulation de mesh : `VERTEX.y += sin(VERTEX.x * 4.0 + TIME * 2.0) * 0.1;` dans `vertex()`.
Toon ramp dans `light()` : `DIFFUSE_LIGHT += LIGHT_COLOR / PI * step(0.0, dot(NORMAL, LIGHT)) * ATTENUATION;` (ne pas multiplier par ALBEDO, Godot le fait après).
Compilation headless : script qui charge chaque `.gdshader` et appelle `get_shader_uniform_list()` (`load()` seul est paresseux), puis `grep -nE "SHADER ERROR|Shader compilation failed"`.

## Pièges à éviter
- 3.x → 4.x : `SCREEN_TEXTURE`/`DEPTH_TEXTURE` supprimés (→ `hint_screen_texture`/`hint_depth_texture`), `hint_color` → `source_color`, `MODELVIEW_MATRIX` → `MODEL_MATRIX`/`CANVAS_MATRIX`/`SCREEN_MATRIX`.
- En spatial, `COLOR` est la couleur de vertex en lecture seule : écrire `ALBEDO`.
- Couleur sans `source_color` = valeurs linéaires brutes → délavé ou sombre.
- **Lire ou écrire `ALPHA`** (même à 1.0) bascule le matériau en pipeline transparent (tri, pas d'ombre, pas de SSAO) → découpe dure : `ALPHA_SCISSOR_THRESHOLD`.
- UV hors [0,1] clampées sans `repeat_enable`.

## 💎 À retenir
- `source_color` sur toute couleur ; `hint_range` pour exposer les réglages.
- `TIME` reboucle à 3600 s.
- Ne touchez `ALPHA` que si vous voulez vraiment la transparence.

## Liens
[[Shaders - dissolve, rim, outline et post]] · [[Godot - animation et tweens]] · [[Index Gamedev]]
