---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/scenario/core/scene/shot_plan.py
licence: GPL-3.0-or-later
tags: [motion, blender, camera, previs, orbit, dolly, keyframes, bezier, scenario]
---
# Scenario Blender - Camera path planner

> Le planificateur de mouvements de caméra de l'extension Scenario pour Blender : 20 mouvements prédéfinis (orbites, ellipses, dolly, truck, crane, arcs, flyover…) calculés à partir de la boîte englobante du sujet, plus un parseur texte déterministe (« slow ellipse 2, 8 s, 35mm, hold 2 s »). C'est **la partie la plus réutilisable du dépôt pour le motion design** : les formules sont pures (pas de `bpy`), gratuites (aucun appel réseau) et transposables à n'importe quel outil 3D.

## Quand l'utiliser
- Faire un **turntable / orbit produit** ou un reveal de packshot dans Blender sans keyframer à la main.
- Préparer une **previs** (playblast « Camera clip ») avant de l'envoyer au lane Render Video (voir [[Scenario Blender - Render Image et Render Video]]).
- S'inspirer des **ratios de cadrage** (distance de fit, hauteurs, rayons) pour ses propres rigs caméra dans [[Blender]], [[Three.js]] ou [[React Three Fiber]].

UI : onglet Scenario > lane **Render Video** > **Camera path**. Taper la description puis **Plan**, ou choisir un preset > **Place markers** > ajuster les marqueurs numérotés (et leur *hold*) > **Build camera path**. La caméra créée s'appelle `Scenario Shot Camera` ; **Clear path** supprime caméra et marqueurs.

## Règles clés (valeurs du code source)
### Constantes
| Constante | Valeur | Rôle |
|---|---|---|
| `SENSOR_WIDTH` | 36 mm | capteur par défaut de Blender |
| `FILL` | 0.7 | le sujet occupe ~70 % de la largeur du cadre |
| `DEFAULT_FOCAL` | 35 mm | focale par défaut |
| `DEFAULT_DURATION` | 6 s | durée par défaut |
| Durée min / max | 1 s / 60 s | bornes du parseur |
| `MIN_SEGMENT_SHARE` | 0.05 | un segment de longueur nulle reçoit quand même 5 % du temps |
| Focale (parseur) | 8–400 mm ; « wide » = 24 mm ; « tele/tight/long lens » = 85 mm | |

### Distance de fit (cœur du cadrage)
```
half_fov = atan((36 / 2) / focal)
d = diagonale_bbox / (2 * 0.7 * tan(half_fov))
```
Toute la bibliothèque s'exprime en multiples de `d` (distance) et de `size` (plus grande dimension de la bbox) → les mouvements s'adaptent automatiquement à la taille du sujet et à la focale.

### Les 20 presets
| Groupe | Preset | Géométrie (d = fit distance, size = plus grande dimension) | Boucle fermée |
|---|---|---|---|
| Orbits | `orbit` | cercle à hauteur centre + 0.35·size, 12 pas | oui |
| | `orbit_high` | hauteur + 0.95·size, rayon calculé sur 1.15·d (plongée) | oui |
| | `orbit_low` | hauteur − 0.3·size (contre-plongée « hero ») | oui |
| | `spiral_in` | 1 tour, rayon 1.6·d → 0.8·d, descend de 0.6·size à 0.25·size | non |
| Ellipses | `ellipse_1` | ellipse large 2:1 (rx 1.7·d, ry 0.85·d), hauteur + 0.3·size | oui |
| | `ellipse_2` | ellipse inclinée (1.3·d × 0.9·d), monte de 1.1·size sur le côté opposé | oui |
| | `ellipse_3` | ellipse serrée, plus profonde que large (0.6·d × 0.95·d) : révèle lentement le dos | oui |
| Dolly & truck | `dolly_in` / `dolly_out` | ligne droite 2.2·d → 0.8·d, hauteur + 0.25·size | non |
| | `truck_left` / `truck_right` | latéral ±0.7·d à profondeur d constante | non |
| | `pedestal_up` / `pedestal_down` | vertical de −0.4·size à +0.9·size | non |
| | `zoom_in` | caméra fixe à 1.1·d, **focale animée** de focal/2 (min 8 mm) → focal | non |
| Crane & arcs | `crane` | bas devant (−0.2·size) → haut (+1.2·size) à 0.9·d | non |
| | `arc_left` / `arc_right` | quart de tour (π/2), 4 pas | non |
| | `top_down` | descend de 2.2·d à 0.9·d au-dessus du sujet | non |
| Other | `pan` | gauche → droite ±0.9·d (plus large qu'un truck) | non |
| | `flyover` | haut et loin → plongée vers le sujet (3 points) | non |

Alias hérités 0.6.0 : `push_in` = `dolly_in`, `pull_back` = `dolly_out`. Preset par défaut : `orbit`.

### Répartition temporelle (`frame_schedule`)
- Clés de la frame 1 à `round(duration × fps)` : **12 s à 24 fps = frames 1 à 288**.
- Chaque waypoint peut avoir un `hold` (pause en secondes) → deux clés identiques.
- Si la somme des holds ≥ 75 % de la durée, ils sont réduits proportionnellement : **au moins 25 % du temps reste au mouvement**.
- Le temps restant est réparti **au prorata de la longueur de chaque segment** (vitesse ~constante dans l'espace), avec le plancher de 5 %.

### Interpolation appliquée
Après insertion des clés : toutes les keyframes passent en `interpolation = "BEZIER"`, `easing = "AUTO"` (caméra et `lens`). Visée : soit un contrainte **Track To** (`TRACK_NEGATIVE_Z`, up `UP_Y`) vers un empty cible au centre de la bbox, soit des rotations Euler calculées par waypoint. La focale n'est keyframée que si elle varie entre waypoints.

## Patterns / Code
### Parseur texte (déterministe, pas d'IA)
Le premier mouvement cité gagne (« dolly in and then orbit » → `dolly_in`). Le *hold* est lu et retiré **avant** la durée (« orbit, hold 2 s » ne donne pas une durée de 2 s).
```python
plan_from_text("slow ellipse 2, 8 s, 35mm, hold 2 s")
# -> {"preset": "ellipse_2", "duration": 12.0, "focal": 35.0, "hold": 2.0}
#    "slow"/"gently" = durée × 1.5 ; "fast"/"snappy"/"quick" = × 0.6 ; puis clamp 1–60 s
```
Vocabulaire reconnu (extraits) : `turntable|around|360|spin` → orbit ; `bird's eye|overhead|top-down` → top_down ; `low angle|hero angle|worm's eye` → orbit_low ; `drone|aerial|swoop|fly` → flyover ; `pull back|reveal|zoom out` → dolly_out ; `push in|closer|approach` → dolly_in ; `rise|lift|up and over|tilt down` → crane ; `crab/slide/truck left|right` → truck.

### Recréer l'orbite produit en `bpy` (complément, logique reprise du plugin)
```python
import bpy, math
from mathutils import Vector

def fit_distance(diag, focal, fill=0.7, sensor=36.0):
    return diag / (2 * fill * math.tan(math.atan(sensor / 2 / focal)))

obj = bpy.context.active_object
pts = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
lo = Vector(map(min, *[p.to_tuple() for p in pts])); hi = Vector(map(max, *[p.to_tuple() for p in pts]))
centre, ext = (lo + hi) / 2, hi - lo
size, diag = max(ext), ext.length
d = fit_distance(diag, 35.0)
dz = 0.35 * size
r = math.sqrt(max(d*d - dz*dz, (0.5*d)**2))          # _horizontal_radius du plugin
cam = bpy.data.objects.new("Orbit Cam", bpy.data.cameras.new("Orbit Cam"))
bpy.context.scene.collection.objects.link(cam)
cam.data.lens = 35.0
fps, dur, steps = 24, 8.0, 12
for i in range(steps + 1):                             # 13 clés : la dernière = la première
    a = 2 * math.pi * i / steps
    cam.location = (centre.x + r*math.sin(a), centre.y - r*math.cos(a), centre.z + dz)
    cam.keyframe_insert("location", frame=1 + round(i / steps * (dur * fps - 1)))
tt = cam.constraints.new("TRACK_TO"); tt.track_axis = "TRACK_NEGATIVE_Z"; tt.up_axis = "UP_Y"
# tt.target = un Empty placé à `centre`
```
Pour un **turntable bouclable** (GIF, loop social), passer ensuite les clés en `LINEAR` : le `AUTO` easing du plugin ralentit au premier et au dernier waypoint, ce qui crée un « à-coup » au point de bouclage (complément).

## Pièges à éviter
- **Easing AUTO sur une orbite fermée** : le plugin ferme la boucle (dernier waypoint = premier) mais garde des Bézier auto → micro-ralentissement au raccord. Bien pour un plan unique, mauvais pour un loop.
- **Sujet = bbox** : un objet très allongé (épée, logo large) donne une distance calculée sur la diagonale → le sujet peut paraître petit. Ajuster `FILL` mentalement ou rapprocher les marqueurs.
- **Ellipse 2/3 vs « ellipse »** : le parseur lit « ellipse » seul comme `ellipse_1` ; il faut écrire « ellipse 2 » / « two » / « ii ».
- **Un seul mouvement par path** : « dolly in puis orbit » ne fait qu'un dolly. Enchaîner = deux plans.
- **Match timeline** : quand il est actif, c'est la durée du *modèle vidéo* qui impose celle du path ; vérifier les limites du modèle.
- Le path remplace `scene.frame_start/frame_end` et désactive le preview range.

## 💎 À retenir
- Formule de cadrage universelle : `d = diag / (2 · 0.7 · tan(atan(18/focal)))` → le sujet remplit ~70 % du cadre quelle que soit la focale.
- Temps réparti **au prorata de la distance** + holds plafonnés à 75 % : vitesse perçue constante, pauses lisibles.
- Hauteurs de référence : orbit +0.35·size, high +0.95·size, low −0.3·size ; dolly de 2.2·d à 0.8·d.
- Le vocabulaire du parseur est un bon **glossaire de mouvements caméra** pour écrire des prompts vidéo (Seedance, Kling, Veo…).
- Pour un loop parfait : clés linéaires ou easing cyclique, pas d'AUTO Bézier.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Render Image et Render Video]] · [[Scenario Blender - Film recipe]] · [[Caméra - follow, damping et cadrage]] · [[Easing]] · [[Timing et durées]] · [[Blender - Turntable produit avec le camera path planner]] · [[Index Scenario Blender]]
