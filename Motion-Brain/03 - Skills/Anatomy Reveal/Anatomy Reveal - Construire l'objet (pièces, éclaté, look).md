---
type: skill
source: annnguyentt/anatomy-reveal-skill
url: https://github.com/annnguyentt/anatomy-reveal-skill/blob/main/references/object.md
licence: MIT
tags: [motion, product-reveal, vue-eclatee, isometrique, modelisation, materiaux, look, svg]
---
# Anatomy Reveal - Construire l'objet (pièces, éclaté, look)

> Avant le film, l'objet : une **spec** tirée d'une photo ou d'un nom, puis une construction pièce par pièce en **solides convexes** aux vraies dimensions (mode 3D du kit Anatomy), qui doit tourner sous tous les angles et s'éclater sans que rien ne traverse rien. Rendu : encre sur papier chaud.

## Quand l'utiliser
- Préparer une vue éclatée crédible (ordre de démontage, courses, délais).
- Décider quoi montrer en macro et quelle « fonction » animer dans un film produit.

## Règles clés

### De la photo ou du nom à la spec (`inputs.md`)
- **Cas A, une image** : lire région par région (silhouette, proportions mesurées en pixels, matériaux, couleurs, décor, commandes, ports, vis). Si le produit est identifiable, chercher ses vraies dimensions (la photo décide la finition, la recherche décide taille et structure). Sinon **mettre à l'échelle depuis un élément connu** : port USB-C **8,4 mm** de large, panier de porte-filtre **58 mm**, monture d'objectif ≈ **60 mm**, téléphone ≈ **72 mm** de large. Énoncer l'hypothèse.
- **Cas B, un nom** : préciser modèle, génération, variante (ambigu → la plus courante, et le dire). Collecter les nombres (dimensions hors tout et secondaires, **comptes** de boutons, ports, vis, ouïes), le comportement (ce qui tourne, glisse, s'ouvre) et l'intérieur (**les teardowns donnent l'ordre d'éclatement**).
- **La spec, en quelques lignes, avant tout code** : objet, taille, matériaux, ce qui bouge, l'intérieur, pièces par sous-ensemble, fonctions du film. La montrer à l'utilisateur si elle repose sur des suppositions.

### Repère et groupes (`object.md`)
- Unités monde = **vrais millimètres**. Repère direct : x = droite de l'objet, y = son avant (face au spectateur à yaw 0), z = haut. Vérifier x × y = z, sinon toutes les vues sont en miroir.
- Origine du groupe racine au **centre visuel** de l'objet (les tumbles tournent autour du milieu).
- La scène tient dans une sphère de `FILM.radius` ≈ **0,8 × la plus grande dimension**. Les traits du kit ne changent pas d'échelle : ils restent des filets à 8×.
| Groupe | Usage |
|---|---|
| `free` | la racine, orientée à chaque frame (yaw, pitch, roll) |
| `slide` | un sous-ensemble d'éclatement : `assembly(name, direction, travel, delay, parent)` ; aussi tiroirs, cartes, coussins |
| `hinge` | portes, couvercles, bras pliants : un axe par un point, une plage en degrés |
| `turn` | cadrans et couronnes |

### Pièces convexes, contacts affleurants
- Primitives : `prismX/Y/Z` (polygone convexe extrudé), `round` (cylindre ou cône), `T.ball` avec méplats.
- **Une forme concave = plusieurs pièces convexes** : une plaque à ouverture rectangulaire = quatre morceaux ; une arche = une chaîne de coins.
- Les pièces se touchent **à fleur ou avec un jeu, jamais enfoncées** : `T.build` lève `interlock A × B`.
- **Coques creuses** : ce qui doit sortir ne peut pas être dans un solide. Boîtiers en « plats » : plaque de face, bord en morceaux, plaque de fermeture.
- Ouvertures (grille, écran, gorge d'objectif) : face pleine + dessin sombre en `T.plane`.

### Formes par type (`objects.md`)
| Forme | Construction |
|---|---|
| Corps tourné (bouteille, bouilloire, objectif) | pile de troncs `round` à `r: [r0, r1]`, ou `T.lathe` ; **8–14 bandes** pour que le contour se lise courbe |
| Anneau, poignée, arche | chaîne de prismes en coin partageant leurs plans de joint |
| Tube courbé, câble, bec | `T.tube` à courbes douces, ou rondins courts joints par de petites billes |
| Formes organiques (tige de chaussure, selle) | plusieurs pièces convexes affleurantes, découpées comme les coutures d'un fabricant |
| Textiles | dalles épaisses très arrondies + plans de texture (hachures, piqûres) |
| Choses fines (étiquettes, pétales) | prismes de **0,3–1 mm** |

Grands objets (voiture, piano) : taille réelle, mais quelques centaines de pièces au plus ; concentrer le détail sur les 2–3 régions visitées par les macros.

### Ce qui s'éclate, par famille
| Famille | Sous-ensembles | Fonction animée |
|---|---|---|
| Électronique | coque, pile d'écran, cartes, batterie, boutons, vis | porte, carte, molette, bouton |
| Cuisine | corps, couvercle, poignée, bec, base, résistance, joints | le couvercle se lève, un interrupteur bascule |
| Chaussures et sacs | semelles, empeigne, languette, lacets, œillets | les lacets se desserrent, un zip court |
| Meubles | pieds, traverses, assise, dossier, ferrures | un bras de lampe se plie, un tiroir glisse |
| Instruments | corps, manche, frettes, micros, mécaniques | une mécanique tourne, un piston s'enfonce |
| Montres et bijoux | boîtier, lunette, verre, cadran, aiguilles, mouvement, couronne | la couronne tourne, le fermoir s'ouvre |
| Emballages | bouchon, pompe, col, corps, étiquette | le bouchon se dévisse |
| Naturel (fruit, fleur) | couches de l'extérieur vers l'intérieur | s'ouvre selon ses coutures naturelles |

Objet sans intérieur (pièce, ornement) : l'anatomie est ses **couches de fabrication**. Objet sans pièce mobile : l'éclatement sert de fonction, ou une orbite lente d'un détail.

### S'éclater proprement
- **Dans toute direction de sortie, la pièce de devant mène** : elle part plus tôt (`delay` plus petit) et va plus loin.
- Pièces qui vont vers le centre : leur parent doit d'abord sortir.
- Sortie latérale : dégager le volume balayé du voisin (une charnière balaie une dalle).
- Voisins parallèles : environ **1,5 mm** de jeu.
- **Courses** : pièces internes **8–30 mm**, externes **30–60 mm**, décor qui s'envole **40–80 mm**.
- Lire l'éclaté à l'angle du film : un objet long s'étale le long de son axe ; une colonne veut l'essentiel de la course en z, vue inclinée de **20–30°**.
- **Preuve** : `node object/scan-apart.mjs <yaw> <pitch>` depuis **cinq vues** (face, dos, dessus, dessous, côté) jusqu'à « aucune paire ne se traverse, aucun choix forcé », puis `node motion/scan.mjs` sur le film. `npm run check` enchaîne les vues (−35/15, 0/5, 140/20, 90/−20, −20/70).

### Le look (`look.md`)
- **Papier** construit en CSS seul, sans bitmap : base **`#f1ece2`**, grain fin et longues fibres par tuiles SVG `feTurbulence`, marbrure lente, tache plus claire là où est l'objet (canal `glow`), léger vignettage chaud.
- **Plaque** (numéro de figure, titre, indice, readout) en petite mono à l'encre sombre ; `--no-plate` la retire.
- **Matériaux** : chaque pièce nomme un matériau = une rampe de **19 couleurs** par thème (papier, face, dessus, 4 tons d'ombre, tons éclairés, tons de trait, tubes). Disponibles : `gold`, `chrome`, `steel`, `gunmetal`, `brass`, `copper`, `rubber`, `glass`, `pcb`, `sensor`, `signal` (rouge d'accent), `porcelain`, `lavender`, `knit`, `coffee`, `bean`, `milk`, `smoke`.
- Nouvelle couleur : nouvelle entrée dans `T3_MATERIALS` (`kit/turn.mjs`), rampe **ordonnée du sombre au clair**. Recoloration pour un seul film : règle dans `motion/look.css`.
- **Traits** : 0,6 px à tout zoom ; `hi` pour le sujet, `mid` et `faint` pour les grandes pièces douces.
- **Le petit détail est la raison d'être d'un macro** : têtes de vis, moletages, chiffres, piqûres, trame. Chaque région visitée par un plan en a besoin.

## Patterns / Code
La spec type (extrait de `inputs.md`) :
```
Object: dual-boiler espresso machine with a built-in conical burr grinder (brushed steel)
Size: 380 × 415 × 470 mm with the hopper; control head 94 mm deep; group head 80 mm across
Moves: portafilter twists 30° to unlock and drops; gauge needle rises; knobs turn
Inside: coffee boiler, steam boiler, vibration pump, solenoid valve, grinder motor, control board
Film features: hopper and gauge in macro (needle rises), steam knob turns, portafilter unlocks and back
```
Itération sur l'objet :
```sh
node object/test-page.mjs --light
node object/shots.mjs object/test-light.html out/t/a '{"yaw":-35,"pitch":12}' '{"yaw":-35,"pitch":20,"apart":1}'
node object/scan-apart.mjs -35 15
node object/build.mjs && node object/build.mjs --light     # figure.html et figure-light.html
```
Recoloration locale :
```css
.iso.mo [data-mat="lavender"] { --anatomy-shade-0: #b9aee0; }
```
(Valeur d'exemple ; la forme du sélecteur est celle de `look.md`. (complément))

## Pièges à éviter
- Échantillonner les pixels de la photo dans le dessin, la décalquer ou l'incruster.
- Enfoncer une pièce dans une autre « pour que ça tienne » : le build refuse ; déplacer ou couper la pièce.
- Oublier `normal` sur un `T.plane`, ou inverser `u` (droite du dessin) et `v` (son bas), **vus de l'extérieur de la face**.
- Dessiner le logo du fabricant sans que ce soit demandé : marquages génériques par défaut ; les noms de produits appartiennent à leurs propriétaires.
- Le kit embarqué est une **copie modifiée** d'Anatomy (matériaux en plus, deux crochets de debug) : ne pas la remplacer par le kit amont sans vérifier.

## Liens
[[Anatomy Reveal - Index]] · [[Anatomy Reveal - Pipeline du film de révélation produit]] · [[Anatomy - Limites et mode 3D]] · [[Anatomy - Ordre de peinture et ombrage 4 tons]] · [[Anatomy - Mouvement et interaction]] (règles d'ordre du stagger) · [[Anatomy - L'objet est l'explication]] · [[Couleur et contraste]] · [[3D - Scène produit 3D animée pour vidéo]]

## 💎 À retenir
- **Spec d'abord** : dimensions réelles, comptes réels, ordre de démontage tiré d'un teardown.
- Tout est **convexe et affleurant** ; ce qui sort vit dans une coque creuse.
- Éclaté : **la pièce de devant part plus tôt et va plus loin** ; internes 8–30 mm, externes 30–60 mm.
- Le papier `#f1ece2` et ses fibres sont du **CSS/SVG pur** : aucun bitmap dans tout le pipeline.
