---
type: skill
source: CloudAI-X/threejs-skills
url: https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-postprocessing
licence: MIT
tags: [motion, 3d, threejs, postprocessing, bloom, dof, ssao, film-grain, tsl]
---
# Three.js – Post-processing (EffectComposer vanilla et RenderPipeline WebGPU)
> Chaînes de passes `EffectComposer` (bloom, DOF, SSAO, outline, grain, glitch, vignette, pixel), effets intégrés au renderer (`setEffects`) et pipeline TSL `RenderPipeline` sous WebGPU. Pour la version React, voir [[React Postprocessing]].

## Quand l'utiliser
- Donner du « cinéma » à un rendu 3D : bloom sur émissifs, profondeur de champ, grain, vignette, aberration chromatique.
- Effets stylisés : pixel art, halftone, glitch, outline de sélection.

## Règles clés
- **Ordre de chaîne** : `RenderPass` → effets linéaires (bloom, DOF, SSAO, outline…) → `SMAAPass` → **`OutputPass`** (tone mapping + sRGB, une seule fois) → `FXAAPass` seulement si FXAA (besoin d'entrée sRGB). Sans FXAA, `OutputPass` est la dernière.
- Le composer **remplace** `renderer.render()` : boucle = `composer.render()`.
- `UnrealBloomPass(resolution, strength 1.5, radius 0.4, threshold 0.85)` ; `strength/radius/threshold` modifiables en live ; threshold = luminance au‑dessus de laquelle ça brille.
- Buffers du composer **non multisamplés** (`antialias: true` ne s'y applique pas) → passer son propre `WebGLRenderTarget(w, h, { type: HalfFloatType, samples: 4 })`.
- Pixel ratio copié à la construction : `setPixelRatio` **avant** de créer le composer. Resize : `composer.setSize(w, h)` (jamais de resize de passe à la main).
- `composer.render(delta?)` : FilmPass et passes temporelles utilisent l'horloge interne du composer, sauf si tu passes un delta en secondes.
- `SSAOPass` exige un `RenderPass` avant ; `RenderPixelatedPass` **remplace** `RenderPass`.
- `pass.enabled = false` coupe une passe sans reconstruire la chaîne.
- **Sans composer** : `new WebGLRenderer({ antialias: true, outputBufferType: THREE.HalfFloatType })` + `renderer.setEffects([bloomPass])` — tone mapping auto après effets, pas d'OutputPass/FXAAPass, **pas de delta** (FilmPass → NaN, grain perdu).
- **WebGPU** : `new THREE.RenderPipeline(renderer)` (ex‑`PostProcessing`, renommé r183) ; `pass(scene, camera)` → `getTextureNode("output")` ; effets dans `three/addons/tsl/display/*`. `bloom()` et `outline()` renvoient **seulement** le halo/les arêtes (à ajouter) ; `dof`, `film`, `rgbShift`, `chromaticAberration`, `afterImage`, `dotScreen`, `lut3D`, `smaa` renvoient l'image finie (à substituer). Après la 1re frame, changer `outputNode` → `renderPipeline.needsUpdate = true`.

## Patterns / Code
Chaîne type « look cinéma » (WebGL) :
```js
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 1.5, 0.4, 0.85));
const bokeh = new BokehPass(scene, camera, { focus: 10.0, aperture: 0.025, maxblur: 0.01 });
composer.addPass(bokeh);
composer.addPass(new FilmPass(0.35, false));            // (intensité, niveaux de gris) — pas d'args scanlines
const vig = new ShaderPass(VignetteShader); vig.uniforms.offset.value = 1.0; vig.uniforms.darkness.value = 1.0;
composer.addPass(vig);
composer.addPass(new SMAAPass());                        // sans arguments (r175)
composer.addPass(new OutputPass());
renderer.setAnimationLoop(() => composer.render());
// mise au point dynamique : bokeh.uniforms.focus.value = camera.position.distanceTo(hero.position);
```
Autres réglages de la skill : SSAO `kernelRadius 16, minDistance 0.005, maxDistance 0.1` ; Outline `edgeStrength 3`, `visibleEdgeColor 0xffffff`, `hiddenEdgeColor 0x190a05` ; Halftone `{ shape: 1 (point) … 5 (losange), radius: 4, scatter: 0 }` ; Pixel `RenderPixelatedPass(6, scene, camera)`, `normalEdgeStrength 0.3`, `depthEdgeStrength 0.4` ; `ColorCorrectionShader` : partir de `powRGB (1,1,1)` (le défaut (2,2,2) assombrit) ; `GlitchPass.goWild = true` = glitch à chaque frame.
Bloom sélectif (WebGL) : layer dédié `mesh.layers.enable(1)`, composer bloom `renderToScreen = false` où les non‑bloomés sont peints en noir (et `scene.background = null` pendant ce rendu), puis composer final qui additionne `bloomComposer.renderTarget2.texture` via un `ShaderPass` mix. Sous WebGPU, plus simple : `scenePass.setMRT(mrt({ output, emissive }))` puis `scenePassColor.add(bloom(scenePass.getTextureNode("emissive")))`.
WebGPU minimal :
```js
const pipeline = new THREE.RenderPipeline(renderer);
const sp = pass(scene, camera); const col = sp.getTextureNode("output");
pipeline.outputNode = col.add(bloom(col, 1.5, 0.4, 0.85));
renderer.setAnimationLoop(() => pipeline.render());
// DOF : dof(col, sp.getViewZNode(), 4.5 /*focus*/, 1.2 /*focale*/, 2.5 /*bokeh*/)
```
Passe custom : objet shader avec uniform `tDiffuse` (image précédente) dans un `ShaderPass`, placé avant `OutputPass`.

## Pièges à éviter
- Pas d'`OutputPass` → tone mapping / sRGB absents ou appliqués de façon inégale ; `GammaCorrectionShader` n'est pas un substitut.
- FXAA avant OutputPass (doit être après) ; SMAA après OutputPass (doit être avant).
- `new FilmPass(0.35, 0.5, 648, false)`, `new SMAAPass(w, h)`, `new HalftonePass(w, h, params)` → signatures obsolètes.
- Bloom demi‑résolution via le Vector2 du constructeur → annulé par `addPass` ; `bloomPass.resolution.set()` ne fait rien après construction.
- `composer.render(); renderer.render(scene, camera);` → le second efface le premier.
- `EffectComposer` avec WebGPURenderer → impossible ; `import { bloom } from "three/tsl"` → c'est dans les addons.
- `ao()` WebGPU : pré‑passe `pass(scene, camera, { samples: 0 })` ; `distanceFallOff` déprécié r186 → `radius`.
- **Vidéo** : FilmPass/Glitch dépendent d'un delta temps réel ou d'aléatoire → passer à `composer.render(1 / fps)` pour un pas fixe ; le glitch aléatoire reste non reproductible d'un rendu à l'autre.

## Liens
- [[React Postprocessing]] (la même idée en JSX, avec fusion automatique des effets), [[Three.js - Shaders et TSL]], [[Three.js - Matériaux]], [[Three.js - Éclairage et ombres]]
- Outils : [[Three.js]], [[React Three Fiber]], [[After Effects]] (équivalents : Glow, Lens Blur, Add Grain)
- Workflow : [[3D - Scène produit 3D animée pour vidéo]]

## 💎 À retenir
- `RenderPass → effets → SMAA → OutputPass (→ FXAA)` ; OutputPass est non négociable.
- Bloom : seuil 0.85, force 1.5, rayon 0.4 comme point de départ ; ne faire briller que l'émissif (> 1, `toneMapped:false`).
- Pour un rendu frame par frame, imposer un delta fixe aux passes temporelles.
