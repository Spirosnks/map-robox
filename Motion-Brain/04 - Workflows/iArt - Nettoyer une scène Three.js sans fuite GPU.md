---
type: workflow
source: iart-ai/webgl-animation-skills (threejs-animation)
url: https://github.com/iart-ai/webgl-animation-skills
licence: MIT
tags: [workflow, threejs, r3f, dispose, gpu, memoire, webgl]
---
# iArt - Nettoyer une scène Three.js sans fuite GPU
> Procédure pour qu'un composant 3D monté et démonté (route de SPA, modale, HMR) rende toute sa mémoire GPU. Règles complètes : [[iArt - WebGL - Three.js, R3F et nettoyage GPU]].

## Quand l'utiliser
Scène [[Three.js]] ou R3F dans une application à navigation ; onglet qui ralentit ou perd son contexte WebGL après plusieurs allers-retours.

## Règles clés
- `scene.remove(mesh)` ne libère rien côté GPU.
- Un matériau libéré **ne libère pas ses textures**.
- R3F libère ce qui est déclaré en JSX, pas ce qui est créé par `new THREE.X()` dans un hook, une ref ou un loader.

## Patterns / Code
1. **Mesurer le point de départ** : noter `renderer.info.memory` (`geometries`, `textures`) ; en R3F `useThree().gl.info.memory`.
2. **Lister les ressources impératives** : géométries, matériaux, textures de chaque slot, render targets, ombres (`light.shadow.map`), composer de post-processing.
3. **Écrire le démontage** : parcourir le sous-arbre (`traverse`), `geometry.dispose()`, pour chaque matériau (tableau possible) libérer toute propriété `isTexture` et les textures dans `uniforms`, puis `material.dispose()`.
4. **R3F** : `useEffect(() => () => geometry.dispose(), [geometry])` pour chaque ressource créée à la main ; glTF : démontage + `useGLTF.clear(url)`.
5. **Post-processing** : libérer les passes et les deux render targets internes du composer.
6. **Démontage final de l'app seulement** : `renderer.dispose()` + `renderer.forceContextLoss()`.
7. **Ressources partagées** : `dispose={null}` sur l'objet JSX, libération à l'arrêt de l'application.
8. **Prouver** : monter et démonter **10 fois** ; `geometries` et `textures` doivent revenir à la valeur de l'étape 1.

## Pièges à éviter
- Vider le cache d'un loader sans appeler `dispose()` (ou l'inverse) : faire les deux.
- Libérer une texture encore utilisée par un autre composant.
- HMR : un `new THREE.X()` au niveau module s'accumule ; nettoyer dans `import.meta.hot.dispose`.

## Liens
[[Three.js]] · [[Three.js - Post-processing]] · [[iArt - WebGL - Shaders GLSL]] · [[iArt - WebGL - Systèmes de particules]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Compter, démonter dix fois, recompter. Géométrie, matériau, chaque texture, chaque render target ont leur propre `dispose()` ; le renderer en tout dernier.
