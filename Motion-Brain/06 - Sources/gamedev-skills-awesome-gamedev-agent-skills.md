---
type: source
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills
licence: Apache-2.0 (NOTICE : Copyright 2026 Abhishek Barali and contributors)
tags: [source, gamedev, skills, agents, godot, unity, unreal, threejs, game-feel, shader]
---
# gamedev-skills-awesome-gamedev-agent-skills

> Collection de **79 skills + 1 routeur** (format Agent Skills, `SKILL.md` + `references/` + parfois `scripts/`/`assets/`) pour le développement de jeux avec un agent de code, couvrant 12 moteurs (Godot, Unity, Unreal, Ebitengine, Phaser, PixiJS, three.js, Bevy, pygame, LÖVE, Defold, Roblox). Créée par Abhishek Barali.

## Quand l'utiliser
Pour les techniques temps réel transposables au motion design : game feel / juice, caméra lissée, shaders d'effets, bruit procédural, tweens Godot, clips glTF dans three.js, pipeline d'assets IA cohérents.

## Règles clés
- **URL** : https://github.com/gamedev-skills/awesome-gamedev-agent-skills (site : gamedev-skills.github.io/awesome-gamedev-agent-skills).
- **Licence** : **Apache-2.0** + fichier **NOTICE** (à conserver en cas de redistribution) ; noms de moteurs = marques de leurs détenteurs. Le NOTICE affirme que tout est écrit depuis les docs officielles, sans copie d'autres collections.
- **Contenu** : `skills/{disciplines, genres, godot, unity, unreal, web-engines, other-engines, ebitengine, workflows}`, `router/`, `evals/` (366 prompts de déclenchement, 98,7 % de bon choix — résultats jugés par modèle, auto-publiés), `docs/VERSION-SUPPORT.md` (versions épinglées au 2026-11-11 : Godot 4.7.2, Unity 6.3 LTS, UE 5.8, Phaser 4.2.1, three.js r187).
- **Copie brute sélective** : `90 - Raw/gamedev-selection/` — 14 skills (game-feel, camera-systems, shader-programming, procedural-gen, create-game-assets, audio-design, godot-animation, godot-shaders, unity-animation, unreal-niagara, threejs-gltf-loading, threejs-materials-lighting, threejs-scene-setup, platformer) + `LICENSE` + `NOTICE`.
- **Qualité : 4.5/5** — très concrète (valeurs chiffrées, pièges vécus, code compilé/exécuté sur 10 moteurs sur 12, versions datées, checks headless) ; limites pour nous : orientée jeu, pas de Blender, particules seulement sous Unreal, pas de Timeline Unity.

## Patterns / Code
Notes tirées de ce dépôt : [[Index Gamedev]] (inventaire des 80), [[Game feel - trauma, hit-stop et squash]], [[Caméra - follow, damping et cadrage]], [[Shaders - dissolve, rim, outline et post]], [[Procédural - seeds, bruit et WFC]], [[Godot - animation et tweens]], [[Godot - shaders]], [[Unity - Animator Mecanim]], [[Unreal - Niagara VFX]], [[Three.js - glTF et animation]], [[Three.js - matériaux et lumière]], [[Assets - direction artistique et pipeline 3D]], [[Audio - ducking, loudness et beat sync]], [[Platformer - courbe de saut]] ; principe [[Game feel et juice]] ; workflow [[Blender - Export glTF animé pour le web]].

## Pièges à éviter
- Les évaluations (98,7 %) sont produites et jugées par des modèles du même auteur : indicatives.
- Le README contient des emplacements sponsorisés (sans effet sur le routage, d'après l'auteur).
- Skills liées à des versions précises de moteurs : vérifier avant d'appliquer à un projet plus ancien.

## 💎 À retenir
- À quoi ça sert pour nous : **game-feel, camera-systems, shader-programming** = trois références universelles de motion « qui se sent bien » ; le reste sert ponctuellement (three.js, Godot, Niagara, assets IA).
- Licence permissive (Apache-2.0) : réutilisation possible avec LICENSE + NOTICE.

## Liens
[[Index Gamedev]] · [[Game feel et juice]] · [[scenario-labs-blender-plugin]]
