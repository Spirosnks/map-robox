---
type: source
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin
licence: GPL-3.0-or-later (code first-party) · dépendances et assets : licences propres · marques Scenario/Blender non couvertes
tags: [source, blender, scenario, ia, camera, mcp, previs]
---
# scenario-labs-blender-plugin

> Dépôt de l'extension **Scenario for Blender** (Scenario Inc., 2026, expérimentale, Blender 5.0+). Python pur (`scenario/core` sans bpy + `scenario/blender` glue), SDK Scenario épinglé, serveur MCP local, documentation très fournie (guide utilisateur 90 Ko, MCP 140 Ko, limites connues 42 Ko).

## Quand l'utiliser
Pour l'automatisation caméra dans Blender, le pont previs → rendu IA, le retarget de clips text-to-motion et le pilotage de Blender par agent MCP.

## Règles clés
- **URL** : https://github.com/scenario-labs/blender-plugin — handbook : https://blender.scenario.com — dépôt d'extensions : `https://blender.scenario.com/repo/index.json`.
- **Licence** : GPL-3.0-or-later (obligatoire pour un add-on important `bpy`) ; « Scenario » est une marque ; le plugin Unity frère est MIT, les skills Scenario sont MIT.
- **Contenu** :
  - `README.md`, `docs/USER_GUIDE.md` (9 lanes, coûts, troubleshooting), `docs/MCP.md` (88 outils), `docs/FILM_PLAN.md`, `docs/KNOWN_LIMITATIONS.md`, `docs/ui/*`, `docs/architecture/*` ;
  - `docs/knowledge/` : **53 fiches de preuve** (JSON en frontmatter : document canonique, révision et date revues, limites de vérification, fichiers sources) — méta-documentation, pas de contenu métier ;
  - `.claude/rules` (2 règles scopées par chemin) + `.claude/commands` (2) ; **5 skills** `.agents/skills` (artifacts CI, refresh doc, gestion PR) — toutes orientées maintenance ;
  - code utile : `scenario/core/scene/shot_plan.py` (camera planner), `scenario/blender/motion_retarget.py`, `scenario/core/scene/film_plan.py` / `film_scene_plan.py`.
- **Copie brute** : `90 - Raw/scenario-labs-blender-plugin/`.
- **Qualité : 4/5** — documentation exhaustive, honnête sur ses limites (évidences, issue #494), code propre et commenté ; mais produit expérimental, payant, très dépendant d'un service, et skills agents sans valeur pour le motion.

## Patterns / Code
Notes tirées de ce dépôt : [[Index Scenario Blender]], [[Scenario Blender - Camera path planner]], [[Scenario Blender - Render Image et Render Video]], [[Scenario Blender - Blockout]], [[Scenario Blender - Animate, Rigging et retarget]], [[Scenario Blender - Film recipe]], [[Scenario Blender - Agents MCP]], [[Scenario Blender - Lanes de génération]], [[Scenario Blender - Skills et règles agents du dépôt]], outils [[Blender]] et [[Scenario (IA générative)]], workflows [[Blender - Turntable produit avec le camera path planner]] et [[Blender - Previs greybox vers plan IA avec Scenario]].

## Pièges à éviter
- **GPL** : ne pas copier son code dans un projet non-GPL ; réimplémenter les formules.
- Les noms de modèles et prix évoluent ; la doc date de novembre 2026.
- Ne pas lire `docs/knowledge/` comme de la doc : ce sont des enregistrements de vérification.

## 💎 À retenir
- À quoi ça sert pour nous : **camera path planner** (formules réutilisables, gratuit), **previs → rendu IA**, **text-to-motion + retarget**, **MCP Blender** pour agents.
- Valeur motion ≈ 60 % code/doc utilisateur, 0 % skills agents.

## Liens
[[Index Scenario Blender]] · [[Blender]] · [[Scenario (IA générative)]] · [[gamedev-skills-awesome-gamedev-agent-skills]]
