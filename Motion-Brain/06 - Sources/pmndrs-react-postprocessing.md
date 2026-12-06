---
type: source
source: pmndrs/react-postprocessing
url: https://github.com/pmndrs/react-postprocessing
licence: MIT
tags: [source, r3f, postprocessing, bloom, dof]
---
# pmndrs/react-postprocessing

> Wrapper R3F de la lib `postprocessing`. Version `@react-three/postprocessing` 3.2.2 (peer : fiber ≥ 9.7, postprocessing ^6.36, React 19).

## Contenu (lu)
- README, `docs/*.mdx` (une page par effet avec une table des props par défaut), `EffectComposer.tsx` et `N8AO.tsx`.

## Qualité : 4/5
Les tables de défauts sont exhaustives et la doc explique bien le bloom sélectif (`toneMapped={false}`). On retire un point parce que l'exemple du README utilise des props dépréciées (`focalLength`, `height`, `eskil`) et l'ancienne convention de distance normalisée, et parce que l'exemple Bloom écrit `mipmapBlur={false}` alors que la valeur par défaut est true. Le code révèle aussi un comportement mal documenté : le composer force `NoToneMapping`.

## À quoi ça sert pour nous
C'est la « finition caméra » des plans 3D en React et Remotion : bloom, DOF, grain, vignette, aberration chromatique, LUT.

## Notes dérivées
[[React Postprocessing]], [[Three.js - Post-processing]], [[3D - Scène produit 3D animée pour vidéo]], [[3D - Three.js dans Remotion]]

## 💎 À retenir
Pour un bon bloom : `luminanceThreshold 1`, émissifs au-dessus de 1 et `toneMapped={false}`. Remettre `<ToneMapping />` en fin de chaîne. Le composer rend avec le delta réel, donc `Noise` et `Glitch` ne sont pas déterministes.
