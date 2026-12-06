---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/camera-systems
licence: Apache-2.0
tags: [motion, camera, damping, smoothing, deadzone, look-ahead, cinemachine, godot, framerate]
---
# Caméra - follow, damping et cadrage

> La skill `camera-systems` : caméra qui suit **en douceur à n'importe quel framerate**, anticipe le mouvement (look-ahead), ignore les micro-mouvements (deadzone), ne montre jamais hors du décor et ne traverse pas les murs. Côté motion design, c'est la référence pour **tout suivi lissé** (caméra virtuelle qui suit un élément, parallax, curseur « magnétique ») et pour comprendre pourquoi `lerp(a, b, 0.1)` par frame est un bug.

## Quand l'utiliser
- Caméra 2D qui suit un sujet, caméra orbitale 3D, framing de plusieurs cibles, transitions gameplay ↔ cinématique.
- Toute animation procédurale « qui rattrape une cible » et doit se comporter pareil à 30, 60 ou 144 fps.

## Règles clés
### Lissage indépendant du framerate
```text
t = 1 - exp(-rate * dt)        # rate ≈ 5 (flottant) .. 12 (nerveux) ; 6–10 conseillé en 2D
pos = lerp(pos, target, t)
```
Alternative : ressort **critiquement amorti** (`Vector3.SmoothDamp` Unity) → même indépendance + continuité de vitesse, sans overshoot.
**Test chiffré** (cible à 300 px/s pendant 2 s) : avec `rate = 8`, retard ≈ **33 px à 30 fps et 37 px à 144 fps** (stable) ; avec `lerp(…, 0.1)` fixe ≈ **90 px vs 19 px** (dépend du framerate → bug).

### Ordre des opérations (rig 2D complet)
1. **Deadzone** (boîte ou cercle) : ne déplacer le focus que du **débordement**. Valeurs : **32–64 px**.
2. **Look-ahead** : `focus += direction · dist`, **40–120 px**, et **easer l'offset lui-même** sur **0.2–0.4 s** (sinon un demi-tour fouette l'image).
3. **Lisser** vers le focus (formule exp).
4. **Clamper la vue, pas le centre** : centre ∈ `[min + demi_vue, max − demi_vue]` (tenir compte du zoom) ; centrer sur un axe où le niveau est plus petit que la vue.
5. Ajouter le **shake en dernier** (offset additif écrit par [[Game feel - trauma, hit-stop et squash|game-feel]]).

### 3D
- Pivot invisible (épaule/tête) : **yaw sur le pivot, pitch sur un enfant**, caméra à `-springLength` en Z local.
- **Pitch clampé ≈ [-80°, +45°]** en orbite, **±80°** en vue subjective ; jamais de roll cumulé.
- Collision : spring arm / rayon, rayon de sonde > demi-taille du near plane.

### Multi-cibles et cinématique
- Boîte englobante des cibles → centre ; 2D : zoom pour faire tenir la boîte (+ marge, zoom min/max) ; 3D : reculer / ajuster le FOV.
- **Blend gameplay ↔ cutscene en ease-in-out** court ; **hard cut + reset du lissage** sur téléportation (sinon effet « lance-pierre »).

## Patterns / Code
Deadzone + look-ahead (Godot 4.7) :
```gdscript
func _camera_target(dt: float) -> Vector2:
    var to := target.global_position - _focus
    var dz := deadzone_half_extents                      # ex. Vector2(48, 32)
    _focus.x += clampf(absf(to.x) - dz.x, 0, INF) * signf(to.x)
    _focus.y += clampf(absf(to.y) - dz.y, 0, INF) * signf(to.y)
    var lead := target.velocity.normalized() * look_ahead_dist
    return _focus + lead
```
Transposition web (complément) : dans une boucle `requestAnimationFrame`, `x += (tx - x) * (1 - Math.exp(-8 * dt))` avec `dt` en secondes — c'est la version correcte du « lerp smoothing » utilisé pour curseurs et parallax.

### Correspondance des rigs
| Besoin | Godot 4.7 | Unity 6.3 (Cinemachine 3.x, `Unity.Cinemachine`) |
|---|---|---|
| Follow 2D + lissage + limites | `Camera2D` (`position_smoothing_*`, `limit_*`, `drag_*`) | `CinemachineCamera` + `CinemachinePositionComposer` + `CinemachineConfiner2D` |
| Orbite 3D | pivot + `SpringArm3D` + `Camera3D` | `CinemachineOrbitalFollow` + `CinemachineDeoccluder` |
| Shake | offset additif | `CinemachineBasicMultiChannelPerlin` ; `CinemachineImpulseSource` + `Listener` |
| Group framing | bbox + zoom manuel | `CinemachineTargetGroup` + `CinemachineGroupFraming` |
| Addon | PhantomCamera (v0.12, Godot 4.4+) | — |

## Pièges à éviter
- `lerp(pos, cible, const)` par frame : **flottant à 30 fps, nerveux à 144**.
- **Jitter** en suivant un corps physique : la physique tourne à 60 Hz, l'affichage à un autre rythme → interpolation physique, ou tout faire dans le même pas.
- **Lag d'une frame** si on suit avant que la cible ait bougé → `LateUpdate` / après la physique.
- Caméra **parentée** au joueur : hérite de chaque secousse.
- Pas de deadzone dans un jeu nerveux = caméra qui tremble à chaque micro-mouvement.
- Sensibilité souris Godot : lire `screen_relative` (pas `relative`, qui dépend de la taille de fenêtre).
- Noms Cinemachine 2.x (`CinemachineVirtualCamera`, `CinemachineFramingTransposer`) **dépréciés** en 3.x.

## 💎 À retenir
- `1 - exp(-rate·dt)` (rate 5–12) ou SmoothDamp : **jamais de lerp constant par frame**.
- Deadzone 32–64 px → look-ahead 40–120 px easé sur 0.2–0.4 s → lissage → clamp de la **vue** → shake additif.
- Orbite : pitch [-80°, +45°] ; reset du lissage sur les cuts.

## Liens
[[Game feel - trauma, hit-stop et squash]] · [[Scenario Blender - Camera path planner]] · [[Easing]] · [[Three.js]] · [[React Three Fiber]] · [[Game feel et juice]] · [[Index Gamedev]]
