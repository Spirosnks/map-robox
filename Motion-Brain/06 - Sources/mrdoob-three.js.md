---
type: source
source: mrdoob/three.js
url: https://github.com/mrdoob/three.js
licence: MIT
tags: [source, threejs, webgl, webgpu]
---
# mrdoob/three.js

> Dépôt officiel de Three.js (version `0.187.0` dans le `package.json`). Le clone est **sparse** : seuls le `README.md` et le `package.json` sont présents. `docs/` et `manual/` sont absents.

## Contenu (lu)
- README : description, imports (`three`, `three/addons`), exemple minimal avec `setAnimationLoop((time) => …)` (rotation `time / 2000`, `time / 1000`), liens vers les examples, la doc, le manual, le wiki (Migration Guide), le forum et Discord, ainsi que le conseil `git clone --depth=1`.
- package.json : version 0.187.0, licence MIT, exports `three`, `three/addons/*`, `three/webgpu`, `three/tsl`.

## Qualité : 5/5 comme référence, 1/5 pour ce clone
C'est la source canonique, mais la copie locale ne permet de vérifier presque rien. Les détails d'API du vault viennent de [[CloudAI-X-threejs-skills]].

## À quoi ça sert pour nous
On en tire la version de référence et les points d'entrée des modules. Lacune à combler : copier `manual/` (en particulier « Color management », « How to dispose of objects », « Animation system ») et le Migration Guide du wiki.

## Notes dérivées
[[Three.js]], [[Three.js Skills - Index]]

## 💎 À retenir
Three 0.187 sous licence MIT. Les addons s'importent via `three/addons/…` et WebGPU via `three/webgpu` + `three/tsl`. Le README sert d'exemple temps réel, pas d'exemple de rendu vidéo.
