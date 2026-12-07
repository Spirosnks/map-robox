---
type: skill
source: iart-ai/data-animation-skills
url: https://github.com/iart-ai/data-animation-skills
licence: MIT
tags: [data, chart, bar-chart-race, compteur, d3, remotion, csv, batch, tabular-nums]
---
# iArt — Charts animés et bar chart race (`chart-animation`)

> Transformer un jeu de données en graphique qui bouge avec intention : course de barres, courbe qui se révèle, compteur. Trois couches séparées (échelle, interpolation par frame, formatage) et un gabarit qui se rend sur N fichiers CSV.

## Quand l'utiliser
Classement dans le temps (bar chart race), courbe ou aire qui se dessine, compteurs et tickers, un même design décliné sur de nombreux jeux de données.

## Règles clés
- **La règle qui évite 90 % des bugs** : toute valeur affichée est une fonction pure de la frame courante. Jamais d'horloge murale ni d'animation interne d'une bibliothèque (`animation: false` dans Chart.js, pas de `.transition()` D3). D3 reste excellent pour les **échelles et les formes** (`scaleLinear`, `scaleBand`, `line()`, `area()`), pas pour ses minuteurs.

| Couche | Outil | Rôle |
|---|---|---|
| Échelle | `scaleLinear` / `scaleBand` | unités de données → pixels |
| Interpolation | `interpolate` / `spring` | frame → progression 0 → 1 easée |
| Affichage | `Math.round` + `Intl.NumberFormat` | progression → le nombre lu |

- **Easer la valeur**, pas seulement l'opacité : `easeOutCubic` pour un compteur ou une barre qui pousse (« se pose sur un chiffre »), `spring` pour un changement de rang (un peu de poids). Linéaire réservé à un axe temporel régulier (année qui défile).
- **Compteurs** : arrondir **avant** de formater ; `font-variant-numeric: tabular-nums` + `line-height: 1` pour figer la boîte des chiffres. Environ 50 frames pour un compteur.
- **Course de barres** : les données réelles sont clairsemées (une ligne par an). Interpoler en continu **entre les lignes**, trier à chaque frame, et dériver la position `y` du **rang**, pour qu'un dépassement glisse au lieu de sauter. Clés React stables par élément ; échelle X relative au leader (la barre de tête remplit toujours la largeur).
- **Rythme** :

| Temps | Budget |
|---|---|
| Première image (lire axes et unités) | tenue 1-1,5 s |
| Par ligne de données | 0,3-0,6 s selon le SKILL (voir pièges) |
| Moment clé (croisement, record) | ralentir de +0,5 à 1 s |
| État final | tenue 2-3 s, capturable |

- **Étiquetage** : valeur toujours visible sur chaque barre (elle s'anime avec elle), indicateur de temps, unités d'axe **une seule fois**, annotation uniquement au moment qui compte, puis fondu.
- **Nettoyage des données** : retirer `$`, `,`, `%` avant `Number()` ; combler explicitement les trous (report de la dernière valeur ou interpolation) ; trier par temps croissant ; **plafonner à ~12 barres** (top N, le reste en « Autres ») ; échouer bruyamment sur un `NaN`.
- **Gabarit × données** : le jeu de données est une prop, jamais une constante ; couleurs, polices et mise en page dans un objet `theme` ; couleur déterministe par élément ; `durationInFrames` dérivée de la longueur des données.

## Patterns / Code
```js
const tRow = frame / (fps * SECONDS_PER_ROW);
const i = Math.min(Math.floor(tRow), rows.length - 2);
const f = easeInOut(Math.min(1, tRow - i));                 // 0 → 1 entre deux lignes
const vals = items.map(it => ({ it, v: rows[i][it] + (rows[i + 1][it] - rows[i][it]) * f }));
vals.sort((a, b) => b.v - a.v);
vals.forEach((d, rank) => { d.y = rank * (barH + gap); });   // y issu du rang
```
Annotation fenêtrée autour d'un événement :
```js
const o = interpolate(frame, [e - 10, e, e + fps * 1.5, e + fps * 1.5 + 10], [0, 1, 1, 0],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
```
Lot :
```bash
for p in props/*.json; do
  npx remotion render Race "out/$(basename "$p" .json).mp4" --props="$p" --concurrency=4
done
```
Courbe : chemin complet avec `pathLength={1}`, `strokeDasharray={1}`, `strokeDashoffset={1 - reveal}` sur 2 s ; l'aire arrive en fondu une fois le trait presque terminé.

## Pièges à éviter
| Symptôme | Cause | Correctif |
|---|---|---|
| Barres qui clignotent ou se téléportent | `y` tiré de l'index, ou transition CSS/D3 en concurrence | `y` depuis le rang interpolé, aucun minuteur |
| Chiffres qui gigotent | chiffres proportionnels | `tabular-nums` |
| Effet diaporama | une ligne brute par seconde | interpolation continue |
| Dernière frame qui dépasse | pas de clamp | borner `f` à [0,1] et `i` à `rows.length - 2` |
| Leader impossible à suivre | trop rapide | augmenter `SECONDS_PER_ROW`, ralentir aux croisements |

- **Incohérence interne sur le rythme** : le SKILL recommande 0,3-0,6 s par ligne, son extrait de code avance d'une ligne par seconde, et la référence fixe `SECONDS_PER_ROW = 1.5` (« vif mais suivable »). Retenir : 0,3-0,6 s pour des séries longues (mensuel sur des années), 1-1,5 s quand il y a peu de lignes ou beaucoup de dépassements.
- Le classement est trié sur la valeur interpolée, donc le dépassement est en réalité un saut d'un rang entier à la frame du croisement ; pour un vrai glissement, lisser `y` par un `spring` par barre ou interpoler entre les rangs des deux lignes (complément).
- L'exemple `LineReveal` importe `scaleLinear` depuis `d3-shape` : il vient de `d3-scale`.
- Vérifier **un** jeu représentatif en stills avant de lancer le lot.
- **Recoupements** : la règle « frame seule horloge » est celle de [[Remotion - Animations, interpolate et spring]] et de [[Général - Rendu déterministe image par image]]. Pour le choix des couleurs et des formes de graphiques, la skill `dataviz` listée dans [[Skills installées (utilisables)]] va plus loin ; cette note ne traite que le mouvement.

## Liens
[[Remotion]] · [[Remotion - Rendu, Lambda et export]] · [[Timing et durées]] · [[Easing]] · [[iArt - Data - Infographie animée et présentation narrée]] · [[iArt - Explainer - Script, storyboard et diagrammes]] · [[iArt - Explainer - Wrapped et vidéos personnalisées]] · [[iArt - Vidéos personnalisées en lot]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Échelle D3, interpolation par frame, formatage à part. On ease la valeur (`easeOutCubic`), on arrondit avant de formater, on fige la largeur des chiffres, et dans une course la position vient du rang recalculé à chaque frame.
