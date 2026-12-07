---
type: skill
source: iart-ai/explainer-video-skills
url: https://github.com/iart-ai/explainer-video-skills
licence: MIT
tags: [explainer, isometrique, 2.5d, css-3d, svg, threejs, orthographic, vue-eclatee, infographie]
---
# iArt — Isométrique 2.5D (`isometric-animation`)

> Scènes isométriques pour explainers et infographies : calques empilés, blocs extrudés, vues éclatées, grilles, en CSS 3D, en polygones SVG ou en vrai 3D sous caméra orthographique.

## Quand l'utiliser
Pile technologique qui se construit de bas en haut, vue éclatée qui s'ouvre puis se réassemble, ville ou baie de serveurs isométrique, illustration iso fixe à laquelle on veut donner une vie discrète (dérive de caméra, parallaxe, survol).

## Règles clés
- **Choisir une convention et s'y tenir** :

| Convention | Axes au sol à l'écran | Ratio de tuile | Usage |
|---|---|---|---|
| Isométrie vraie | ±30° | 1,732 : 1 | CSS 3D, polygones SVG, Three.js |
| Dimétrique 2:1 (« pixel iso ») | ~26,57° = `atan(0.5)` | 2 : 1 | tuiles, sprites, cartes |

- **Projection parallèle** : pas de `perspective` en CSS, `OrthographicCamera` en Three.js. Une `PerspectiveCamera` n'est pas isométrique.
- **Ombrage par face, lumière fixe** : dessus le plus clair, face gauche moyenne, face droite la plus sombre (ex. `#3a9bff` / `#2c78c8` / `#1f5896`). C'est ce qui vend le volume.
- **Monter le long de Z, ne jamais mettre à l'échelle** pour simuler la hauteur.
- Construire selon la **position physique** (calque du bas d'abord), pas selon l'ordre du DOM.
- Dérive de caméra minuscule et lente : un grand mouvement révèle que le plan est plat.

| But | Mécanisme | Valeurs |
|---|---|---|
| Construction de calques | opacité + montée en Z depuis 60 px plus bas | `back.out(1.4)`, 0,5 s, stagger 0,12 s |
| Tour | les étages tombent de bas en haut | `back.out(1.5)`, stagger 0,15 s |
| Éclater / assembler | variable partagée `--gap` (90 → 40) | `power3.inOut`, 0,7-1 s |
| Dérive de caméra | `rotationZ: "+=3"` en yoyo | `sine.inOut`, 6-12 s |
| Parallaxe | décalage ∝ profondeur (`8 px × z/40`) | `power2.out`, 0,6 s |
| Survol | `translateZ(12px)` + ombre | 0,25 s |
| Grille | lignes plates tracées au dashoffset | 0,6 s, stagger 0,02 s |

Choix d'outil : CSS 3D pour quelques blocs avec du texte net sur les faces · **SVG en polygones** pour beaucoup de petits blocs (l'ordre de peinture fait la profondeur, aucun z-fighting) · Three.js orthographique dès qu'il faut occlusion, ombres réelles ou rotation.

## Patterns / Code
Grille → écran en dimétrique 2:1, et son inverse pour le picking :
```js
const sx = (col - row) * (TILE / 2), sy = (col + row) * (TILE / 4);
const col = (sx / (TILE / 2) + sy / (TILE / 4)) / 2, row = (sy / (TILE / 4) - sx / (TILE / 2)) / 2;
```
Isométrie vraie, monde → écran (`y` vers le haut) :
```js
const c = Math.cos(Math.PI / 6), s = Math.sin(Math.PI / 6);
const sx = (x - z) * c, sy = (x + z) * s - y;
```
Bloc en SVG :
```html
<polygon points="60,10 110,40 60,70 10,40"   fill="#3a9bff"/>  <!-- dessus -->
<polygon points="10,40 60,70 60,130 10,100"  fill="#2c78c8"/>  <!-- gauche -->
<polygon points="110,40 60,70 60,130 110,100" fill="#1f5896"/> <!-- droite -->
```
Three.js : `new THREE.OrthographicCamera(-d*aspect, d*aspect, d, -d, 0.1, 100)` avec `position.set(10, 10, 10)` et `lookAt(0, 0, 0)`.
Variable animable : `CSS.registerProperty({ name: "--gap", syntax: "<number>", inherits: true, initialValue: "0" })`.

## Pièges à éviter
- **Erreur de la source sur l'angle CSS** : la skill présente `rotateX(60deg) rotateZ(45deg)` comme la paire « isométrie vraie » donnant des axes à ±30°. Or un plan tourné de 45° puis basculé de θ a ses axes à `atan(cos θ)` : à 60° cela donne 26,57°, c'est-à-dire le **dimétrique 2:1**. L'isométrie vraie demande `rotateX(54.7356deg)` (complément). La `matrix3d` fournie (0,707 / 0,409 / 0,816) correspond, elle, bien à 54,74° et non à la paire 60°/45° qu'elle prétend remplacer. Conséquence pratique : ne pas mélanger des tuiles 2:1 avec un plan à 54,74°, ni des blocs iso vrais avec la paire 60°/45°.
- Libellé posé sur le plan : lui appliquer la rotation inverse pour qu'il reste face caméra.
- Petite valeur de `perspective` : la scène se lit comme une carte 3D inclinée.
- En CSS 3D, deux faces coplanaires scintillent ; passer en SVG.
- L'exemple Three.js fait `setPixelRatio(devicePixelRatio)` sans plafond, contrairement à la règle du pack WebGL ([[iArt - WebGL - Three.js, R3F et nettoyage GPU]]).
- **Recoupements** : mêmes règles d'ombrage et de lumière fixe que [[Pixel Plays - Règles visuelles pixel art isométrique]] (2:1) ; pour des figures isométriques détaillées en SVG, les skills du vault sont plus poussées ([[Hairline - Index]], et la skill `anatomy` listée dans [[Skills installées (utilisables)]]).

## Liens
[[Three.js - Fondamentaux]] · [[Composition et hiérarchie]] · [[Chorégraphie et stagger]] · [[iArt - Explainer - Script, storyboard et diagrammes]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Une convention d'angle unique, aucune perspective, trois teintes par bloc sous une lumière fixe, hauteur par translation en Z, construction de bas en haut. Et vérifier l'angle : 60°/45° en CSS, c'est du 2:1, pas de l'isométrie vraie.
