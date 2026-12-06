---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin
licence: GPL-3.0-or-later
tags: [motion, blender, scenario, ia, index, previs, camera]
---
# Index Scenario Blender

> Extension **expérimentale** de Scenario Inc. pour **Blender 5.0+** (testée 5.0.1, 5.1.2, 5.2.3) qui amène dans Blender la génération IA d'images, vidéos, 3D, matériaux PBR, audio et panoramas 360, plus un planificateur de caméra, un blockout par LLM, un pipeline « Film » et un serveur MCP local. Payant à l'usage (Creative Units), compte + clé API requis.

## Quand l'utiliser
| Besoin motion design | Note |
|---|---|
| Mouvement caméra propre en 1 clic (orbit, dolly, crane, flyover…) + formules de cadrage | [[Scenario Blender - Camera path planner]] ⭐ |
| Previs greybox → plan stylisé par IA (still ou clip) | [[Scenario Blender - Render Image et Render Video]] |
| Poser un décor en greybox depuis un texte | [[Scenario Blender - Blockout]] |
| Faire marcher/saluer un personnage par texte, retarget sur son rig | [[Scenario Blender - Animate, Rigging et retarget]] |
| Découpage JSON multi-plans → timeline → MP4 | [[Scenario Blender - Film recipe]] |
| Piloter Blender depuis Claude Code / Cursor | [[Scenario Blender - Agents MCP]] |
| Panorama des 9 lanes (image, vidéo, 3D, PBR, audio, HDRI…) | [[Scenario Blender - Lanes de génération]] |
| Skills/règles agents du dépôt (maintenance) | [[Scenario Blender - Skills et règles agents du dépôt]] |

Workflows : [[Blender - Turntable produit avec le camera path planner]] · [[Blender - Previs greybox vers plan IA avec Scenario]].
Outils : [[Blender]] · [[Scenario (IA générative)]]. Source : [[scenario-labs-blender-plugin]].

## Règles clés (transverses)
- **Tout est chiffré avant** : bouton *Generate (N CU)* ; confirmation au-delà de **500 CU** (réglable, 0 = toujours).
- **Allow Online Access** de Blender obligatoire ; credentials : *Sign in with Scenario* (navigateur), *Saved in Blender* (clé + secret), ou *Environment* (`SCENARIO_API_KEY` / `SCENARIO_API_SECRET`).
- Résultats dans l'**Output Folder** (défaut `~/Downloads/Scenario`) + panneau *Generations* (historique cloud du projet).
- Installation via le dépôt d'extensions `https://blender.scenario.com/repo/index.json` (pas extensions.blender.org, qui refuse les add-ons dépendant d'un service payant).
- Incertitude (crash, timeout) : **inspecter les jobs sauvegardés, ne jamais regénérer à l'aveugle**.

## Patterns / Code
Les morceaux de code les plus réutilisables hors plugin (pur Python, GPL) :
- `scenario/core/scene/shot_plan.py` — presets caméra, `fit_distance`, `frame_schedule`, parseur texte.
- `scenario/blender/motion_retarget.py` — retarget humanoïde 22 slots, root motion × ratio de jambes.
- `scenario/core/scene/film_plan.py` / `film_scene_plan.py` — validation de recette, pistes audio + ducking, schéma de scène.

## Pièges à éviter
- **Licence GPL-3.0-or-later** : copier du code de ce dépôt dans un projet le soumet à la GPL. Réimplémenter les *idées/formules* (non protégées) plutôt que copier les fichiers.
- Désinstaller l'extension supprime son stockage, donc les médias derrière les strips vidéo/son ajoutés.
- Captures de scène et screenshots = GUI requise.

## 💎 À retenir
- Pour le motion design pur, la pépite est le **camera path planner** (gratuit, local, déterministe).
- Chaîne type : **Blockout → camera path → Render Image (look) → first frame → Render Video → strip VSE**.
- Le serveur MCP (88 outils) permet de faire tout cela depuis un agent, avec approbation explicite des dépenses.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[scenario-labs-blender-plugin]] · [[Index Gamedev]]
