---
type: skill
source: iart-ai/webgl-animation-skills
url: https://github.com/iart-ai/webgl-animation-skills
licence: MIT
tags: [webgl, canvas, particules, confetti, neige, fumee, flow-field, curl-noise, constellation, gpu-points]
---
# iArt — Systèmes de particules (`particle-system`)

> Du canvas 2D (centaines de particules) aux `Points` GPU (dizaines de milliers) : intégration par particule, forces, champs de flux et curl noise, émission en rafale ou continue, réseau de points connectés sans O(n²).

## Quand l'utiliser
Fond de particules ou constellation, confettis et étincelles, neige, pluie, fumée, tourbillons organiques, nuages de points pilotés par des données.

## Règles clés
- **Boucle** : accumuler les forces → vitesse → position → âge → réapparition. **Euler semi-implicite** (vitesse d'abord, puis position avec la nouvelle vitesse), frottement `v *= 0.99`, et `dt = Math.min(dt, 1/30)` pour qu'un onglet figé n'explose pas la simulation.
- **Forces** = fonctions renvoyant une accélération : gravité `[0, 400]`, traînée `-v × 0.5`, attraction `strength / (d² + 100)` (le `+100` adoucit la singularité ; négatif = répulsion).
- **Champ de flux** : `angle = noise2D(x × 0.002, y × 0.002) × 2π`, vitesse 60-90 px/s ; ajouter le temps au bruit pour le faire évoluer.
- **Curl noise** : `(dN/dy, −dN/dx)` par différences finies. Sans divergence, donc sans source ni puits : les particules ne s'agglutinent jamais.
- **Rafale** (confettis, étincelles) : N particules d'un coup, angle et vitesse aléatoires, pas de réapparition. **Continu** (neige, fumée) : débit constant, réapparition à la source.

| Effet | Recette et valeurs |
|---|---|
| Confettis | 120-150 pièces, vitesse 200-600, biais vers le haut −200 à −250, **rectangles** 6-12 × 3-7 px en rotation, hauteur écrasée par `abs(cos(rot))` |
| Neige | 400 flocons, profondeur 0..1 qui règle rayon (1-4 px), chute (20-70 px/s), amplitude d'oscillation (10-40 px) et alpha (0,4-1) |
| Fumée | plusieurs petites bouffées par frame, montée 30-60 px/s, taille qui grandit de 30-60 px/s, dégradé radial qui s'estompe |
| Étincelles | rafale à vie courte, additif, fondu rapide |
| Constellation | ~120 nœuds, vitesse ±30 px/s, lien sous 140 px, opacité selon la distance |
| Traînées de flux | 1 500 particules, segment de la position précédente à la courante, voile translucide au lieu d'un effacement |

- **Réseau de points** : au-delà de ~300 particules, le test de toutes les paires meurt. Grille spatiale uniforme de cellule = rayon de lien, comparaison avec les 3×3 cellules voisines → O(n).
- **GPU** : positions dans un `BufferGeometry`, rendu `Points` + `ShaderMaterial`, animation dans le vertex shader ; `AdditiveBlending` + `depthWrite: false` pour l'éclat ; `discard` selon `gl_PointCoord` pour arrondir. 50 000 à 80 000 particules à 60 fps sans mise à jour CPU (cycle de vie bouclé par `fract()`).
- Particules interactives ou en collision : GPGPU ping-pong (`GPUComputationRenderer`).

## Patterns / Code
```js
function curl(noise2D, x, y, eps = 1e-2) {
  const n1 = noise2D(x, y + eps), n2 = noise2D(x, y - eps);
  const n3 = noise2D(x + eps, y), n4 = noise2D(x - eps, y);
  return [(n1 - n2) / (2 * eps), -(n3 - n4) / (2 * eps)];
}
```
```js
const s = 200 + Math.random() * 400, a = Math.random() * Math.PI * 2;   // confetti
out.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 200,
           rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 10 });
```
Canvas net : dimensionner à `innerWidth × DPR` avec `DPR = Math.min(devicePixelRatio, 2)` et multiplier toutes les grandeurs en pixels par `DPR`.

## Pièges à éviter
- Des disques ronds ne se lisent pas comme des confettis : il faut le rectangle plat qui se retourne.
- Chaque paire est trouvée deux fois dans la grille : ne tester que les voisins « en avant » si le coût compte.
- `Math.random()` rend la simulation non reproductible : pour une vidéo rendue image par image, utiliser un générateur à graine et une simulation fonction du numéro de frame (complément ; voir [[Général - Rendu déterministe image par image]] et [[Procédural - seeds, bruit et WFC]]).
- Reduced motion : figer ou retirer les fonds de particules en boucle ([[iArt - Web - Performance 60 fps et accessibilité]]).
- **Recoupements** : le vault couvre les particules 3D via [[three.quarks]], [[Unreal - Niagara VFX]] et [[3D - Physique et particules pour vidéo]] ; cette skill apporte le versant canvas 2D « fait main » et les recettes chiffrées. Les confettis comme récompense rejoignent [[Game feel et juice]].

## Liens
[[Three.js]] · [[Three.js - Géométrie]] · [[Three.js - Performance]] · [[iArt - WebGL - Shaders GLSL]] · [[iArt - WebGL - Three.js, R3F et nettoyage GPU]] · [[iArt - Illustration générative et canvas zéro-asset]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Canvas 2D jusqu'à quelques centaines, `Points` + vertex shader au-delà. Euler semi-implicite avec `dt` plafonné, curl noise pour un mouvement fluide, grille spatiale pour les liens, et le détail qui vend l'effet (rectangle qui se retourne, profondeur des flocons).
