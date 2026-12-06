---
type: workflow
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin
licence: GPL-3.0-or-later
tags: [motion, blender, turntable, packshot, orbit, camera, loop, rendu]
---
# Blender - Turntable produit avec le camera path planner

> Recette pas à pas pour un **packshot en orbite de 8 s** (bouclable ou avec hold final) dans Blender, en s'appuyant sur le camera path planner de l'extension Scenario (gratuit, aucun crédit) — ou sur son équivalent `bpy` si l'extension n'est pas installée.

## Quand l'utiliser
Présentation produit, logo 3D, objet héros d'un explainer, boucle pour réseaux sociaux.

## Règles clés
- Focale **50 mm** pour un produit (35 mm par défaut du plugin = plus de perspective) ; `orbit_low` pour un effet « héros ».
- Durée : 8 s à 30 fps = **240 frames** ; un hold final de 1–2 s laisse lire le produit.
- Pour une **boucle parfaite** : pas de hold, clés en **Linear**.

## Patterns / Code
1. **Scène** : produit à l'origine, sol (ou fond infini), éclairage 3 points ou HDRI (lane Environment ou HDRI maison). Fps 30, résolution finale.
2. **Sélectionner le produit** (la bbox de la sélection sert de sujet si l'option est active).
3. Sidebar `N` > **Scenario** > lane **Render Video** > **Camera path** : taper `orbit low, 8 s, 50mm` → **Plan**. (Variante : preset *Orbit low* > **Place markers** > ajuster les 12 marqueurs > **Build camera path**.)
4. Vérifier : bouton lecture du planner, ou via agent MCP `capture_views(mode="frames", frame_count=8)` pour une planche contact.
5. **Boucle** : Graph Editor, tout sélectionner (`A`), `T` > **Linear** sur la location de `Scenario Shot Camera` (le plugin pose des Bézier *Auto* qui ralentissent au raccord). Supprimer la dernière frame dupliquée à l'export si le lecteur boucle (frame N = frame 1).
   **Plan avec pause finale** : garder Bézier et écrire `orbit low, 8 s, 50mm, hold 1.5 s` (le hold est retiré de la durée de mouvement, plafonné à 75 % du total).
6. Rendu : EEVEE pour valider, Cycles pour la finition ; View Transform **Standard** si couleurs de charte. Sortie séquence PNG puis :
   ```sh
   ffmpeg -framerate 30 -i render/frame_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart turntable.mp4
   ```
7. (Option) Styliser : Render Video + Seedance etc. → voir [[Blender - Previs greybox vers plan IA avec Scenario]].

Sans l'extension : script `bpy` d'orbite (même formule de distance `d = diag / (2·0.7·tan(atan(18/focal)))`, hauteur +0.35·size) dans [[Scenario Blender - Camera path planner]].

## Pièges à éviter
- Produit très allongé : la distance calculée sur la diagonale le rend petit → rapprocher les marqueurs ou monter la focale.
- Le path réécrit `frame_start/frame_end` et coupe le preview range.
- « Slow » multiplie la durée par 1.5 (8 s → 12 s) : écrire la durée voulue sans adverbe.
- Le motion blur ne se juge qu'au rendu final.

## 💎 À retenir
- `orbit low, 8 s, 50mm` → Plan → Linear pour boucler, Bézier + hold pour finir.
- Séquence PNG + FFmpeg `yuv420p` pour une compatibilité maximale.

## Liens
[[Blender]] · [[Scenario Blender - Camera path planner]] · [[Scenario Blender - Agents MCP]] · [[FFmpeg]] · [[Easing]] · [[Index Scenario Blender]]
