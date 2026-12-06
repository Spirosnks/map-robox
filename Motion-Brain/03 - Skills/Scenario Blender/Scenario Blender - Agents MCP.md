---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/docs/MCP.md
licence: GPL-3.0-or-later
tags: [motion, blender, mcp, agent, claude-code, automation, scenario]
---
# Scenario Blender - Agents MCP

> L'extension embarque un **serveur MCP local** (`scenario-blender`, HTTP sur `127.0.0.1:9876/mcp`) qui laisse un agent (Claude Code, Codex, Cursor, Claude Desktop) lire la scène Blender, poser une caméra animée, capturer des vues et lancer des générations Scenario chiffrées. Pour un motion designer, c'est la façon la plus directe de piloter Blender **par la conversation** : « fais une orbite basse de 8 s autour du produit et montre-moi une planche contact ».

## Quand l'utiliser
- Automatiser des tâches répétitives de mise en scène (sélection, frame, caméra, captures) depuis un agent.
- Vérifier un mouvement caméra **en une image** (`capture_views` en mode `frames` → planche contact).
- Enchaîner génération + placement (image en texture, mesh au curseur, audio/vidéo dans le VSE) sans quitter l'agent.

## Règles clés
### Mise en route
```sh
# Claude Code (Blender ouvert, Allow Online Access activé)
claude mcp add --transport http scenario-blender http://127.0.0.1:9876/mcp
# Blender sans interface
blender --background scene.blend --command scenario_blender --port 9876
```
Le panneau **Agents (MCP)** propose aussi **Connect a client** (écrit `~/.claude.json`, `~/.cursor/mcp.json`, `~/.codex/config.toml` ou la config Claude Desktop, avec sauvegarde `<file>.scenario-backup-<time>`).

### 88 outils en 7 familles (selon la carte générée de la doc)
| Famille | Nb | Outils utiles au motion |
|---|---|---|
| Scene | 11 | `scene_summary`, `object_detail`, `select_objects`, `set_frame`, **`camera_path`**, `render_still`, **`capture_views`**, `screenshot_viewport`, `blender_api_help`, `datablocks_summary`, `execute_python` (opt-in) |
| Generate & place | 18 | `list_models`, `model_schema`, `render_form`, `estimate_cost`, `generate`, `wait_for_job`, `import_result`, `capture_reference`… |
| Library & uploads | 9 | assets, collections, uploads de références |
| Workflows | 7 | workflows Scenario pas à pas |
| Jobs & recovery | 5 | reprise après crash |
| Blockout | 5 | prompt → greybox chiffré et approuvé |
| Film (expérimental) | 33 | recette → plans, timeline, capture, composition, review, export |

### `camera_path` (outil MCP)
Arguments : `preset`, `duration` (s), `focal` (mm), `aim_at_subject` (bool), `description` (« slow orbit, 8 s, 35mm »), ou `waypoints` explicites. Même moteur que l'UI : voir [[Scenario Blender - Camera path planner]].

### Dépense et approbation
- Toujours : `estimate_cost` → montrer `cu_cost_exact` → approbation explicite → `generate` avec **la même chaîne de coût et le `quote_id`**. Un changement de scène, d'inputs ou de credentials invalide l'ancienne approbation.
- Pour Render Image/Video : `render_form(action=configure)` → `render_form(action=prepare, role=scene)` → (Spark : `estimate_prompt` + `approve_prompt`) → `estimate_cost` **sans `parameters`** → `generate` sans `parameters`.

### Sécurité (à connaître avant de brancher un agent)
- Bind **uniquement sur 127.0.0.1**, **aucun credential** : tout programme local peut appeler tous les outils (y compris dépenser des CU).
- **`execute_python` désactivé par défaut** (« Allow connected agents to run Python »). La blocklist du sandbox est « un garde-fou, pas une frontière de sécurité ».
- Exports Film limités à l'**Output Folder** (jamais d'écrasement).
- Ne jamais exposer/forwarder le port.

## Patterns / Code
Boucle de vérification d'un mouvement caméra, sans dépenser :
```text
1. scene_summary(selected_only=true)            → identifier le sujet
2. select_objects(names=["Bottle"])
3. camera_path(description="orbit low, 6 s, 50mm, hold 1 s", aim_at_subject=true)
4. capture_views(mode="frames", frame_count=8)   → planche contact labellisée
5. itérer (focal, preset) avant toute génération payante
```

## Pièges à éviter
- **Timeout client** (Codex coupe à 60 s par défaut, `tool_timeout_sec`) : le résultat est **inconnu** — vérifier `job_status`/la scène, **ne jamais régénérer à l'aveugle**.
- `screenshot_viewport` et `render_still` exigent la **GUI** ; `capture_views` fonctionne offscreen.
- **Port occupé** (autre Blender / autre add-on MCP) : le serveur ne change pas de port tout seul → changer *MCP Port* et recopier la config.
- Un agent hébergé (cloud) ne peut pas joindre le loopback de ta machine.
- Les outils qui modifient la scène marquent le `.blend` comme modifié : sauvegarder soi-même.

## 💎 À retenir
- `camera_path` + `capture_views(mode="frames")` = boucle de previs gratuite pilotée par agent.
- Toute dépense passe par **estimate → approbation explicite → generate (quote_id)**.
- Laisser `execute_python` **off** sauf besoin ; serveur sans authentification.
- Serveur local (scène) ≠ `mcp.scenario.com` hébergé (collections, training, workflows, usage) : brancher les deux si besoin.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Camera path planner]] · [[Scenario Blender - Render Image et Render Video]] · [[Scenario Blender - Film recipe]] · [[Scenario Blender - Blockout]] · [[Index Scenario Blender]]
