---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/create-game-assets
licence: Apache-2.0
tags: [motion, direction-artistique, style-guide, ia-generative, assets, sprites, pipeline-3d, blender, provenance, licences]
---
# Assets - direction artistique et pipeline 3D

> La skill `create-game-assets` : transformer une intention visuelle en **famille d'assets cohérente** — brief technique, système visuel nommé, manifeste, cible visuelle approuvée, production par familles depuis un seed, normalisation déterministe, QA scriptée, provenance/licences. Méthode directement applicable à la production d'assets pour une série de vidéos motion (icônes, personnages, décors générés par IA avec [[Scenario (IA générative)]] ou autre).

## Quand l'utiliser
- Définir une DA / style guide que d'autres (ou un modèle d'image) suivront.
- Produire une famille d'éléments qui doivent matcher (icônes, sprites, textures, props 3D).
- Auditer ce qui a été généré ou licencié avant livraison.

## Règles clés
### Workflow (11 étapes, résumé)
1. **Inspecter avant d'inventer** (existant, résolution, conventions).
2. **Verrouiller le cadre technique** : moteur/support, vue caméra, taille native, échelle, transparence, palette, filtrage, **nombre de frames d'animation**, budget texture.
3. **Nommer le système visuel** (tableau ci-dessous) — jamais le nom d'un artiste vivant comme définition de style.
4. **Manifeste** : chaque asset, état, variante, taille, pivot, source, licence, statut d'approbation.
5. **Approuver une cible** (asset héros ou mini-board) **à l'échelle réelle et sur un vrai fond**.
6. **Produire par familles** à partir de la cible approuvée (référence/édition), petits lots.
7. **Normaliser de façon déterministe** (crop, taille, ancre, slicing, compression, alpha) — ne jamais faire confiance aux grilles, transparences, coutures ou dimensions générées.
8–9. Import avec réglages natifs, validation **en contexte** à résolution native.
10–11. Provenance enregistrée, scripts de QA (`asset_report.py --expect-size 64x64 --require-alpha --max-colors 48 --json`, planche contact `build_preview_sheet.py`).

### Axes du système visuel
| Axe | À trancher |
|---|---|
| Forme | arrondi / anguleux / massif / élancé ; formes = amical, danger, rare, interactif |
| Silhouette | ce qui doit se lire à l'échelle finale |
| Valeur | nombre de bandes de valeur ; lisible en niveaux de gris ? |
| Couleur | rôles : accent, danger, récompense, neutre, environnement, UI |
| Bord | pixel dur, vectoriel net, encre, bords perdus peints, bevels 3D |
| Matière / Lumière / Détail / Caméra | direction, douceur, rim, où concentrer le détail, focale/angle |
| **Mouvement** | **snappy, élastique, pesant, retenu ? Jusqu'où les formes se déforment-elles ?** |

### Prompt d'image en blocs
```text
ROLE/PURPOSE · SUBJECT · VIEW · ART DIRECTION · GAME-SCALE READ ·
TECHNICAL OUTPUT · LOCKS (préserver identité, proportions, palette…) · EXCLUDE (texte, labels, mockups…)
```
Pour une édition : dire **ce qui change ET ce qui reste fixe**. Une variable par passe d'édition.

### Animation (sprites)
Seed idle approuvé → demander **toute l'action en une bande/planche** référencée au seed (des frames indépendantes dérivent plus) → re-slicer sur un canevas fixe avec **une ancre commune (souvent bas-centre)** → prévisualiser en planche et **en mouvement** (volume, glissement des pieds, silhouette, cadence).

### Pipeline 3D (concept → runtime)
Turnarounds orthographiques → modélisation/nettoyage dans un DCC (**Blender**) : topologie, normales, UV, densité de texels, rig, poids, clips → **transforms appliqués**, pivot significatif → proxies de collision simplifiés → LODs → export **GLB/glTF 2.0** (sources éditables gardées à part) → vérification dans le moteur réel. Un rendu flatteur ne prouve **ni topologie, ni UV, ni rig** : appliquer les mêmes contrôles aux meshes générés par IA.

## Patterns / Code
Évaluer à **trois distances** : vignette / échelle native (identité lisible immédiatement), échelle de travail (bords, coutures), contexte (dans une vraie capture avec effets et UI).
Signaux de dérive : ratio tête/hauteur, épaisseur de contour, direction de lumière, palette qui grossit en intermédiaires boueux, densité de bruit qui augmente → **revenir au seed approuvé**, ne pas éditer un dérivé dérivé.

## Pièges à éviter
- **Fausse transparence** (damier gris/blanc peint) → `--require-alpha` ; détourer avec un vrai matte.
- **Halos** sur les détourages → étendre la couleur de bord dans les pixels transparents (ou prémultiplié).
- Faux pixel art (couleurs intermédiaires, hors grille) → downscale nearest + quantification.
- Filtrage linéaire/mipmaps sur du pixel art → flou et scintillement.
- Textures non multiples de 4 (compression BC/ETC2 par blocs 4×4) ; puissances de 2 si mipmaps.
- Normal maps importées en sRGB.
- Texte/logos générés : quasi-lettres et risques de marque → texte en natif.
- Licences perdues lors de l'atlasing/renommage → manifeste, pas nom de fichier.
- Steam Content Survey : déclarer le contenu IA livré (pré-généré vs généré en direct).

## 💎 À retenir
- **Cible approuvée → familles depuis le seed → normalisation déterministe → QA → provenance.**
- Ajouter l'axe **Mouvement** à toute charte : la « personnalité d'animation » se décide avec la DA.
- Animation générée : une seule planche par action, ancre bas-centre commune, vérifier en mouvement.

## Liens
[[Scenario (IA générative)]] · [[Blender]] · [[Three.js - glTF et animation]] · [[Scenario Blender - Lanes de génération]] · [[Index Gamedev]]
