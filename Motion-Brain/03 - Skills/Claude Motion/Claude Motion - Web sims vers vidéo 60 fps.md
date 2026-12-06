---
type: skill
source: whaleyxbt/claude-motion
url: https://github.com/whaleyxbt/claude-motion
licence: MIT
tags: [three.js, simulation, playwright, capture, beat-sync, webgl]
---
# Claude Motion — Web sims vers vidéo 60 fps

> Second pipeline pour les vidéos qui sont des **simulations** (centaines d'agents, particules, machine 3D qu'on traverse) : une page HTML autonome dont `render(t)` est pure, capturée image par image en headless Chromium vers ffmpeg, avec cuts calés sur le beat d'une musique.

## Quand l'utiliser
- Des centaines d'objets avec leurs propres règles (agents, crawlers, particules).
- Un objet 3D que la caméra contourne ou traverse.
- Tout ce qui s'écrit plus facilement en [[Three.js]]/canvas qu'en React. (Typo/UI/révélations → rester en [[Remotion]].)

## Règles clés
**Contrat**
- Une page par pièce (`sims/<name>/main.js` → `sims/dist/<name>.html`, three.js et polices inlinés, fonctionne hors-ligne ; espace = pause, ←/→ = seek).
- **`render(t)` pure** : pas de `Math.random` (utiliser `rng(seed)` au setup), pas de `Date`, pas d'état entre frames.
- Tout ce qui est stateful (agents, collisions, steering) est **simulé une fois au chargement à 60 Hz** dans des typed arrays ; `render` ne fait que lire.
- Frame 0 = vignette sur X : déjà chargée et belle.
- Mise en page pour 1080 px CSS de large ; `--dpr` fixe la résolution de sortie (défaut 4/3 → 1080×1350 devient **1440×1800**), 60 fps, crf 16.

**Workflow** : idée + moment héros + durée (défaut **4:5, 60 fps, 20-24 s**) → beats dans `timeline.json` → partir de l'exemple le plus proche → build → revue en stills → son → capture → planche du fichier final.

**Beat sync** (`beats.py`) : tempo par autocorrélation de l'enveloppe d'onsets (préférence 100-160 BPM), grille de temps, downbeats, kicks (force 0-1), énergie par mesure, **drop** = plus gros saut d'énergie soutenu. Avec `--start auto`, la fenêtre de 30 s est placée pour que le drop tombe à **~40 %** du clip, calé sur une mesure. La sim reçoit `cfg.beats` (`beats`, `downbeats`, `kicks`, `drop`) : y caler les grands moments.

**Leçons des exemples**
- Le **bloom mange les détails** : garder émissifs/additifs < ~1,0, ne monter que pour le moment héros.
- Métal brillant + soleil bas = traînées blanches : **roughness ≥ 0,45, envMapIntensity ≈ 0,5** sur les grandes surfaces.
- Un objet héros > une foule ; écarter ou estomper ce qui cache le sujet.
- Chapitres + une légende d'une ligne par étape + labels avec de vrais chiffres = une explication, pas juste du « eye candy ».
- **Une caméra qui traverse l'objet vaut dix orbites.**
- Un seul pixel NaN noircit toute l'image via le bloom : borner les bases de `pow()` dans les shaders.

## Patterns / Code
```js
import {runSim} from '../kit/runtime.js';
const DEFAULTS = {duration: 20, fps: 60, hud: {enabled: false}, director: {enabled: false}};
runSim(DEFAULTS, async ({cfg, canvas, capture}) => {
  // construire la scène, pré-simuler tout l'état
  return { render(t) { /* dessiner la frame t de zéro */ return {}; }, resize() {} };
});
```
```bash
node sims/build.mjs engine
node sims/capture.mjs engine --stills 0,4,8,12,16,20 --cols 3 --out out/sims/engine-review.png
node sims/capture.mjs engine --size 1080x1350 --out out/sims/engine.mp4
node sims/capture.mjs crawlers --music track.mp3 --to 20 --out out/sims/crawlers.mp4
```
⚠️ **Contradiction de loudness** : le mux audio de `capture.mjs` vise par défaut **−21 LUFS, TP −3** (et l'exemple `engine` −24), alors que le moteur `sfx` et la boucle de revue visent −14 LUFS. Pour une publication sociale, passer `--lufs -14`.

## Pièges à éviter
- Simuler dans `render` (dépend de l'historique) : les frames capturées dans le désordre divergent.
- Exposer une config HTML via `?config=` dans une URL partagée (ignoré volontairement pour la sécurité ; utiliser `--config`).

## Liens
[[Three.js]] · [[React Three Fiber]] · [[Rythme et sync audio]] · [[Général - Rendu déterministe image par image]] · [[Claude Motion - index]]

## 💎 À retenir
Pré-simuler une fois, rendre en fonction pure de `t`, capturer frame par frame (lenteur sans importance), caler le drop vers 40 % du clip.
