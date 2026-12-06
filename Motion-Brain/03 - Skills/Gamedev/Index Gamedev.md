---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills
licence: Apache-2.0
tags: [motion, gamedev, index, inventaire, game-feel, camera, shader, procedural, godot, unity, unreal, threejs]
---
# Index Gamedev

> Inventaire des **80 skills** du dépôt `awesome-gamedev-agent-skills` (79 skills + 1 routeur, 12 moteurs, vérifiées sur Godot 4.7.2, Unity 6.3 LTS, UE 5.8, three.js r187… au 2026-11). Seules les skills utiles au **motion design** (animation, VFX, shaders, game feel, caméra, tweening, procédural, pipeline 3D) sont détaillées ; les autres sont listées pour mémoire.

## Quand l'utiliser
Pour retrouver une technique « temps réel » transposable au motion design (shake, hit-stop, lissage caméra, dissolve, bruit, cross-fade de clips) ou savoir quelle skill gamedev charger pour un projet interactif.

## Règles clés — notes détaillées
| Note | Skill(s) source | Pour quoi faire |
|---|---|---|
| [[Game feel - trauma, hit-stop et squash]] ⭐ | `game-feel` | shake trauma², hit-stop 40–150 ms, squash 1.3×0.7, paliers |
| [[Caméra - follow, damping et cadrage]] ⭐ | `camera-systems` | `1-exp(-rate·dt)`, deadzone, look-ahead, pitch clamp |
| [[Shaders - dissolve, rim, outline et post]] ⭐ | `shader-programming` | dissolve propre, fresnel, outline, vignette, grading, GLSL↔HLSL |
| [[Procédural - seeds, bruit et WFC]] | `procedural-gen` | seeds, fBm, Poisson, boucle sans couture |
| [[Godot - animation et tweens]] | `godot-animation` | Tween API, AnimationTree |
| [[Godot - shaders]] | `godot-shaders` | gdshader, render modes, TIME rollover |
| [[Unity - Animator Mecanim]] | `unity-animation` | blend trees, layers, IK |
| [[Unreal - Niagara VFX]] | `unreal-niagara` | particules, User params, bounds |
| [[Three.js - glTF et animation]] | `threejs-gltf-loading` + `threejs-scene-setup` | GLB Blender → web, AnimationMixer, Timer |
| [[Three.js - matériaux et lumière]] | `threejs-materials-lighting` | PBR, IBL, sRGB, OutputPass |
| [[Assets - direction artistique et pipeline 3D]] | `create-game-assets` | DA, familles d'assets IA, QA, pipeline 3D |
| [[Audio - ducking, loudness et beat sync]] | `audio-design` | ducking, LUFS, beat sync |
| [[Platformer - courbe de saut]] | `platformer` | timings d'un saut crédible |

Principe transversal : [[Game feel et juice]]. Copies brutes : `90 - Raw/gamedev-selection/` (14 skills + LICENSE + NOTICE). Source : [[gamedev-skills-awesome-gamedev-agent-skills]].

## Inventaire complet (80)
Pertinence motion : ★★★ forte · ★★ moyenne · ★ marginale · — nulle.

| # | Skill | Groupe | Sujet (résumé) | Motion |
|--:|---|---|---|:-:|
| 1 | router | router | détecte moteur + tâche, charge 2–3 skills | — |
| 2 | ai-behavior-trees-utility-ai | disciplines | behavior trees, utility AI (courbes de réponse) | — |
| 3 | audio-design | disciplines | bus, dB, LUFS, ducking, musique adaptative, beat sync | ★★ |
| 4 | camera-systems | disciplines | follow lissé, deadzone, look-ahead, orbite, split-screen | ★★★ |
| 5 | create-game-assets | disciplines | DA, sprites, tilesets, IA générative, QA, licences | ★★ |
| 6 | dialogue-systems | disciplines | Ink, Yarn Spinner, graphes JSON | — |
| 7 | game-ai | disciplines | FSM, BT, utility, GOAP, steering, A* | — |
| 8 | game-feel | disciplines | shake, hit-stop, tweens easés, squash & stretch | ★★★ |
| 9 | game-ui-ux | disciplines | HUD, ancres, safe areas, focus manette, accessibilité (reduce motion) | ★ |
| 10 | input-systems | disciplines | actions, deadzones stick, buffer, rebinding | — |
| 11 | level-design | disciplines | métriques joueur, gating, pacing | — |
| 12 | performance-optimization | disciplines | CPU vs GPU bound, draw calls, pooling, GC | ★ |
| 13 | physics-tuning | disciplines | pas fixe, interpolation, CCD, damping | ★ |
| 14 | procedural-gen | disciplines | RNG seedé, bruit, WFC, donjons, loot | ★★ |
| 15 | save-systems | disciplines | sauvegarde atomique, slots, migration | — |
| 16 | shader-programming | disciplines | dissolve, outline, fresnel, post, GLSL↔HLSL | ★★★ |
| 17 | ebitengine-game | ebitengine | jeux 2D en Go (Ebitengine v2) | — |
| 18 | card-game | genres | deckbuilders, effets data-driven | — |
| 19 | fps-shooter | genres | hitscan, recul, TTK, lag compensation | — |
| 20 | platformer | genres | coyote, buffer, gravité de chute, apex | ★★ |
| 21 | puzzle | genres | match-3, Sokoban, undo, solveur | — |
| 22 | roguelike | genres | runs, permadeath, seeds quotidiens | — |
| 23 | rpg | genres | stats, XP, formules de dégâts, loot | — |
| 24 | survival-crafting | genres | récolte, recettes, faim, base | — |
| 25 | tower-defense | genres | vagues, ciblage, économie | — |
| 26 | visual-novel | genres | Ren'Py, routes, texte machine à écrire | ★ |
| 27 | godot-2d-movement | godot | CharacterBody2D, plateforme/top-down | — |
| 28 | godot-3d-essentials | godot | Camera3D, lumières, WorldEnvironment (tonemap, fog) | ★ |
| 29 | godot-animation | godot | AnimationPlayer, AnimationTree, Tweens | ★★★ |
| 30 | godot-audio | godot | AudioStreamPlayer, bus, position de lecture pour beat sync | ★ |
| 31 | godot-csharp | godot | C#/.NET dans Godot | — |
| 32 | godot-export | godot | presets d'export, web COOP/COEP | — |
| 33 | godot-gdscript-headless-testing | godot | tests GDScript headless en CI | — |
| 34 | godot-gdscript | godot | GDScript 2.0, typage, await | — |
| 35 | godot-multiplayer | godot | ENet, RPC, synchronizers | — |
| 36 | godot-nodes-scenes | godot | scènes .tscn, autoloads, chemins res:// | — |
| 37 | godot-physics | godot | corps, layers/masks, raycasts, Jolt | — |
| 38 | godot-resources | godot | Resources custom, .tres | — |
| 39 | godot-shaders | godot | Godot Shading Language, render modes | ★★★ |
| 40 | godot-signals-groups | godot | signaux, groupes, event bus | — |
| 41 | godot-tilemap | godot | TileMapLayer, terrains | — |
| 42 | godot-ui-control | godot | Control, Containers, Theme, focus | ★ |
| 43 | bevy-ecs | other-engines | Bevy 0.20 (Rust), ECS | — |
| 44 | defold-core | other-engines | Defold 1.14 (Lua) | — |
| 45 | love2d-core | other-engines | LÖVE 11 (Lua), pixel art net | — |
| 46 | pygame-core | other-engines | pygame-ce, boucle, delta time | — |
| 47 | roblox-characters | other-engines | Humanoid, rigs R6/R15, animations | ★ |
| 48 | roblox-datastores | other-engines | persistance Roblox | — |
| 49 | roblox-luau | other-engines | Luau, scripts client/serveur | — |
| 50 | roblox-networking | other-engines | RemoteEvents, anti-exploit | — |
| 51 | roblox-physics | other-engines | contraintes, raycast, ownership | — |
| 52 | roblox-simulator-economy | other-engines | courbes de coût, rebirth | — |
| 53 | roblox-studio-workflow | other-engines | édition sûre de places / Rojo, Studio MCP | — |
| 54 | roblox-ui | other-engines | ScreenGui, UDim2, safe areas | ★ |
| 55 | unity-animation | unity | Animator, blend trees, layers, IK, root motion | ★★ |
| 56 | unity-build-pipeline | unity | Build Profiles, IL2CPP, Addressables | — |
| 57 | unity-build-size | unity | réduire la taille de build | — |
| 58 | unity-csharp-scripting | unity | MonoBehaviour, sérialisation, .meta | — |
| 59 | unity-input-system | unity | Input System, action maps | — |
| 60 | unity-navmesh | unity | NavMeshSurface, agents | — |
| 61 | unity-physics | unity | Rigidbody, raycasts | — |
| 62 | unity-scriptableobjects | unity | ScriptableObjects, event channels | — |
| 63 | unity-tilemap-2d | unity | Tile Palette, Rule Tiles | — |
| 64 | unreal-behavior-trees | unreal | BT, Blackboard, EQS, StateTree | — |
| 65 | unreal-blueprints | unreal | Blueprints, interfaces, dispatchers | — |
| 66 | unreal-cpp-gameplay | unreal | UCLASS/UPROPERTY, Gameplay Framework | — |
| 67 | unreal-enhanced-input | unreal | Input Actions, Mapping Contexts | — |
| 68 | unreal-niagara | unreal | VFX Niagara, émetteurs, bounds, GPU/CPU | ★★★ |
| 69 | unreal-packaging | unreal | Shipping, cook, RunUAT | — |
| 70 | phaser-arcade-physics | web-engines | Phaser 4 Arcade Physics | — |
| 71 | phaser-core | web-engines | Phaser 4 config, scènes, migration 3→4 | ★ |
| 72 | pixijs-rendering | web-engines | PixiJS v8, scene graph, filtres, playable ads | ★ |
| 73 | threejs-gltf-loading | web-engines | GLTFLoader, décodeurs, AnimationMixer | ★★★ |
| 74 | threejs-materials-lighting | web-engines | PBR, ombres, IBL, tone mapping | ★★ |
| 75 | threejs-scene-setup | web-engines | renderer, boucle `setAnimationLoop` + Timer, resize | ★★ |
| 76 | game-docs | workflows | GDD une page, notes de feature | — |
| 77 | game-jam | workflows | scope et livraison en jam | — |
| 78 | itch-publish | workflows | butler, HTML5 sur itch.io | — |
| 79 | prototype-fast | workflows | prototype jetable en ~1 h | ★ |
| 80 | steam-publish | workflows | Steamworks, SteamPipe | — |

## Patterns / Code
Le routeur (`router/SKILL.md`) charge **2 ou 3 skills** par requête (moteur + tâche) ; 366 prompts de test, **98,7 %** de déclenchement correct (judges Claude, résultats auto-déclarés dans `evals/RESULTS.md`). Installation : `npx skills add gamedev-skills/awesome-gamedev-agent-skills` ou plugin Claude Code `gamedev@awesome-gamedev-agent-skills` (bundles par moteur).

## Pièges à éviter
- **Aucune skill Blender** dans ce dépôt (Blender n'apparaît que comme DCC d'export glTF) ; aucune skill particules hors Unreal (pas de Unity VFX Graph, pas de Godot GPUParticles), **pas de Timeline Unity** ni de tweening Unity.
- Skills datées/versionnées (Godot 4.7, Unity 6.3, UE 5.8, three r187) : vérifier la version de son projet.
- Installer les 80 skills d'un coup peut tronquer les descriptions dans le budget de listing de l'agent (1 % du contexte dans Claude Code) → préférer routeur + bundle moteur.

## 💎 À retenir
- 4 skills ★★★ « universelles » pour le motion : **game-feel, camera-systems, shader-programming, godot-animation (Tween)** — leurs valeurs se transposent à [[GSAP]], [[Motion (Framer Motion)]], [[Remotion]], [[Three.js]].
- ~55 skills sur 80 sont sans intérêt motion (réseau, build, IA, économie, input).
- Qualité élevée : code vérifié sur moteurs réels, pièges concrets, versions datées.

## Liens
[[Game feel et juice]] · [[Index Scenario Blender]] · [[gamedev-skills-awesome-gamedev-agent-skills]] · [[Blender]] · [[Three.js]]
