---
type: source
source: pmndrs/react-three-rapier
url: https://github.com/pmndrs/react-three-rapier
licence: MIT
tags: [source, r3f, physics, rapier]
---
# pmndrs/react-three-rapier

> Wrapper React Three Fiber du moteur physique Rapier (WASM). Version `@react-three/rapier` 2.2.0, plus `@react-three/rapier-addons` 5.0.0 (Attractor).

## Contenu (lu)
- `readme.md` (long et riche en exemples), le README des addons, `Physics.tsx` (défauts, accumulateur, interpolation), `types.ts` et `Attractor.tsx`.

## Qualité : 4/5
Doc complète : colliders, joints, événements, snapshots, pas manuel `step()`, hooks de filtrage. On retire un point pour les écarts entre doc et code :
- le README écrit `interpolation={false}`, mais la prop réelle est `interpolate` ;
- la gravité « linear » des addons est décrite comme décroissante, alors que le code calcule `strength * d / range`, donc une force croissante ;
- `<boxBufferGeometry>` est périmé.

## À quoi ça sert pour nous
On l'utilise pour les plans physiques (chutes, rebonds, effondrements, attractions). Pour la vidéo, ce qui compte c'est `paused`, `step(1/fps)` et `takeSnapshot`, qui permettent un rendu déterministe.

## Notes dérivées
[[React Three Rapier]], [[3D - Physique et particules pour vidéo]], [[React Three Fiber]]

## 💎 À retenir
Défauts : g = −9.81, `timeStep` 1/60, `interpolate` true, colliders `cuboid`, delta clampé à 0,5 s. Toujours vérifier une prop dans le code avant de faire confiance au README.
