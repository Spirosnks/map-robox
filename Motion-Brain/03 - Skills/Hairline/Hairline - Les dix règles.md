---
type: skill
source: lucasmarkes/hairline
url: https://github.com/lucasmarkes/hairline/blob/main/skills/hairline-create/rules.md
licence: MIT
tags: [motion, svg, isometrique, interaction, pointer, micro-interaction, regles, spring, stagger]
---
# Hairline - Les dix règles

> Les dix règles de l'étude derrière Hairline (lucasmarkes.com/lab/hairline). Dans la skill ce ne sont **pas des conseils** : une figure qui en casse une n'est pas finie. Chacune a un énoncé, une façon de la tenir avec le moteur, et des motifs de rejet. Elles valent pour toute micro-interaction SVG pilotée par le pointeur.

## Quand l'utiliser
- Comme **check-list de revue** d'une illustration interactive (survol, drag, scrub), Hairline ou non.
- Pour régler un scintillement au survol (règle 01), un stagger qui « fait la queue » (02), un état de repos mort (05).

## Règles clés

| # | Nom | Énoncé | Valeurs / comment la tenir | Rejet si… |
|---|---|---|---|---|
| 01 | **hit** | Les zones de hit ne bougent pas | Tester le pointeur contre la pose de **repos** ou la pose **cible**, jamais la pose affichée. `unproj(C, sx, sy, 0)` projette le pointeur sur le sol (immobile). Lire la cible du ressort (`.t`), pas sa position (`.x`). | le pointeur immobile sur un bord mobile fait osciller ; la figure mesure le DOM (`getBoundingClientRect`, `elementFromPoint`, `:hover`) ou pose ses propres listeners |
| 02 | **order** | Stagger par distance | `delay = |i − a| × step`, step **30–60 ms** ; `tset(tween, target, now, Math.abs(i - a) * step)` | ordre d'index quel que soit l'élément touché ; tout part en même temps ; step si long que le dernier part après l'arrivée du premier (file d'attente) |
| 03 | **reach** | Borner la portée | Falloff avec plancher (Terrain : 1 → 0,31 à 42 % du rayon → 0,09 au-delà) ; `clamp` chaque levée/écart/inclinaison ; `fit` la caméra sur la pose la plus extrême | à intensité 1 la figure se disloque, se chevauche ou sort du cadre 400 × 320 |
| 04 | **accent** | Le trait est le seul surlignage | `el.sil.classList.toggle("hi", active)` ; points `dot` / `dot m` / `dot off`. Au repos **une** marque brillante ; quand le pointeur choisit, elle cède le brillant à l'élément choisi | couleur, fill, opacité, dégradé, filtre, ombre, épaisseur propre ; deux endroits brillants à la fois ; brillant décoratif |
| 05 | **rest** | Le repos est dessiné, jamais plat | Valeur de repos non nulle et non uniforme (dune de Terrain = 2 gaussiennes ; cartes de Riffle inclinées de **12°**) + une marque brillante. Empty state : l'objet est entier et composé, c'est ce qu'il contient qui manque | grille plate, rangée parfaitement régulière ; « repos » et « rien de rendu » se ressemblent |
| 06 | **honesty** | Construction honnête | Plaques opaques remplies de la couleur de fond ; ajouter du fond vers l'avant ; guides `dash` ajoutés **avant** leur plaque ; si l'ordre de profondeur change, déplacer le groupe (`a.after(b)`), ne pas redessiner | une arête lointaine traverse un solide proche ; ordre de peinture = ordre du code |
| 07 | **cost** | Les boucles dorment hors écran | Tout mouvement dans `register(stage, tick)` ; `tick` renvoie `true` seulement tant que ça bouge ; `wake()` après une entrée. La boucle s'arrête au repos, dort hors écran, et pose tout d'un coup sous reduced motion | timer, `requestAnimationFrame` ou animation CSS maison ; `tick` toujours `true` ; path réécrit sans changement de valeur |
| 08 | **clock** | Deux horloges | Changement **discret** (quel élément) : ease-out long **700 ms** sur `cubic-bezier(.32, .72, 0, 1)`. Entrée **continue** (où est le pointeur) : ressort **k 100 · c 18 · m 1** | un tween suit la position du pointeur ; un ressort anime un choix ; durées/constantes inventées ; **quoi que ce soit de linéaire** |
| 09 | **radius** | Arrondir chaque coin, puis dessiner moins | Solide = enveloppe de 2 anneaux arrondis (haut, base) : **une silhouette + un pli** (crease) 1–2 unités à l'intérieur. Arêtes verticales jamais tracées. Brillant dehors, terne dedans | boîte à douze arêtes ; coin vif ; traits intérieurs aussi brillants que la silhouette |
| 10 | **quiet** | Pas de mots dans la figure | La géométrie porte l'identité (un poinçon, un code de points, une arête brillante). Les noms vont au read-out (`read.textContent`), quelques caractères : `cell 4·2`, `08`, et `rest` au repos | texte, chiffres, icônes, flèches, logos dans le SVG ; figure incompréhensible sans read-out ; read-out = une phrase |

### Précisions utiles
- **01, pièces à hauteurs différentes** : un seul plan fixe ne suffit pas (le pointeur au-dessus d'un sommet levé retombe sur le plan *derrière* la pièce). Tester la pose de repos de chaque pièce : pour une rangée, la pièce dont le centre de repos `P(…)[0]` est le plus proche du x écran ; pour des pièces étagées, `unproj` sur le sommet de repos de chacune.
- **08, pourquoi un ressort pour le continu** : la cible bouge à chaque frame, un ease chronométré serait toujours en train de la poursuivre.
- **09, grands arrondis** : `rings` fait 4 pas par coin (rond complet = 16 côtés), visibles dès que le rayon écran dépasse ~20 unités de viewBox (r × S). Au-delà, construire les anneaux avec plus de pas : `rrect(x0, y0, x1, y1, r, 14)`.
- **10, exceptions** : une figure faite **à partir d'une marque** (la marque *est* l'objet, construite en solide) ; un glyphe qui est tout le sujet (Query : un point d'interrogation fait d'une barre pliée et d'une bille).

### Le cadre (commun à toutes les figures)
- viewBox **400 × 320**, figure centrée vers **(200, 166)** avec `fit`.
- Caméra `Cam(45, 0.5, S)` : vue 2:1. On change `S` (1,42 à 2,12 dans les figures de référence), pas l'angle.
- Silhouette lisible à **240 px** de large ; au-delà d'une centaine de solides, ou avec des pièces < 10 unités, ça ne passe plus.
- **≤ 200 lignes** : une figure plus longue contient en général deux idées.
- Tour : 3 à 6 points de viewBox, terminé par `null` (retour au repos).
- `mount` ne garde aucun état hors de lui ; `destroy` laisse le SVG vide et rien qui tourne.

## Patterns / Code
```js
// 02 + 08 : choix discret, stagger par distance (pattern Riffle)
items.forEach((it, i) => tset(it.tw, i === a ? 1 : 0, now, Math.abs(i - a) * step)); // step 30–60 ms

// 01 + 08 : entrée continue, hit sur le sol, un ressort par pièce (pattern Terrain)
const over = unproj(C, sx, sy, 0);               // plan z = 0, ne bouge jamais
c.sp.t = HMAX * falloff(Math.hypot(dx, dy) / R); // on écrit la cible, stepS() fait le reste

// 03 : falloff borné de Terrain
const falloff = (u) => u <= 0 ? 1 : u <= 0.417 ? 1 - (u / 0.417) * 0.6875
  : u <= 1 ? 0.3125 - ((u - 0.417) / 0.583) * 0.2185 : 0.094;
```
Équivalent CSS de l'horloge discrète (complément) : `transition: transform 700ms cubic-bezier(.32,.72,0,1)`.

## Pièges à éviter
- Tester le survol contre la géométrie affichée → boucle de scintillement (le cas d'école de la règle 01).
- Utiliser un tween pour suivre le pointeur, ou un ressort pour un choix : c'est l'inverse.
- 700 ms est **long** pour de l'UI classique (Emil Kowalski vise < 300 ms pour les interactions fréquentes, voir [[Emil Kowalski - Index]]) : ici c'est assumé parce que la figure est une illustration contemplative, pas un contrôle. Ne pas transposer ce 700 ms sur un bouton ou un menu.
- Laisser le repos symétrique « parce que c'était facile ».

## Liens
[[Hairline - Index]] · [[Hairline - hairline-create]] · [[Hairline - Package (33 figures, options, thème)]] · [[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Accessibilité du mouvement]] · [[Composition et hiérarchie]] · [[lucasmarkes-hairline]]

## 💎 À retenir
- **Hit sur le repos ou la cible**, jamais sur l'affiché.
- **Deux horloges** : discret = 700 ms `(.32,.72,0,1)` ; continu = ressort 100 · 18 · 1. Rien de linéaire.
- **Stagger = distance × 30–60 ms**, portée bornée par un falloff à plancher.
- **Un seul accent**, qui se déplace ; un **repos composé** qui sert de vignette ; zéro mot dans le dessin.
