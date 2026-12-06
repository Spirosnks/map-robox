---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved)
tags: [kinetic-typography, 3d, three.js, effects, fonts]
---
# Motion Video Director — Typo, 3D et catalogue d'effets

> Le vocabulaire visuel du skill : systèmes de paires typographiques, effets de kinetic type chiffrés, recettes 2D↔3D, langage de caméra 3D, et catalogue des motion graphics dessinables en code.

## Quand l'utiliser
Au style board et à la construction des scènes.

## Règles clés

### Typographie
- **Paires qui marchent** : (a) grotesk ultra-fine pour les mots de liaison + grotesk black pour le mot-clé ; (b) grotesk black épaisse + marqueur manuscrit + accent script ; (c) une seule display géométrique, contraste par la taille ; (d) titre serif + petits labels sans pour du SaaS premium.
- Hiérarchie par **taille, graisse, couleur**, pas par nombre de polices (max 2 + 1 script). Mot-clé = **2-4× la taille** des mots de liaison, ≤ 1 mot-clé par groupe, qui reçoit la couleur d'accent/dégradé/glow.
- Placement : les captions orbitent autour du sujet (visage/mains), ne couvrent jamais yeux/bouche, changent de position par groupe pour guider l'œil, restent en safe zone.
- Finitions : dégradé vertical 2 stops, ombre `0 4px 12px rgba(0,0,0,.35)`, glow = copie floutée derrière (8-24 px, couleur d'accent, 60-80 %), grain 3-6 % pour un look film.

### Kinetic type (valeurs)
| Effet | Valeurs |
|---|---|
| Blur-in par mot | blur 12 → 0 px, opacité 0 → 1, y +20 → 0, **180-250 ms**, easeOutCubic |
| Stagger par lettre | 20-40 ms |
| Tracking collapse (lockup logo) | 0,6 em → 0 |
| Word swap | même emplacement (« Zero Alignment → Zero Momentum ») |
| Scramble/decode | glyphes aléatoires → texte final, police mono |
| Compteur | 38 → 48 → 50, ease-out, tick SFX |
| Echo trail | 3-6 copies décalées en couleur d'accent, opacité décroissante (= flou de mouvement coloré) |
| Autres | typewriter, mask reveal, texte derrière le sujet (matte), texte sur chemin/arc 3D, dissolution lettre par lettre, morph en badge circulaire, animation d'axes de variable font |

### 3D « quand ça compte »
- 2D par défaut ; **3D pour les moments héros** (révélation, produit, stat, logo, transition) : max **1 gros temps 3D toutes les 5-10 s** à intensité ≤ 3.
- **Pop 2D → 3D** : un calque plat s'incline (`rotateX 10-25°`, `rotateY 15-35°`), prend de l'épaisseur (extrusion 8-30 px, côtés plus sombres), ombre + rim light, dolly/orbite, puis se re-aplatit au temps suivant. En Canvas : 2.5D (perspective + copies décalées) ; en [[Three.js]] : plans texturés par `CanvasTexture`.
- **Collapse 3D → 2D** : objet ombré (écran, téléphone) qui devient line-art (trait noir 6-10 px, fond blanc) → la caméra traverse l'écran vers la scène suivante.
- Outils Three.js : `ExtrudeGeometry`/`TextGeometry`, `MeshPhysicalMaterial` + `RoomEnvironment` (chrome/verre), `EffectComposer` (bloom, DOF, grain). Profondeur des détourages : sujet z=0, texte derrière z=−1, particules z=+1.
- **Caméra** : push lent 0,5-2 %/s sur les plans tenus ; dolly rapide + flou de mouvement pour les transitions ; orbite 20-40° pour un produit ; mise au point (DOF) pour déplacer l'attention ; **FOV 30-45° = premium, 60-75° = énergie**.
- Flou de mouvement simulé : moyenne de **4-8 sous-frames**. WebGL sans GPU : `--use-angle=swiftshader`. Scènes lourdes : [[Blender]] headless `blender -b scene.blend -P build.py -a`.

### Catalogue motion graphics
- Formes/UI : boîtes de sélection type outil de design (poignées), clics de curseur, toggles, bulles de chat, notifications, bouton Follow → « Following ✓ », barres de progression, compteurs, graphiques qui se dessinent.
- Textures/looks : halftone, N&B + couleur spot, papier/papier déchiré, encre (p5.brush), grain, scanlines, film burn, bokeh, light leaks, néon, duotone.
- Objets : stickers qui se décollent, polaroids, scotch, emoji, flèches (main/néon), pluie de billets/confettis, particules, icônes Lottie.
- Personnages : 2D riggés (os/IK en Canvas), personnages [[Lottie]], model sheet cohérent.

### Sourcing de polices
Fontshare (Satoshi, Clash Display, General Sans, Cabinet Grotesk, Switzer), Open Foundry (OFL), Free Design Resources, Typedump, Dirtyline Studio, Font Playground (tester les axes variables), Google Fonts (Inter, Poppins, Anton, Archivo Black, Permanent Marker, Caveat Brush, Space Mono). **Toujours lire la licence** et la consigner ; ne jamais livrer une police non vérifiée.

## Pièges à éviter
- Plus de 2 familles + 1 script : bouillie.
- 3D partout : on dilue le moment héros.
- Bloom/glow trop forts : détails mangés (voir [[Claude Motion - Web sims vers vidéo 60 fps]]).

## Liens
[[Typographie animée]] · [[Kinetic typography]] · [[Three.js]] · [[React Three Fiber]] · [[Motion Video Director - index]]

## 💎 À retenir
Mots de liaison discrets, mot-clé 2-4× plus gros et seul à porter l'accent. 2D par défaut, un pic 3D toutes les 5-10 s.
