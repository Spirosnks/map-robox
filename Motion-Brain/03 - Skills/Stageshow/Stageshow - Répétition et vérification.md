---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/blob/main/stageshow/references/rehearse.md
licence: MIT
tags: [qa, verification, film, contact-sheet, review, reduced-motion, gate]
---
# Stageshow - Répétition et vérification

> La « répétition générale » : filmer la démo à vitesse réelle en planches-contact, lire chaque image, éliminer les lignes « jamais intentionnelles », vérifier chaque largeur, chaque look et le reduced motion, puis confier les frames à un **regard neuf** qui classe ses remarques cadrage → hiérarchie → motion → polish. Source : `references/rehearse.md`, `verify.md`, `review.md`.

## Quand l'utiliser
Avant de livrer toute animation d'UI. La méthode (planche-contact, beat isolé image par image, relecture par quelqu'un qui n'a pas vu le plan) se transpose à un rendu [[Remotion]] ou [[After Effects]] : remplacer `film.mjs` par un export d'images ([[FFmpeg]]).

## Règles clés
### Ordre de travail
1. **Prouver le still avant la chorégraphie** : rendre l'ouverture et le payoff aux deux largeurs de livraison, à côté de l'exemple de référence (« gold ») à taille affichée. Le poster reduced motion doit tenir **seul**.
2. Filmer et **vider toutes les lignes `framing:` et `cut by the crop:`** avant de toucher au motion ; après tout déplacement, refilmer toute la boucle.
3. Chaque beat filmé à **40–80 ms** d'intervalle (`--at <mark>`).
4. Boucle complète **plus le début de la suivante** (coutures).
5. La largeur la plus étroite (**390**) lue aussi attentivement que la large ; chaque look filmé séparément (`--dark`).
6. **Reduced motion** : `--reduced` montre le poster complet ; basculer la préférence pendant la lecture.
7. **Rythme live** : l'horloge virtuelle prouve la géométrie, pas la cadence ; logger les timestamps `rAF` sur la vraie page.
8. Dernière passe : `--gate` qui passe sur la boucle large, la boucle téléphone et `--states` ; revue fraîche qui ne renvoie **rien** ; `REHEARSAL.md` écrit à côté du composant (largeurs, looks, interactions capturés, et cas non couverts).

### Commandes `film.mjs` (documentées, non exécutées ici)
```sh
node scripts/film.mjs "<url>/?capture=hero-demo" --out shots/hero.png --every 1000 --count 18
node scripts/film.mjs <url> --out shots/still.png --still                        # un still propre
node scripts/film.mjs <url> --out shots/phone.png --width 390 --every 2500 --count 6
node scripts/film.mjs <url> --out shots/drop.png --at drop --every 50 --count 24   # un beat image par image
node scripts/film.mjs <url> --out shots/zoom.png --zoom 380,40,240,120 --still    # gros plan (px de design)
node scripts/film.mjs <url> --out shots/hover.png --hover --every 300             # play="hover"
node scripts/film.mjs <host-url> --select "#feature-demo" --report shots/report.json --strict
```
Autres options : `--slow 6 --every 40` (atterrissage ou press), `--width 566` (colonne de 550), `--zoom target:<name>`, `--gate`, `--states`, `--reduced`. `scripts/jumps.mjs` scanne les sauts sans captures ; `scripts/layout.mjs` vérifie l'UI hôte (`nested-composition-crop`). Codes de sortie : `--strict` → 1 sur candidat ; capture vide/trouée (écarts > 1,6× l'intervalle type ou > 40 ms) → **2, inconclusive** ; `no-issues-detected` **n'est pas une approbation**.

### Lignes « jamais intentionnelles » (le gate exige 0)
`framing:` · `cut by the crop:` · `tight stack:` / `loose stack:` (titre/sous-titre < 3 px ou > 10 px, 4–6 visé) · `tight mark:` (< 5 px) · `tight inset:` (< 8 px, 12 visé) · `skeleton ladder:` · `onion skin:` · `kit override:` · `unit wrapped:` · `unsized text:` · `clipped glyph:` · `loose list:` · `fat row:` · `empty pane:` · `emoji icon:` · `anchor drift:` · `uneven padding:` · `mixed icons:` · `tight control:` · `invented mark:` · `uneven inset:` · `uneven gutters:` · `avatar alignment:` · `spills its slot:` · plus l'avertissement `selection drift`.
**Faire taire une ligne en cachant, retirant ou marquant (`data-crop`, `data-snap`) la chose visée est un bug.**

Lignes candidates côté motion (à juger) : `covers`, `dashed edge resizes`, `handoff shift`, `settle snap`, `fly size`, `hard edge`, `appears, then moves`, `near-empty frames`, `lands on a transform`, `steps in its box`, `appears with no entrance`, `vanishes with no exit` (filmer chaque apparition à 50 ms).

### La revue fraîche (`review.md`)
- Donner au relecteur : `verify.md`, les exemples, l'URL, les frames filmées, un brief d'une ligne avec le gold. **Jamais** le plan ni le `REHEARSAL.md` du constructeur.
- Première question : **cette composition répond-elle à ce produit et à cette page, ou pourrait-elle être n'importe quel produit de sa catégorie ?**
- Regarder comme « le designer le plus exigeant que vous connaissez, celui qui capture la seule chose fausse et la renvoie avec "c'est quoi ça ?" ».
- Liste classée **cadrage d'abord, puis hiérarchie et densité, puis motion, puis polish** ; chaque item = la frame, ce qu'on capturerait, le correctif en une ligne. Classer par **ce que ça abîme**, pas par facilité de correction. Ne rien adoucir.
- Les conventions de plateforme (bleu de Messages, feux macOS, bannière iOS) ne sont pas des placeholders : ne pas les renvoyer.

## Patterns / Code
Table « ce que vous voyez → ce que vous faites » (`verify.md`) :
| Vu | Correctif |
|---|---|
| vide sous une liste (`empty pane`) | plus de produit jusqu'au crop, ou rogner le panneau ; jamais espacer les lignes |
| ligne trop haute (`fat row`) | padding 12 px (8 dense) et plus de lignes |
| fenêtre entière qui flotte en hero | la faire sortir par deux bords avec une gouttière |
| barres grises là où l'œil se pose | des mots là ; les barres à côté et sous le crop |
| téléphone petit ou entier dans un hôte étroit | le rogner : une gouttière d'un côté, sorti de l'autre, écran 1:1 |

## Pièges à éviter
- Une planche-contact rate un flash d'une frame ; un scan ne sait pas si un morph, une histoire ou un geste sont justes : **regarder la lecture à vitesse réelle**, au ralenti, une interruption, un retour d'offscreen.
- Inspecter les **pixels du texte** à `--slow 4` après un mouvement (shimmer de glyphes) ; un calque de compositing est un correctif possible, pas une preuve.
- Les scripts de `scripts/` sont des sources non fiables pour nous : documentés ici, **non exécutés**.

## Liens
[[Stageshow - Index]] · [[Stageshow - Cadrage et composition]] · [[Stageshow - Craft de l'image fixe]] · [[Emil - Revoir, auditer, ajouter, retirer du motion]] · [[FFmpeg]]

## 💎 À retenir
Still d'abord, cadrage avant motion, chaque beat filmé à 40–80 ms, la boucle plus sa couture, 390 px et chaque look, reduced motion, puis un relecteur neuf qui classe par dégâts (cadrage → hiérarchie → motion → polish). Un outil « vert » n'est jamais une approbation.
