---
type: skill
source: lucasmarkes/hairline
url: https://hairline.lucasmarkes.com/skills
licence: MIT
tags: [motion, svg, isometrique, interaction, pointer, skill, agent, verification]
---
# Hairline - hairline-create

> Skill pour agent (`/hairline-create <idée>`) qui dessine **une** figure isométrique au trait répondant au pointeur, sur le moteur de `@lucasmarkes/hairline`, et la livre en **un seul fichier HTML** autonome (`hairline-<nom>.html` : figure, slider d'intensité, bascule de thème, bouton play qui joue le « tour »). L'agent n'écrit que la figure ; le moteur (`kernel.js`) et la page (`bench.html`) sont figés.

## Quand l'utiliser
- Une illustration interactive sur mesure (carte de fonctionnalité, empty state, héros discret) dans le style Hairline.
- Quand on a l'idée (« un rate limiter ») mais pas encore la métaphore-objet.
- Fonctionne sur tout agent qui lit des skills (Claude Code, Cursor, Codex…). Pas de `npm install` ; Node ne sert qu'aux vérifications.

## Règles clés

### Les 6 étapes
| Étape | Contenu |
|---|---|
| 0. Source | Seulement si un `.svg` est fourni : `read.mjs` → image + fiche de mesures, puis questions de `source.md` (voir [[Hairline - hairline-adopt]]) |
| 1. Concept | Proposer **2 ou 3 concepts d'une ligne** : *Nom. L'objet. Ce que le pointeur lui fait. Ce que dit le read-out. Où le tour s'arrête.* La personne choisit (sinon : prendre celui dont le repos est le plus fort, et le dire) |
| 2. Build | Lire `rules.md` ([[Hairline - Les dix règles]]), l'index de `kernel.js`, l'exemple le plus proche (`terrain.js` = champ continu, `riffle.js` = éléments discrets), écrire `<nom>.js`, puis `node build.mjs <nom>.js` |
| 3. Check | `node look.mjs <nom>.js --answer x,y,z --edge x,y,z` : build + validation + **8 captures sur une planche** + contrôles automatiques ; puis relire la planche avec les 14 questions |
| 4. Hand over | Livrer la page + 1 ligne chacun : la métaphore, les règles sur lesquelles elle s'appuie, le tour, ce qui n'a pas pu être vérifié |
| 5. Adjust | Sur demande de changement : n'éditer que `<nom>.js`, relancer `look.mjs`. « La dixième version est tenue à la même barre que la première » |

### Trouver le concept (`concepts.md`)
Un concept = **un objet + ce que le pointeur lui fait + ce que dit le read-out**, sur une ligne.
1. **Trouver l'objet** : quelque chose qu'on pourrait poser sur un bureau (plateau, tapis roulant, pile, planche à chevilles). Pas un diagramme.
2. **Trouver ce qui le trahit** : pour chaque type de pièce, 2–3 traits qui la rendent reconnaissable (voiture : cabine plus étroite que la caisse, pare-brise incliné, roues). Sans eux, c'est un bloc arrondi.
3. **Trouver la variable** : le nombre ou le choix qui compte (jusqu'où, lequel, à quelle vitesse).
4. **Donner cette variable au pointeur** : *où il est* = position (continu) ; *au-dessus de quoi* = choix (discret).
5. **Dessiner le repos** : déjà une composition, déjà parlant.
6. **Mots du read-out** : `cell 4·2`, `08`, `lock 3`, et `rest`.
7. **Nombre du slider** : rayon, stagger, écart, cadence ; trois valeurs dans `range`.

### Six réponses déjà éprouvées
| Réponse | Figure | Le pointeur | Horloge | Slider |
|---|---|---|---|---|
| Champ continu | Terrain | la hauteur décroît avec la distance | un ressort par pièce | rayon |
| Un parmi plusieurs | Riffle | choisit un élément, les voisins s'écartent en stagger | tweens | stagger |
| Scrub + choix | Exploded | x règle l'écart, y choisit une couche | ressort sur l'écart | écart |
| Peindre et décroître | Phosphor | excite ce qu'il traverse, les marques s'éteignent | décroissance par point | rémanence |
| Dilater le temps | Slow | le monde continue, le survol le ralentit | ressort sur la cadence | cadence |
| Pousser la caméra | Turntable | un flick, le frottement, des crans | frottement puis ressort | inertie |

### Concept faible (à abandonner ou corriger)
Mort au repos · a besoin de mots · contient deux idées · le pointeur n'a pas de raison d'être (ce serait pareil en boucle) · c'est un diagramme · c'est une icône (un cadenas pour « sécurité » n'a rien à répondre) · dépend de la couleur · illisible à 240 px.

### Cas particuliers
- **Empty state** : dessiner l'**absence**, pas un visage triste. L'outil qui cherche ou qui contient, vide : tamis à maille nue, portant de cintres nus, loupe sur feuille blanche. Le repos est toute la figure (vignette du site : 160 px). Le read-out compte jusqu'à zéro : `sieve 2 · 0`. Tour court : 2 arrêts puis sortie.
- **Depuis une marque** : la marque **est** l'objet, construite en solide ; jamais plaquée sur une face. Prévenir que la marque appartient à quelqu'un d'autre.

### La vérification visuelle (`look.md`)
Huit captures : `rest`, `answer`, `small` (240 px), `small-answer`, `low` (intensité 0, pointeur au bord), `high` (intensité 1), `dark`, `light`. Paramètres d'URL utilisables à la main : `?w=240`, `?at=x,y`, `?intensity=0..1`, `?theme=light|dark`, `?play=1`.

Attendre **1,5 s** après chargement avant capture : les traits fondent en **260 ms**, les tweens durent **700 ms**, les ressorts environ **1 s**. Fenêtre ≥ 800 × 900 (un Chrome headless < 500 px de large rogne).

Les 14 questions (oui/non) : 1 silhouette lisible à 240 px · 2 repos composé · 3 la réponse décroît avec la distance · 4 rien ne scintille · 5 brillant dehors, terne dedans · 6 rien ne transparaît · 7 un seul surlignage · 8 read-out juste et `rest` au repos · 9 rien ne sort du cadre aux deux bouts du slider · 10 les deux thèmes · 11 pas de mots · 12 page propre (console vide) · 13 l'empty state dit qu'il manque quelque chose · 14 le repos se lit encore comme la source. `look.mjs` répond seul à 8, 9, 12 et mesure une partie de 4 ; il avertit si la pose de repos couvre moins d'un **quart** du cadre (les exemples : 36 %).

## Patterns / Code
Forme d'une figure (d'après `examples/terrain.js`) :
```js
const { Cam, fit, proj, facing, rings, prism, solid, put, spring, stepS,
        unproj, pointer, register, disposer, mk } = HL;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.58);                 // vue 2:1, S choisi à l'essai
  fit(C, extremePoints, 200, 166);              // centre seulement, ne met pas à l'échelle
  const P = proj(C), front = facing(C);
  const [ring, inner] = rings(x0, y0, x1, y1, 2.6, 0.9);   // empreinte arrondie + pli
  const el = solid(svg);
  put(el, prism(P, front, ring, inner, 0, h));  // silhouette + un pli
  const B = register(stage, (dt) => { /* stepS + redraw */ return stillMoving; });
  bag.add(B.unregister);
  // pointer(stage, { move, down, leave }) ; read.textContent = "cell 4·2" | "rest"
  return { set(v) { /* nouveau nombre du slider */ }, destroy: bag.dispose };
}

hairline({
  name: "terrain",
  means: "…une phrase ≤ 140 caractères…",
  rules: [1, 3, 5],
  range: [1.5, 3, 5],          // valeur à intensité 0 / 0.5 / 1, monotone
  tour: [[150, 120], [250, 150], [200, 200], null],
  mount,
});
```
Ordre d'ajout à la caméra par défaut : `+x` descend vers la droite, `+y` vers la gauche ; le coin de plus grand x + y est le plus proche → **ajouter par x + y croissant**.

## Pièges à éviter
| Si on se surprend à… | Faire à la place |
|---|---|
| ajouter un label, un chiffre | le dire en géométrie ; les noms vont dans `read.textContent` |
| chercher une couleur, un fill, une lueur | passer un trait de `sil` à `hi` |
| écrire un timer / rAF / animation CSS | `register(stage, tick)` avec ressorts ou tweens |
| dessiner une boîte à douze arêtes | `prism` de deux anneaux arrondis |
| dessiner une pièce comme un bloc arrondi quelconque | lui donner les traits nommés dans le concept |
| faire visiter chaque pièce par le tour | 3 arrêts qui montrent 3 réponses différentes, puis sortie : « un tour est une phrase, pas un inventaire » |
| modifier le kernel ou le bench | la figure a tort, changer la figure |
| laisser entrer une deuxième idée | la couper |

- Ne pas livrer une page que le validateur rejette ; ne pas dire « vérifié » sans avoir regardé. Sans navigateur : répondre aux questions depuis le code et dire explicitement que la figure n'a **pas été regardée dans un navigateur**.
- `look.mjs` installe `playwright-core` une fois dans un dossier de cache utilisateur (`~/.cache/hairline-look` sous Linux) : à savoir avant de le lancer dans un environnement restreint.
- Incohérence interne du dépôt : les fichiers de la skill parlent encore des « six figures » du package alors que le package en compte **33** (v0.5.1). Les six d'origine restent les modèles de réponse.

## Liens
[[Hairline - Index]] · [[Hairline - Les dix règles]] · [[Hairline - hairline-adopt]] · [[Hairline - Package (33 figures, options, thème)]] · [[Général - Boucle de revue par planches contact]] · [[Chorégraphie et stagger]] · [[Easing]] · [[Anatomy - Flux de travail]] · [[lucasmarkes-hairline]]

## 💎 À retenir
- Le concept tient en une ligne : **objet + geste + read-out**. S'il lui faut un label, ce n'est pas encore un concept.
- L'agent n'écrit que `<nom>.js` (≤ 200 lignes) ; moteur et page sont intouchables.
- La **planche de 8 captures** (repos, réponse, 240 px, extrêmes du slider, deux thèmes) + 14 questions oui/non est un modèle de boucle de revue pour toute illustration interactive.
