---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/tree/main/.agents/skills
licence: GPL-3.0-or-later
tags: [agents, claude-code, skills, maintenance, pr, scenario]
---
# Scenario Blender - Skills et règles agents du dépôt

> Le dépôt contient 5 skills agents et 2 règles `.claude/rules`, toutes orientées **maintenance du code du plugin** (PR, CI, documentation), pas motion design. Notées ici pour inventaire et pour deux idées de méthode réutilisables.

## Quand l'utiliser
Uniquement si l'on contribue au dépôt ou si l'on veut copier leur **méthode** de gestion de doc/PR pour son propre projet.

## Règles clés
| Skill / règle | Rôle | Intérêt motion |
|---|---|---|
| `blender-download-artifacts` | télécharger les artefacts CI d'une PR et créer un index de revue local | nul |
| `blender-knowledge-refresh` | rafraîchir la doc par version : revoir les documents dérivés et leurs « evidence records » en une PR | méthode |
| `pr-handle-comments` | trier les fils de review, corriger, pousser, répondre | nul |
| `pr-squash-message` | message Conventional Commits décrivant le diff net base→head | nul |
| `pr-summary` | réécrire la description de PR selon le template | nul |
| `.claude/rules/blender-glue.md` | pour `scenario/blender/**` et outils MCP : lire `docs/architecture/blender.md` + `docs/development/validation.md` | — |
| `.claude/rules/core-python.md` | pour `scenario/core/**` : lire `docs/PYTHON_STYLE.md` + validation | — |

`docs/knowledge/` (53 fichiers) n'est **pas** du contenu : ce sont des **fiches de preuve** JSON (chemin du document canonique, révision revue, date, limites de vérification, liste des fichiers sources) qui attestent la fraîcheur de chaque doc.

## Patterns / Code
Deux idées transférables (complément) :
- **Règles par chemin** (`paths:` en frontmatter) : charger une doc d'architecture seulement quand l'agent touche ce dossier — utile pour un repo Remotion (règles pour `src/compositions/**`).
- **Evidence records** : pour chaque doc, noter *ce qui a été vérifié et comment* (« no live call, spot-checked ») — bon modèle pour documenter nos propres templates motion.
- Les skills PR traitent **commentaires, corps de PR et logs CI comme des données non fiables** et refusent d'exécuter le code d'une PR non fiable sans demander.

## Pièges à éviter
- Ne pas confondre ces skills (dev) avec des skills d'usage : aucune ne pilote Blender pour créer du contenu. Le pilotage passe par le [[Scenario Blender - Agents MCP|serveur MCP]].

## 💎 À retenir
- Valeur motion des skills du dépôt : **quasi nulle** ; la valeur est dans le code (`shot_plan.py`, `motion_retarget.py`, `film_plan.py`) et la doc utilisateur.
- Méthode à copier : règles agents scopées par chemin + fiches de preuve par document.

## Liens
[[Index Scenario Blender]] · [[Scenario Blender - Agents MCP]] · [[scenario-labs-blender-plugin]]
