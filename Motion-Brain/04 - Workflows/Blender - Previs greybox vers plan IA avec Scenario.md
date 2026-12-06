---
type: workflow
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/docs/USER_GUIDE.md
licence: GPL-3.0-or-later
tags: [motion, blender, previs, greybox, ia, video-to-video, seedance, scenario, vse]
---
# Blender - Previs greybox vers plan IA avec Scenario

> De la description d'un décor à un **clip stylisé de quelques secondes** posé dans le séquenceur de Blender : Blockout → camera path → look validé sur une image → first frame → Render Video → strip VSE. Chaque étape payante affiche son prix avant envoi.

## Quand l'utiliser
Moodfilm, pitch visuel, storyboard animé, plan d'ambiance pour un explainer, test de direction artistique avant un vrai rendu 3D.

## Règles clés
- Composition maîtrisée = **grey clay + vue caméra + peu de références** + look décrit en **matières et lumière** (pas en contenu).
- Fixer **fps + frame range avant toute capture** (clip figé à l'upload).
- Durée vidéo : vérifier les limites du modèle ; **Match timeline** aligne le modèle et le path.

## Patterns / Code
1. **Blockout** (lane Blockout) : décrire la scène avec échelles et héros ; Density *Medium* ; **Fast** pour explorer (< 1 min), **Best** pour la version retenue (3–4 min). Build. → [[Scenario Blender - Blockout]]
2. **Caméra** : lane Render Video > Camera path, ex. `slow crane, 6 s, 35mm` → Plan. Vérifier en lecture. → [[Scenario Blender - Camera path planner]]
3. **Look sur une image** : lane Render Image, *Scene camera* + *Grey clay capture*, frame clé (souvent la première) → Capture and upload scene → Look : « wet cobblestone at dusk, sodium street lamps, light fog, cinematic contrast » → Generate. Itérer (1 variable à la fois). → [[Scenario Blender - Render Image et Render Video]]
4. **First frame** : sur le résultat validé, **Use as video first frame (N)** (réutilisation sans upload ni coût).
5. **Clip** : lane Render Video, *Scene camera*, **Match timeline**, même Look → Capture and upload scene → lire le prix → Generate. Si le modèle refuse first frame + clip (Seedance 2.x, Minimax H3, Wan 3.0), l'image ne guide que le look d'ouverture.
6. **Montage** : **Add video strip (N)** au frame confirmé (audio intégré non repris) ou **Set as camera background (N)** pour comparer avec la previs à 50 % d'opacité.
7. **Son** : lane Audio, musique dont la durée est préremplie depuis le frame range → **Add audio strip (N)**. Mixage : voir [[Audio - ducking, loudness et beat sync]].
8. **Export** : rendu du VSE en séquence/MP4, ou pipeline Film pour un multi-plans ([[Scenario Blender - Film recipe]]).

Via agent : mêmes étapes avec `apply_blockout_plan`, `camera_path`, `render_form`, `estimate_cost`, `generate`, `wait_for_job` ([[Scenario Blender - Agents MCP]]).

## Pièges à éviter
- Objets qui bougent dans le rendu : capture trop chargée → grey clay, moins de style images.
- Rebuild du Blockout = perte des retouches dans la collection `Blockout`.
- Strips vidéo/son lisent une copie locale de l'extension : relinker vers l'Output Folder avant de partager le `.blend`.
- Timeout réseau / agent : inspecter les jobs, **ne pas regénérer**.

## 💎 À retenir
- **Blockout → camera path → still validé → first frame → clip → VSE.**
- Le still sert de contrat visuel ; le clip ne fait que l'animer.
- Toujours lire le prix ; Spark et blockout sont facturés à part.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Index Scenario Blender]] · [[Scenario Blender - Render Image et Render Video]] · [[Scenario Blender - Blockout]] · [[Scenario Blender - Camera path planner]]
