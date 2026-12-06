---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/unity/unity-animation
licence: Apache-2.0
tags: [motion, unity, animator, mecanim, blend-tree, ik, root-motion, character-animation]
---
# Unity - Animator Mecanim

> La skill `unity-animation` (Unity 6.3 LTS) : Animator Controllers, états et transitions, blend trees, layers avec Avatar Mask, root motion et IK humanoïde. Pertinence motion design : **moyenne** — utile pour des personnages animés temps réel ou pour comprendre blend trees / layers additifs ; Unity **n'a pas de librairie de tween intégrée** (voir [[Game feel - trauma, hit-stop et squash]] pour un ease-out-back maison).

## Quand l'utiliser
- Relier des clips en state machine, mélanger idle/walk/run, superposer une action haut-du-corps, IK pieds/mains/regard.
- Le projet contient des `.controller` / `.anim` ou un modèle riggé avec Avatar.
- Pas pour : tweens simples (coroutine), cutscenes Timeline (non couvert).

## Règles clés
- Paramètres dans le YAML du `.controller` (`m_AnimatorParameters`, `m_Type` : **1 Float, 3 Int, 4 Bool, 9 Trigger**) ; humanoïde = `animationType: 3` dans le `.meta`.
- Paramètres via **`Animator.StringToHash`** mis en cache ; `SetFloat(id, v, dampTime 0.1f, Time.deltaTime)` pour éviter les sauts.
- **Blend tree 1D** (ex. 0 idle, 2 walk, 6 run sur `Speed`) ; **2D Simple Directional** / **Freeform Directional / Cartesian**. Seuils = vitesse racine réelle des clips (sinon pieds qui glissent).
- **Layers** : poids 0–1, mode **Override** ou **Additive** + **Avatar Mask** (ex. colonne + bras).
- Transition réactive : `hasExitTime = false`, `duration ≈ 0.1 s` ; retour en fin de clip : `hasExitTime = true`, `exitTime = 0.9`.
- `CrossFade` = durée **normalisée** à la longueur de l'état ; `CrossFadeInFixedTime` = **secondes**.
- IK : uniquement dans `OnAnimatorIK`, **IK Pass** activé sur le layer, Avatar humanoïde ; poids 0..1.

## Patterns / Code
```csharp
static readonly int Speed = Animator.StringToHash("Speed");
static readonly int Jump  = Animator.StringToHash("Jump");
void Tick(float v) => _anim.SetFloat(Speed, v, 0.1f, Time.deltaTime); // amorti
void DoJump()      => _anim.SetTrigger(Jump);

void OnAnimatorIK(int layer) {
    _anim.SetLookAtWeight(1f);
    _anim.SetLookAtPosition(lookTarget.position);
}
```
Pendant une transition, l'état « courant » est celui qu'on quitte : lire `GetNextAnimatorStateInfo(0)` si `IsInTransition(0)`.

## Pièges à éviter
- **Trigger qui colle** : reste armé jusqu'à consommation → `ResetTrigger` ou utiliser un Bool.
- **Nom de paramètre mal orthographié** : aucune erreur, rien ne se passe → comparer au YAML.
- **Transition molle** : *Has Exit Time* actif.
- **Glissement** : Apply Root Motion + déplacement scripté en même temps.
- Layer additif décalé : la pose de référence est la **première frame du clip** sauf *Additive Reference Pose* → choisir une frame neutre.
- Poids de layer/IK **jamais remis à 0 automatiquement** → les interpoler vers 0.
- Réactivation d'un GameObject = Animator réinitialisé (`keepAnimatorStateOnDisable = true` si besoin).

## 💎 À retenir
- Hash des paramètres + damping 0.1 s ; blend tree plutôt que 10 états.
- `CrossFadeInFixedTime` (secondes) > `CrossFade` (normalisé).
- Layers additifs : pose de référence neutre obligatoire.

## Liens
[[Godot - animation et tweens]] · [[Scenario Blender - Animate, Rigging et retarget]] · [[Three.js - glTF et animation]] · [[12 principes de l'animation]] · [[Index Gamedev]]
