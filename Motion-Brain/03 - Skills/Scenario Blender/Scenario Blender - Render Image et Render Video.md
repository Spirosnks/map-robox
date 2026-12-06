---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/docs/USER_GUIDE.md
licence: GPL-3.0-or-later
tags: [motion, blender, ia, video-to-video, previs, playblast, seedance, render, scenario]
---
# Scenario Blender - Render Image et Render Video

> Les deux lanes « rendu IA » de l'extension : on capture la scène Blender (viewport ou caméra, éventuellement en **grey clay**) et un modèle image-to-image ou video-to-video la « peint » en rendu fini en gardant objets, positions, caméra et cadrage. C'est le pont **previs 3D → plan final stylisé** sans passer par un rendu Cycles.

## Quand l'utiliser
- Tester un **look** (matières, lumière, ambiance) sur une composition validée en greybox.
- Transformer un **playblast animé** (avec un [[Scenario Blender - Camera path planner|camera path]]) en clip stylisé.
- Produire une première image (first frame) qui guidera ensuite un modèle vidéo.

## Règles clés
### Render Image
- **Scene to render** : *Viewport* ou *Scene camera* (+ option *Grey clay capture*), puis **Capture and upload scene**. La capture garde le ratio du cadre caméra ou du viewport.
- **Modèle par défaut** : GPT Image 2.5 Sunburst (tout modèle image-to-image accepté).
- **Look** : description du rendu (« weathered steampunk copper, overcast light »). Vide → **Prepare look with Prompt Spark** (activé par défaut) en écrit un, **avec son propre prix et sa propre approbation**. Désactiver Spark = rendu « photoréaliste » par défaut.
- **Style images** : références de palette/matières/lumière. **La capture est toujours l'image 1.**
- Le modèle reçoit la consigne de garder la scène à l'identique et d'utiliser les style images uniquement pour le look.

### Render Video
- **Clip to render** : Viewport ou Scene camera ; capture = **MP4 muet** sur le preview range (ou le scene range), **sans padding ni trim**, 1280 px sur le grand côté (comme le lane Video).
- **Match timeline** règle la durée du modèle (et celle du camera path) — mais ne modifie pas un clip déjà uploadé : **régler le range avant de capturer**.
- Modèles : Seedance, Minimax, Runway Aleph, Gemini, Grok et autres video-to-video.
- **Reference frames** = style images ; **Prompt Spark exige une first frame**.
- **First frame** : capturée avec le clip, uploadée seule, ou réutilisée depuis un résultat image (**Use as video first frame (N)**, sans ré-upload ni coût).
- Exception documentée : **Seedance 2.5, 2.0 Fast, 2.0 Mini, Minimax H3, Wan 3.0** n'acceptent pas first frame + clip ensemble ; l'image guide alors seulement le look d'ouverture.

### Coûts (Creative Units, CU)
- Le bouton **Generate (N CU)** affiche le prix du formulaire ; re-chiffré après tout changement de scène (« Scene changed; updating the price »).
- Au-delà de **500 CU** (préférence *Confirm generations above*, 0 = toujours demander) une confirmation explicite est requise.
- « from N CU » = prix plancher (référence pas encore uploadée, workflow en boucle).

## Patterns / Code
Séquence type previs → plan final :
1. Greybox (à la main ou via [[Scenario Blender - Blockout]]).
2. Camera path (« slow orbit low, 6 s, 50mm ») → **Build camera path**.
3. Render Image sur une frame clé, Grey clay activé → itérer le *Look* jusqu'à validation.
4. **Use as video first frame** sur le résultat validé.
5. Render Video : Scene camera + Match timeline → **Capture and upload scene** → Generate.
6. Résultat : **Add video strip (N)** dans le VSE au frame confirmé, ou **Set as camera background** (fond caméra à 50 % d'opacité) pour comparer à la previs.

Via agent MCP, la même préparation est exposée (`capture_reference`, `estimate_cost`, `generate`, `wait_for_job`…) — voir [[Scenario Blender - Agents MCP]].

## Pièges à éviter
- **« The render moved things around »** (troubleshooting officiel) : utiliser une capture plus propre (**Grey clay**, vue caméra), **moins de style images**, et décrire **matières et lumière plutôt que le contenu**.
- Clip uploadé = figé : un changement de timeline après upload n'a aucun effet → recapturer.
- Le prompt Spark automatique est **facturé séparément** avant le rendu.
- Captures de scène = **GUI requise** (pas en `--background`).
- Les combinaisons d'inputs interdites ne sont détectées que si la description du modèle le dit (11 modèles sur 709 au 2026-10-10) : le reste échoue côté service.
- Les strips vidéo ajoutés lisent une **copie locale** gérée par l'extension : désinstaller l'extension supprime ces médias (relinker vers l'Output Folder).

## 💎 À retenir
- Pipeline : **greybox → camera path → look validé en still → first frame → video-to-video**.
- Grey clay + vue caméra + peu de références = fidélité maximale à la composition.
- Fixer le frame range **avant** la capture ; vérifier les limites de durée du modèle.
- Le coût s'affiche avant chaque génération ; Spark = coût additionnel.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Camera path planner]] · [[Scenario Blender - Blockout]] · [[Scenario Blender - Film recipe]] · [[Blender - Previs greybox vers plan IA avec Scenario]] · [[FFmpeg]] · [[Index Scenario Blender]]
