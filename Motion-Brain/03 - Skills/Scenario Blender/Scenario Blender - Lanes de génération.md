---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/docs/USER_GUIDE.md
licence: GPL-3.0-or-later
tags: [motion, blender, ia, image, video, 3d, pbr, audio, hdri, scenario]
---
# Scenario Blender - Lanes de génération

> Vue d'ensemble des neuf « lanes » de l'extension Scenario pour Blender 5.0+ : Image, Video, 3D, Materials, Audio, Environment, Render Image, Render Video, Blockout. Chaque lane prend des entrées de la scène (capture viewport, caméra, playblast, mesh sélectionné) et renvoie le résultat là où l'on travaille (texture, mesh au curseur, strip dans le VSE, World).

## Quand l'utiliser
Pour générer des **assets d'appoint** d'un plan motion 3D sans quitter Blender : texture de fond, HDRI d'ambiance, musique calée sur la durée de la scène, mesh de décor, clip vidéo d'insert.

## Règles clés
| Lane | Modèles cités (exemples) | Entrées scène | Sortie / placement | Valeurs utiles |
|---|---|---|---|---|
| **Image** | catalogue Scenario, LoRA/compositions | références | datablock image, texture, image plane, fond caméra | import auto PNG / OpenEXR scanline |
| **Video** | Seedance, Kling, Veo, Wan, LTX (+ audio-to-video) | **Viewport clip / Camera clip** (MP4 muet) | **Add video strip** (MP4/WebM ≤ 512 Mio) au frame confirmé | capture 1280 px grand côté ; **Match timeline** |
| **3D** | Meshy, Rodin, Tripo, Hunyuan ; mondes Marble, HY World, TripoSplat | texte, image, multi-view, mesh sélectionné (Edit) | groupe au curseur 3D | Tripo P2 par défaut, **Auto Size**, **50 000 faces** ; GLB/glTF/FBX/OBJ/PLY ≤ 256 Mio |
| **Materials** | PATINA Material / Image to Maps / Material Extract, Scenario Texture | prompt ou photo | jeu PBR (base color, normal, roughness, metalness, height) appliqué à un slot | **Tile size 2 m** par défaut ; height → bump ; box projection si pas d'UV |
| **Audio** | ElevenLabs, Google Lyria, ACE-Step, Minimax, Gemini TTS, Sonilo | — | **Add audio strip** (MP3/WAV/OGG) | durée musique = longueur de scène (frame range / fps) ; WAV natif conservé |
| **Environment** | Scenario Skybox GPT (**3840 × 1920**), Flux, HY World | prompt / image / panorama 2:1 | **Set panorama as World**, **Make HDRI** (OpenEXR) | Upscale 2× max, plafond **32 mégapixels** pour le World |
| **Render Image / Video** | GPT Image 2.5 Sunburst ; Seedance, Minimax, Runway Aleph… | capture scène / playblast | still ou clip stylisé | voir [[Scenario Blender - Render Image et Render Video]] |
| **Blockout** | Best (Claude Opus) / Fast (Gemini Flash) | description / image | collection `Blockout` | voir [[Scenario Blender - Blockout]] |

Édition de mesh (3D > Edit) : **Remesh, Retexture, UV Unwrap, Rigging, Animate, Parts** — voir [[Scenario Blender - Animate, Rigging et retarget]]. Retexture par défaut : **Meshy 7 Retexture** (~1 min, garde les UV, conserve la tête d'un personnage debout) ; alternatives plus sélectives mais **10–16 min**.

Gaussian splats : importés en **nuage de points coloré** (1 000 000 points par défaut, modificateur *Scenario Splat Points* pour la taille) — Blender ne rend pas les splats ; SPZ v4 non lu.

## Patterns / Code
- **Fond animé derrière la scène** : résultat vidéo → **Set as camera background (N)** (50 % d'opacité, démarre au frame courant).
- **Image plane** : **Add image plane (N)** = plan de 1 m de haut, base au curseur, face à la vue Front, transparence conservée, option **Unlit** (couleurs non affectées par les lumières) — pratique pour des cartons 2D dans une scène 3D.
- **Musique à la bonne durée** : régler d'abord frame range + fps, puis ouvrir le lane Audio (durée pré-remplie).

## Pièges à éviter
- Les strips vidéo/audio n'embarquent pas l'audio intégré (vidéo) et jouent au fps de la scène ; ils lisent une **copie locale** de l'extension → relinker vers l'Output Folder avant de partager un `.blend`.
- 3D importé non texturé → passer en **Material Preview**.
- Import FBX animé : garde le fps du fichier.
- Panorama : coutures et lumière **non vérifiées** par l'extension — contrôler à l'œil.
- Jamais deux copies de l'extension (ZIP + dépôt) installées.

## 💎 À retenir
- Le lane Audio cale la durée de musique sur le frame range : **fixer le timing d'abord**.
- Image plane Unlit + fond caméra vidéo = outils de compositing rapides dans la 3D.
- Toujours lire le prix (CU) affiché sur Generate ; confirmation obligatoire > 500 CU par défaut.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Render Image et Render Video]] · [[Scenario Blender - Animate, Rigging et retarget]] · [[Scenario Blender - Blockout]] · [[Index Scenario Blender]]
