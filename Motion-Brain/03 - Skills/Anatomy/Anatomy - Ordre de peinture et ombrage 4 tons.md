---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/blob/main/references/craft.md
licence: MIT
tags: [motion, svg, isometrique, painters-algorithm, ombrage, tons, theme, craft]
---
# Anatomy - Ordre de peinture et ombrage 4 tons

> Comment Anatomy obtient du volume sans 3D : des **solides opaques** remplis de la couleur du papier, peints **du fond vers l'avant et du bas vers le haut** (algorithme du peintre), dont les côtés prennent **4 tons selon leur orientation** plus un dessus plus clair. Les traits suivent une hiérarchie de tons avec **un seul accent**.

## Quand l'utiliser
- Tout dessin isométrique SVG fait de pièces empilées (y compris hors kit).
- Diagnostiquer « quelque chose transparaît » ou « ça fait plat ».

## Règles clés

### Ombrage en 4 tons
- `extrude` (et donc `slabOf`, `cylinder`) renvoie quatre tons de côté **par orientation** + un dessus plus clair. À garder pour tout ce qui a de la hauteur ; `flat` seulement pour les sols et incrustations de moins de 1 unité.
- Calcul (lu dans `kit/iso-kit.mjs`) : la lumière au sol est `l = (−sin a, cos a)` (a = azimut) ; pour chaque facette visible de normale `n`, `lit = (n·l + 1) / 2` puis `shade = floor(lit × 4)` borné à 0…3. Ton 0 = dos à la lumière, ton 3 = le plus éclairé.
- Les quatre tons sont **très proches** : environ **3 % d'écart de luminance** entre deux.
- Surfaces courbes : jamais d'escalier de tons ; ombrage lisse du `lathe`, bandes qui s'effilent jusqu'à rien.
- **Volume** : épaisseur réelle, chanfrein (`bevel`) qui accroche la lumière, **halo** flou sous la base et sous tout ce qui est soulevé.

Tokens par défaut (`kit/iso.css`) :
| Token | Sombre | Clair |
|---|---|---|
| `--anatomy-paper` (remplissage qui cache) | `#131313` | `#fbfbfa` |
| `--anatomy-shade-0…3` | `#0f0f0f` `#121212` `#151515` `#181818` | `#dcdcd9` `#e5e5e2` `#ededea` `#f4f4f1` |
| `--anatomy-top` | `#1c1c1c` | `#ffffff` |
| `--anatomy-lit-top` / `-lit-shade` | `#262626` / `#1d1d1d` | `#ffffff` / `#eeeeeb` |
| Traits `hi` / `mid` / `lo` / `faint` | `#d4d4d4` `#6a6a6a` `#3e3e3e` `#2a2a2a` | `#26262a` `#8a8a8f` `#b4b4b8` `#d4d4d6` |
| `--anatomy-lit` (l'accent) | `#ffffff` | `#000000` |
| Halo | `#050505` à 0,9, `blur(9px)` | `#8a8a80` à 0,32 |
| `--anatomy-weight` | `0.6px` | idem |
| `--anatomy-ease` | `cubic-bezier(.32,.72,0,1)` | idem |

### Hiérarchie des tons de trait
| Élément | Ton |
|---|---|
| Base, pieds, sols | `lo` |
| Structure : montants, rails, cadre, chariot | `mid` |
| Le sujet | `hi` |
| La pièce à regarder maintenant | `lit` (**une seule**) |
| Rainures, contours incrustés, grille de sol | `faint` |
| Graduations mineures / majeures / zéro | `lo` / `mid` / `hi` |
| Vis et rivets | points `mid` de 0,4–0,55 |
| Pli dessus/côté | `faint` (`lo` sur les pièces `hi`) |

Couleur seulement si la couleur est le sujet (`red`, `green`, `blue` pour des canaux).

### Ordre de peinture
1. La base d'abord, puis tout ce qui repose dessus.
2. À un même niveau, trier par `depthOf(centre, P)` **croissant** (loin avant près).
3. **Couper ce qui enveloppe** : ressort autour d'une tige, cadre autour d'un chariot → moitié arrière, pièce intérieure, moitié avant.
4. **Pièces mobiles** : dessinées à leur place dans l'ordre, dans un `<g transform>`. Si une pièce peut passer devant *et* derrière le même voisin, couper le voisin ou borner le mouvement.
5. Pièce verticale traversant une horizontale (montant dans un collier) : deux segments, dessous et dessus.
6. Surface en gradins : les marches les plus hautes au fond.
7. **Une coupe de clip est une arête** : aligner la section du clip sur le plan de joint et tracer un trait le long de la coupe.
8. **Figures denses : les clés viennent de la géométrie.** Au-delà de quelques dizaines de pièces qui se chevauchent, enregistrer la vraie forme de chaque item et laisser `A.settle(R, P)` mesurer la profondeur réelle partout où deux items se recouvrent (`orderKeys`). Une paire impossible à ordonner **s'imbrique** : il faut une coupe ou un contact tangent, jamais un biais.
9. **Les croisements se trient par tronçon** : un tuyau est une suite de `tubePieces`, chacun à sa profondeur ; casser les longs tronçons à un croisement (`breaks`).

Exemple, banc d'essai (17 couches) : base → rail avec curseur et bloc palpeur → barres arrière du cadre → moitiés arrière des ressorts → tiges → ressorts gauches → chariot → verre → contour de repos → fil de traction → ressorts arrière-droits → piston → ressorts avant-droits → barres avant → cadran et aiguille → doigt → bras.

### Pièces en mouvement vers la caméra : re-tri par frame
Clé statique `k = dot3(ref, viewOf(P)) + bias`, levée `lift = dot3(move, viewOf(P))` ; à chaque frame la clé vaut `k + lift × spring`. Trier les indices et **ne ré-attacher les nœuds DOM que si l'ordre a changé** (un `DocumentFragment`). Stocker `data-k` et `data-m` sur l'élément.

### Thèmes
- Chaque remplissage et trait lit un token : un thème est un jeu de tokens. Le **papier = la couleur de la carte**, sinon les remplissages font des pastilles.
- **Le clair est le thème livré** ; concevoir en clair d'abord. Toute couleur est un token (une couleur tapée en dur est un bug de thème en attente).
- Les **cavités** (bouche de four, cuve vue en coupe) ont leur propre jeu de tokens plus sombres : un glow a alors un fond, sans boîte noire.
- En clair, **l'opacité délave une couleur pâle vers le gris** : token saturé + teintes en `multiply`.

## Patterns / Code
```js
// Ressort autour d'une tige : arrière → tige → avant
const { back, front } = k.coil(x0, x1, [cy, cz], 4, 9, "x", P);
out.push(k.lineSvg(back, { tone: "lo" }), rodSvg, k.lineSvg(front, { tone: "mid" }));

// Pièces répétées : loin avant près
const byDepth = (pts) => [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
```
```css
/* L'accent unique : la sélection passe hi → lit, les autres descendent d'un ton */
.it[data-on] .iso-line[data-tone="hi"] { stroke: var(--anatomy-lit); }
```
(Le second bloc résume le mécanisme décrit pour le Raptor ; les sélecteurs exacts sont dans `examples/raptor-engine/raptor.css`.)

## Pièges à éviter
- Arêtes cachées en pointillés ou boîtes transparentes : jamais. Ce qui est devant **cache**.
- Clés de tri réglées à la main sur une figure dense : le premier Raptor avait 190 paires à l'envers assemblé et 133 éclaté ; les clés mesurées ont tout ramené à zéro.
- Un tuyau qui traverse un collier en un seul tronçon est à la fois devant et derrière : aucune clé ne peut l'ordonner.
- Règle CSS `.iso:not([data-theme="dark"]) .x` : elle matche aussi à travers la page englobante (thèmes imbriqués).

## Liens
[[Anatomy - Index]] · [[Anatomy - Kit iso (solides, lathe, tube, WebGL)]] · [[Anatomy - Audits et vérification]] · [[Hairline - Les dix règles]] (règle 06 « honesty » : même principe en version trait) · [[Couleur et contraste]] · [[Composition et hiérarchie]]

## 💎 À retenir
- Volume = **remplissage opaque + 4 tons à ~3 % d'écart + dessus clair + halo**, pas des dégradés.
- Ordre = base → niveaux → `depthOf` croissant, et **on coupe tout ce qui enveloppe**.
- Tons de trait : base `lo`, structure `mid`, sujet `hi`, **un seul `lit`**.
- Passé quelques dizaines de pièces, l'ordre se **mesure**, il ne se règle plus à l'œil.
