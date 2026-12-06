---
type: outil
source: scenario-labs/blender-plugin ; gamedev-skills/awesome-gamedev-agent-skills (+ complément)
url: https://www.blender.org
licence: GPL-2.0-or-later (Blender) · add-ons publiés : GPL-compatibles
tags: [motion, blender, 3d, animation, graph-editor, geometry-nodes, eevee, cycles, rendu, python]
---
# Blender

> Suite 3D libre (modélisation, animation, simulation, rendu, montage). Pour le motion design : keyframes + **Graph Editor** pour le timing, **Geometry Nodes** pour le procédural/motion graphics, **EEVEE** (rapide) ou **Cycles** (path tracing) pour le rendu, Python (`bpy`) pour automatiser. Les sources de ce vault couvrent surtout l'**automatisation caméra/IA** (extension Scenario) et l'**export glTF** ; le reste de cette note est du **complément** (connaissance générale, à vérifier sur ta version).

## Quand l'utiliser
- Motion design 3D : packshots, logos 3D, abstraits procéduraux, explainers 3D, previs.
- Préparer des assets/animations pour le web ([[Three.js]], [[React Three Fiber]]) via glTF.
- Générer des plans par IA depuis une previs (extension [[Scenario (IA générative)]]).

## Règles clés
### Animation & Graph Editor (complément)
- Insérer une clé : `I` (sur la propriété survolée) ; auto-key : bouton record de la Timeline.
- Graph Editor : `T` = type d'interpolation (**Constant, Linear, Bézier** + presets d'easing **Sine, Quad, Cubic, Quart, Quint, Expo, Circ, Back, Bounce, Elastic**), `Ctrl+E` = mode d'easing (Auto / Ease In / Ease Out / In-Out), `V` = type de poignée (Auto Clamped par défaut, Vector, Aligned, Free), `Shift+E` = extrapolation (Constant / Linear / Make Cyclic).
- **Modificateurs de F-curve** : *Noise* (wiggle procédural, l'équivalent du `wiggle()` d'After Effects), *Cycles* (boucle), *Stepped* (animation « à 2s/à 3s », look stop-motion), *Envelope*, *Generator*.
- Keyframes en Python : `key.interpolation = 'BACK'`, `key.easing = 'EASE_OUT'`, `key.back` (dépassement, défaut 1.70158 comme les eases « back » du web), `key.amplitude` / `key.period` pour *Elastic*.
- **NLA Editor** : empiler/mélanger des actions (le retarget Scenario y range les clips en pistes mutées).
- **Actions « layered »** (Blender 4.4+/5.x) : les F-curves vivent dans `action.layers → strips → channelbags` ; l'ancien `action.fcurves` n'est plus fiable → helper `fcurves_of()` dans [[Scenario Blender - Animate, Rigging et retarget]].
- Motion paths (Object/Pose > Motion Paths) pour juger les arcs (cf. [[12 principes de l'animation]]).

### Geometry Nodes pour le motion (complément)
- Node **Scene Time** (secondes/frames) pour animer sans clé ; **Simulation Zone** (depuis 3.6) pour les effets à état (traînées, croissance) ; **Repeat Zone** (4.0) ; **For Each Element** (4.3) ; nœud **Bake** pour figer une sim.
- Patterns classiques : *instances sur points* + *Random Value* seedé (→ discipline de seed : [[Procédural - seeds, bruit et WFC]]), *String to Curves* pour la typo 3D animée ([[Typographie animée]]), *Noise Texture* pour déformer/décaler, *Trim Curve* pour les tracés qui se dessinent.

### Rendu pour le motion design (complément)
| | EEVEE | Cycles |
|---|---|---|
| Usage | itérations rapides, motion graphics stylisé, flat/toon | photoréalisme, verre, caustiques, packshots exigeants |
| Coût | temps réel à quelques s/frame | secondes à minutes/frame (denoiser OpenImageDenoise / OptiX) |
| Motion blur | oui (steps de rendu) | oui (shutter, défaut 0.5 frame) |
- **Color management** : la vue par défaut est **AgX** (depuis 4.0) ; pour des **aplats de couleur exacts** (charte, motion design flat), passer la View Transform en **Standard**.
- Sortie : rendre une **séquence PNG/EXR** puis encoder avec [[FFmpeg]] (reprise possible après crash, pas de recompression multiple) plutôt que du MP4 direct.
- Fps courants : 24 / 25 / 30 / 60 ; vérifier `fps_base` (29.97 = 30/1.001).
- Workbench / **Grease Pencil** pour le 2D et les looks dessinés (GP v3 depuis 4.3).

### Ce que disent les sources du vault
- **Camera path planner** (Scenario) : 20 mouvements caméra paramétriques, clés Bézier `AUTO` + Track To — [[Scenario Blender - Camera path planner]].
- **Export glTF** (gamedev) : *Apply All Transforms*, mètres, une racine propre, noms explicites, `.glb` — [[Three.js - glTF et animation]].
- **Pipeline 3D** (gamedev) : topologie, normales, UV, pivots, collision, LOD, GLB, contrôle dans le moteur cible — [[Assets - direction artistique et pipeline 3D]].
- Les add-ons qui importent `bpy` doivent être **GPL-compatibles** ; extensions.blender.org exige GPL-3.0-or-later et refuse les add-ons dépendant d'un service payant à clé.

## Patterns / Code
Passer toutes les clés d'un objet en ease-out-back (complément) :
```python
import bpy
ob = bpy.context.active_object
action = ob.animation_data.action
curves = action.fcurves if hasattr(action, "fcurves") else [
    fc for l in action.layers for s in l.strips for b in s.channelbags for fc in b.fcurves]
for fc in curves:
    for k in fc.keyframe_points:
        k.interpolation = 'BACK'; k.easing = 'EASE_OUT'; k.back = 1.70158
```
Rendu en ligne de commande :
```sh
blender -b scene.blend -o //render/frame_#### -F PNG -a   # moteur = celui du .blend (-E CYCLES pour forcer Cycles)
ffmpeg -framerate 30 -i render/frame_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 out.mp4
```

### Add-ons motion connus (complément — vérifier la compatibilité Blender 5.x)
| Add-on | Usage | Statut |
|---|---|---|
| **Rigify** | rigs de personnages générés | intégré (extension) |
| **AnimAll** | keyframer sommets, UV, attributs | intégré (extension) |
| **Auto-Rig Pro** | rigging + retarget + export moteurs | payant |
| **Animation Layers** | calques d'animation façon AE/Maya | payant |
| **Wiggle 2** | jiggle / spring bones | gratuit |
| **Sverchok** | nodes procéduraux paramétriques | gratuit |
| **Animation Nodes** | motion graphics nodal (historique) | plus maintenu pour les versions récentes ; Geometry Nodes le remplace |
| **Scenario** | génération IA, camera path, MCP | voir [[Index Scenario Blender]] |

## Pièges à éviter
- **AgX désature les couleurs vives** d'une charte → Standard pour du flat design.
- Échelle non appliquée avant export/rig → décalages à l'exécution.
- Easing Bézier *Auto* sur un loop → micro-ralentissement au raccord ; clés linéaires ou modificateur *Cycles*.
- Motion blur absent en viewport : ne juger le flou qu'au rendu.
- Encoder directement en MP4 depuis Blender : un crash = tout recommencer.
- Scripts trouvés en ligne pour `action.fcurves` : cassés sur les actions layered.

## 💎 À retenir
- Graph Editor : `T` interpolation, `Ctrl+E` easing, `V` poignées, modificateurs Noise/Cycles/Stepped.
- Geometry Nodes + Scene Time + seeds = motion graphics procédural sans clés.
- EEVEE pour itérer, Cycles pour la finition ; View Transform **Standard** pour les aplats ; séquence d'images + FFmpeg.
- Automatisation caméra et IA : [[Index Scenario Blender]].

## Liens
[[Index Scenario Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Camera path planner]] · [[Three.js - glTF et animation]] · [[Assets - direction artistique et pipeline 3D]] · [[FFmpeg]] · [[Easing]] · [[12 principes de l'animation]] · [[Typographie animée]] · [[Blender - Turntable produit avec le camera path planner]] · [[Blender - Previs greybox vers plan IA avec Scenario]] · [[Blender - Export glTF animé pour le web]]
