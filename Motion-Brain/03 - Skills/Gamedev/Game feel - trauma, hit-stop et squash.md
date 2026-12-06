---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/game-feel
licence: Apache-2.0
tags: [motion, game-feel, juice, screen-shake, hit-stop, squash-stretch, easing, godot, unity, accessibilite]
---
# Game feel - trauma, hit-stop et squash

> La skill `game-feel` : ajouter du « juice » à une action qui fonctionne déjà — screen shake par **trauma décroissant**, **hit-stop** (freeze frame), tweens easés, **squash & stretch**, flash, knockback, chiffres qui popent. Écrite pour Godot 4.7 / Unity 6.3, mais les valeurs et la logique s'appliquent telles quelles à un **impact en motion design** (logo qui tombe, bouton cliqué, transition « punchy »).

## Quand l'utiliser
- Un impact, un saut, un atterrissage, un pickup, un clic « marche mais ne se sent pas ».
- Doser shake / freeze / flash / overshoot de façon **proportionnelle** à l'importance de l'événement.
- Ajouter les options d'accessibilité (réduire shake / flash / mouvement caméra).

Principe : plusieurs **petites réponses brèves et exagérées déclenchées ensemble** sur un seul événement. Le juice ne modifie **jamais** la simulation (le shake bouge la caméra, le hit-stop ralentit le temps).

## Règles clés
### Paliers (tiers) — un seul appel `feedback(tier, pos)`
| Palier | Trauma | Hit-stop | Particules | Extra | Exemples |
|---|:-:|:-:|:-:|---|---|
| small | 0.10–0.20 | aucun | 0–4 | tick SFX | pas, pièce, hover UI |
| medium | 0.30–0.50 | **0.04–0.06 s** | 6–12 | flash | coup normal, atterrissage, pickup |
| large | 0.70–1.00 | **0.10–0.15 s** | 20–40 | flash, zoom, nombre | critique, boss, mort, explosion |

### Shake par trauma (Squirrel Eiserloh, GDC 2016)
- `trauma ∈ [0,1]`, les événements **ajoutent** (clamp), décroissance **linéaire** ; amplitude = **trauma²** (ou trauma³).
- Offset = `max_offset · shake · bruit(t)` — bruit lisse ou **sinus sommés à fréquences non liées**, jamais `rand()` par frame (grésillement).
- Points de départ : `max_offset` **8–16 px (x), 6–10 px (y)**, `max_roll` **0.05–0.12 rad**, `decay` **1.0–1.5 trauma/s**, trauma par coup 0.15 (léger) → 0.8 (lourd).
- Le shake doit décroître en **temps réel** (sinon il se fige décentré pendant le hit-stop).

### Hit-stop
- Durée **0.04 s (léger) → 0.15 s (lourd)** ; `time_scale` ≈ **0.05** pendant le freeze ; garder les freezes **< ~0.15 s** et bufferiser l'input.
- Restaurer après un délai **en temps réel** ; seul l'appel le plus récent restaure (coups à 30 ms d'écart).

### Squash & stretch / easing
- Squash initial **(1.3, 0.7)** (aire ~constante), retour à 1 en **0.18 s** en `BACK` / `EASE_OUT` (dépasse ~10 % puis se pose).
| But | Courbe | Godot `Tween` |
|---|---|---|
| Pop d'élément / UI | overshoot | `TRANS_BACK` + `EASE_OUT` |
| Atterrissage vivant | bounce / elastic | `TRANS_ELASTIC`/`TRANS_BOUNCE` + `EASE_OUT` (avec parcimonie, « cartoon ») |
| Se poser / décélérer | ease-out | `TRANS_CUBIC`/`TRANS_QUAD` + `EASE_OUT` (défaut) |
| Anticipation | ease-in | `TRANS_CUBIC` + `EASE_IN` |
| A→B doux (caméra, menu) | ease-in-out | `TRANS_SINE` + `EASE_IN_OUT` |

Règle d'or : **overshoot pour les pops, ease-out pour se poser, ease-in seulement pour l'anticipation**.

### Autres canaux
- **Flash** blanc 1–3 frames puis retour. **Chiffre de dégâts** qui monte, fade, ease-out, dérive horizontale aléatoire. **Particules** en burst au point de contact (poolées). **Anticipation & follow-through**. **Chromatic / vignette / zoom punch** brefs pour les gros moments.
- Commencer avec **2–3 canaux** par événement (son, particules, shake) et ajouter jusqu'à ce que ça « lise ».

## Patterns / Code
Shake (Godot 4.7, Camera2D) :
```gdscript
@export var decay := 1.2
@export var max_offset := Vector2(12, 8)
@export var max_roll := 0.1
var trauma := 0.0
var _t := 0.0
func add_trauma(a: float) -> void: trauma = clampf(trauma + a, 0.0, 1.0)
func _process(dt: float) -> void:
    if trauma <= 0.0: return
    var real_dt := dt / maxf(Engine.time_scale, 0.0001)   # temps réel
    trauma = maxf(trauma - decay * real_dt, 0.0)
    var s := trauma * trauma
    _t += real_dt * 30.0
    offset = Vector2(max_offset.x * s * sin(_t * 1.7), max_offset.y * s * sin(_t * 2.3))
    rotation = max_roll * s * sin(_t * 1.1)               # Camera2D.ignore_rotation = false !
```
Ease-out-back sans librairie (C#, transposable en JS) :
```csharp
static float EaseOutBack(float k) {          // 0 -> 1, pic ~10 % au-dessus de 1
    const float c1 = 1.70158f, c3 = c1 + 1f;
    float m = k - 1f;
    return 1f + c3 * m * m * m + c1 * m * m;
}
// LerpUnclamped(squash, Vector3.one, EaseOutBack(t / 0.18f)) — "Unclamped" sinon l'overshoot est coupé
```
Transposition web/motion (complément) : en GSAP `ease: "back.out(1.7)"` = même constante 1.70158 ; un shake trauma se code dans un `onUpdate` qui lit un `trauma` décroissant.

## Pièges à éviter
- **Shaker le corps** au lieu de la caméra / d'un pivot visuel → désynchronise collisions et visée.
- **Random par frame** = buzz ; utiliser bruit ou sinus sommés.
- **Hit-stop qui ne finit jamais** : `WaitForSeconds` (Unity) ou timer Godot sans `ignore_time_scale` n'avancent pas à time_scale 0.
- **Tweens d'UI qui rampent** pendant le hit-stop → `Tween.set_ignore_time_scale(true)` / `Time.unscaledDeltaTime`.
- Le **time scale ne ralentit pas l'audio** (Godot, Unity) → freeze long = son d'impact sur image figée.
- **Juice qui ne revient pas au repos** : toujours snapper à la valeur de repos en fin d'effet ; tuer l'ancien tween sur la même propriété.
- **Sur-juicer** les actions routinières → nausée et vrais impacts noyés.
- **Flashs** : ≤ **3 par seconde** pour un grand flash lumineux (WCAG 2.3.1) + option « reduce flashing » (teinte statique).

## 💎 À retenir
- **Trauma² + décroissance linéaire + bruit lisse** = le meilleur modèle de shake, en jeu comme en motion.
- Hit-stop 40–60 ms (moyen) / 100–150 ms (fort) ; squash 1.3×0.7 → retour 0.18 s en back-out.
- Proportionnalité par paliers : petit / moyen / grand, un seul point d'entrée.
- Accessibilité livrée par défaut : shake 0–100 % (défaut ~60–80 %), reduce flashing, reduce camera motion.

## Liens
[[Game feel et juice]] · [[Easing]] · [[12 principes de l'animation]] · [[Timing et durées]] · [[Caméra - follow, damping et cadrage]] · [[Godot - animation et tweens]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[Platformer - courbe de saut]] · [[Index Gamedev]]
