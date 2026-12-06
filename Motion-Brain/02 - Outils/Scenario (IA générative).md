---
type: outil
source: scenario-labs/blender-plugin
url: https://www.scenario.com
licence: Service commercial (API payante) · extension Blender GPL-3.0-or-later · plugin Unity MIT · skills agents MIT
tags: [motion, ia, generatif, image, video, 3d, pbr, audio, api, mcp, blender, unity]
---
# Scenario (IA générative)

> Plateforme commerciale de génération IA orientée production d'assets (jeu, 3D, vidéo) : elle agrège de nombreux modèles tiers (image, vidéo, 3D, textures PBR, audio, skybox) derrière une seule API facturée en **Creative Units (CU)**, avec LoRA/entraînement, workflows et bibliothèque d'assets. Intégrations : extension **Blender** (détaillée ici), plugin **Unity**, **MCP hébergé** `mcp.scenario.com`, skills agents.

## Quand l'utiliser
- Produire vite des **assets d'appoint** pour un plan motion : textures, HDRI, props 3D, musique/SFX, inserts vidéo.
- **Styliser une previs 3D** (capture Blender → image/vidéo finale) — voir [[Scenario Blender - Render Image et Render Video]].
- Garder une **cohérence de style** sur une série via LoRA / compositions entraînées (project defaults).

## Règles clés
- **Coût affiché avant chaque génération** (CU) ; confirmation au-delà d'un seuil (500 CU par défaut dans Blender). Les helpers de prompt (Prompt Spark : New / Rewrite / Translate) sont **facturés aussi**.
- Accès : compte + clé API (créée par un admin d'équipe ou le propriétaire du projet ; **secret affiché une seule fois**) ou connexion navigateur ; `SCENARIO_API_KEY` / `SCENARIO_API_SECRET` pour l'automatisation.
- Modèles cités dans la doc Blender (exemples, catalogue évolutif) :
  - **Vidéo** : Seedance (2.0/2.5), Kling, Veo, Wan, LTX, Minimax, Runway Aleph, Gemini, Grok, Luma Ray ;
  - **Image** : GPT Image 2.5 Sunburst, Gemini Flash / Nano Banana, Recraft ;
  - **3D** : Meshy, Rodin, Tripo (P2, v3), Hunyuan ; mondes Marble, HY World, TripoSplat ;
  - **Textures** : PATINA (PBR complet), Scenario Texture ;
  - **Audio** : ElevenLabs, Google Lyria, ACE-Step, Minimax, Gemini TTS, Sonilo ;
  - **Motion** : Uthana Text to Motion 3.0, Viggle, Meshy Animation, Cartwheel ;
  - **Skybox** : Scenario Skybox GPT (3840 × 1920), Flux.
- Données envoyées : prompts et paramètres **dès l'édition** (pour le chiffrage), puis références/captures/meshes à l'upload. Usage anonyme désactivé par défaut.
- Deux serveurs MCP : **local** (scène Blender, `127.0.0.1:9876/mcp`, sans authentification) et **hébergé** `mcp.scenario.com` (collections, training, workflows, usage).

## Patterns / Code
Usages motion typiques :
| Objectif | Lane / outil | Note |
|---|---|---|
| Orbit / dolly paramétrique + capture | Camera path (gratuit, local) | [[Scenario Blender - Camera path planner]] |
| Greybox depuis un texte | Blockout | [[Scenario Blender - Blockout]] |
| Look final d'une previs | Render Image → first frame → Render Video | [[Scenario Blender - Render Image et Render Video]] |
| Personnage qui bouge sur prompt | 3D Edit > Rigging → Animate | [[Scenario Blender - Animate, Rigging et retarget]] |
| Court film multi-plans | Film (expérimental) | [[Scenario Blender - Film recipe]] |
| Pilotage par agent | MCP local | [[Scenario Blender - Agents MCP]] |

## Pièges à éviter
- **Contraintes d'inputs non garanties** : seules les incompatibilités écrites dans la description du modèle sont détectées avant envoi (11 modèles sur 709 au 2026-10-10).
- Seedance 2.x, Minimax H3, Wan 3.0 : pas de first frame **et** clip de référence ensemble.
- Ne jamais regénérer après un timeout : vérifier l'état du job (risque de double facturation).
- Modèles et prix évoluent : les noms ci-dessus sont des exemples à date (doc 2026-11).
- Résultats IA = à contrôler (topologie, UV, coutures de panorama, droits) comme tout asset — cf. [[Assets - direction artistique et pipeline 3D]].
- Licence : l'extension Blender est **GPL** ; le service lui-même est propriétaire.

## 💎 À retenir
- Une API, beaucoup de modèles, prix en CU visible avant tout envoi.
- Pour le motion : **previs Blender → rendu IA** et **assets d'appoint**, pas un remplaçant du rendu maîtrisé.
- Le camera path planner de l'extension est gratuit et utile même sans générer.

## Liens
[[Blender]] · [[Index Scenario Blender]] · [[Scenario Blender - Lanes de génération]] · [[scenario-labs-blender-plugin]] · [[Assets - direction artistique et pipeline 3D]]
