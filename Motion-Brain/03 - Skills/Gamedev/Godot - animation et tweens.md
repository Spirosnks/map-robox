---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/godot/godot-animation
licence: Apache-2.0
tags: [motion, godot, tween, animationplayer, animationtree, state-machine, easing, ui-animation]
---
# Godot - animation et tweens

> La skill `godot-animation` (Godot 4.7) : `AnimationPlayer` (clips keyframés), `AnimationTree` (state machines, blend spaces), `AnimatedSprite2D` et **`create_tween()`** pour les mouvements courts pilotés par code (pops d'UI, fades). Pour un motion designer, l'API Tween de Godot est un équivalent direct de [[GSAP]] : séquentiel par défaut, parallèle sur demande, transitions × eases.

## Quand l'utiliser
- Animer une UI ou un élément en code (pop, fade, slide) dans Godot.
- Piloter des clips de personnage via une state machine.
- Diagnostiquer « travel() ne fait rien », « Animation not found », « tween snaps back ».

## Règles clés
- **Un seul propriétaire par propriété** : AnimationPlayer (clips), AnimationTree (s'il est actif, il possède les pistes), Tween (mouvements ponctuels).
- **Transitions** : `TRANS_LINEAR, SINE, QUINT, QUART, QUAD, EXPO, ELASTIC, CUBIC, CIRC, BOUNCE, BACK, SPRING` ; **eases** : `EASE_IN, EASE_OUT, EASE_IN_OUT, EASE_OUT_IN`.
- Tweener chaînables : `.set_delay()`, `.from()`, `.from_current()`, `.as_relative()`.
- Séquentiel par défaut ; `set_parallel(true)` ; `set_loops(n)` (0 = infini) ; `tween_interval`, `tween_callback`, `tween_method`, **`tween_await(signal).set_timeout(s)`** (nouveau 4.7).
- Pistes AnimationPlayer : Property, 3D Pos/Rot/Scale, Blend Shape, **Call Method**, **Bezier Curve**, Audio Playback, Animation Playback ; loop None / Linear / **Ping-Pong**.
- Transitions de state machine : Immediate, Sync, At End ; conditions d'avance ou expression.

## Patterns / Code
Pop d'UI (scale depuis le centre + fade, en parallèle, 0.2 s back-out) :
```gdscript
func pop_in(node: Control) -> void:
    node.pivot_offset_ratio = Vector2(0.5, 0.5)   # 4.6+ ; avant : pivot_offset = size / 2
    node.scale = Vector2.ZERO
    node.modulate.a = 0.0
    var tw := create_tween().set_parallel(true)
    tw.tween_property(node, "scale", Vector2.ONE, 0.2) \
        .set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
    tw.tween_property(node, "modulate:a", 1.0, 0.2)   # sous-propriété avec ":"
```
Séquence type :
```gdscript
var tw := create_tween()
tw.tween_property(obj, "position", target, 0.5).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
tw.tween_interval(0.2)
tw.tween_property(obj, "modulate:a", 0.0, 0.3)
await tw.finished
```
State machine : `tree.get("parameters/playback").travel(&"run")` ; blend space racine : `parameters/blend_position`, enfant nommé : `parameters/Move/blend_position`.

## Pièges à éviter
- `travel()` sans effet → `AnimationTree.active` faux ou `anim_player` mal pointé.
- `await animation_finished` bloqué → le clip **boucle** (pas de signal).
- `play("run")` ne redémarre pas un clip déjà en cours → `stop()` ou `seek(0.0, true)`.
- « started with no Tweeners » → tween créé sans étape ce frame-là ; « Infinite loop detected » → `set_loops()` sur un tween de durée nulle (ajouter `tween_interval`).
- `node.create_tween()` se met en pause hors de l'arbre et meurt avec le node ; `get_tree().create_tween()` est libre. **Tuer l'ancien tween** avant d'en relancer un sur la même propriété.
- Scale/rotation tweenés sur un enfant de **Container** reviennent : en 4.7, `offset_transform_enabled = true` et tweener `offset_transform_*` (visuel seulement).
- Tweener `modulate` écrase les autres canaux → `"modulate:a"`.
- Code 3.x : plus de node `Tween`, plus de `yield`.

## 💎 À retenir
- `create_tween()` + `TRANS_BACK/EASE_OUT` 0.2 s = pop standard ; parallèle via `set_parallel(true)`.
- Sous-propriétés via `:` (`modulate:a`, `position:x`).
- Un tween par propriété à la fois : kill avant relance.

## Liens
[[Game feel - trauma, hit-stop et squash]] · [[Easing]] · [[GSAP]] · [[Godot - shaders]] · [[Unity - Animator Mecanim]] · [[Index Gamedev]]
