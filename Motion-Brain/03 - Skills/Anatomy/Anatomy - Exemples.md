---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/tree/main/examples
licence: MIT
tags: [motion, svg, isometrique, exemples, webgl, vue-eclatee, react, reference]
---
# Anatomy - Exemples

> Les **huit exemples complets** livrés avec la skill : ouvrir le plus proche avant de commencer. Les exemples sans framework se construisent avec `node examples/<nom>/build.mjs` (page HTML autonome à côté du script ; `--light` pour le thème clair). Le banc d'essai est la barre de qualité du **dessin** ; le Raptor celle des **shaders**.

## Quand l'utiliser
- Choisir un point de départ selon ce qu'on veut montrer (mécanisme simple, écran, coupe, éclaté, eau/lumière, React, morphing, 3D).

## Règles clés
| Exemple | Ce que c'est | Taille | Référence pour |
|---|---|---|---|
| `dial-indicator/` | Comparateur à cadran sur son pied | ~300 lignes en tout | Le plus petit ; boucle vanilla complète (tour, pointeur, clavier) |
| `desk-computer/` | Ordinateur de bureau, clavier utilisable ; la ligne tapée s'affiche sur un écran CRT dessiné dans le plan de la façade ; l'image se réduit à une ligne puis un point à l'extinction | ~85 solides, ~850 paths | Écrans et contenu sur des faces |
| `arcade-cabinet/` | Borne d'arcade, panneau latéral retiré ; une pièce vole dans la fente, roule dans la goulotte à la vitesse d'un disque sur une pente de 30°, déclenche le contact ; l'impulsion parcourt le câble tronçon par tronçon ; le CRT chauffe, s'autoteste, lance un mode démo | Hero, ~240 solides, 15 câbles | Caméra d'une vue en coupe, pièces mobiles reconstruites dans la page depuis le même module que le build |
| `raptor-engine/` | Moteur-fusée suspendu dans un banc ; se démonte en **11 sous-ensembles** (ressorts en stagger, re-tri de profondeur par frame) ; panache, choc, éclaboussure et vapeur en WebGL entre SVG arrière et avant | ~270 solides, 478 items triés | Tuyauterie dense, ombrage lisse, fondus, éclaté, audit complet |
| `ripple-tank/` | Cuve à ondes scolaire au-dessus d'un écran de papier, vue à 44° ; deux couches WebGL (lumière, ombres et caustiques sur le papier ; reflets de l'eau) pilotées par un modèle pur de dispersion et d'optique (`model.mjs`) | 2 couches WebGL | Shaders calés sur les plans iso, `settle` sur fréquence et écartement |
| `test-rig/` | Figure de production (React/Next) : bouton de verre sur chariot à ressorts, palpeur sur rail, comparateur qui lit l'inclinaison | 53 solides, ~470 paths | **Barre de qualité du dessin** ; découpage serveur/client |
| `spot-plate/` | Seconde figure de production : six paires de gouttes de verre, chaque paire dessinée depuis un champ de distance (deux gouttes plus proches que `merge` fusionnent) ; un éventail de cales règle `merge` | React | Formes qui se fondent l'une dans l'autre, une commande pour plusieurs pièces |
| `turning-dial/` | Mode 3D : cadran à combinaison qui tourne en vraie 3D, petite main robot ; LED WebGL, flaque de lumière et étincelles qui suivent les pièces | ~90 pièces vives ; `stress.mjs` ≈ 380 pièces | Mode 3D bêta, mesure de performance |

Figures de production citées dans la skill (table concept → objet) : traceur à portique, serrure à goupilles, meuble à sept tiroirs, tampon à clous et peignes, gabarit de profil, studio photo. Voir [[Anatomy - L'objet est l'explication]].

Le Raptor et la borne d'arcade s'impriment aussi (PDF A4 poster / dessin / détaillé), voir [[Anatomy - Limites et mode 3D]].

## Patterns / Code
```sh
node examples/dial-indicator/build.mjs            # écrit dial-indicator.html
node examples/dial-indicator/build.mjs --light    # écrit dial-indicator-light.html
node examples/raptor-engine/build.mjs --audit     # doit finir par "audit passed"
```
Découpage type d'un exemple dense (Raptor) : `build.mjs` (géométrie + audit + page), `live.js` (boucle, ressorts, WebGL), `<nom>.css`, `sheet.mjs` (spécification d'impression). Exemple React (banc d'essai) : `rig.ts` (modèle pur), `view.ts` (caméra), `geometry.ts` (statique), `pose.ts` (ce qui change par frame), `art.tsx` (serveur), `live.tsx` (client).

## Pièges à éviter
- Partir d'une page blanche : la skill demande explicitement d'ouvrir l'exemple le plus proche.
- **Copier l'objet** d'un exemple : on reprend la finition et la structure du code, on invente l'objet pour son sujet.
- Les pages HTML construites pèsent lourd (Raptor ≈ 1,6 Mo, borne ≈ 1 Mo) : normal, tout est inline.

## Liens
[[Anatomy - Index]] · [[Anatomy - Flux de travail]] · [[Anatomy - Kit iso (solides, lathe, tube, WebGL)]] · [[Anatomy - Mouvement et interaction]] · [[Anatomy Reveal - Index]] (son gabarit réutilise ce kit)

## 💎 À retenir
- Simple → `dial-indicator` ; écran → `desk-computer` ; coupe → `arcade-cabinet` ; éclaté et tuyaux → `raptor-engine` ; eau et lumière → `ripple-tank` ; React → `test-rig` ; morphing → `spot-plate` ; 3D → `turning-dial`.
- Deux barres : **banc d'essai** pour le dessin, **Raptor** pour les shaders.
