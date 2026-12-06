---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/genres/platformer
licence: Apache-2.0
tags: [motion, saut, arc, gravite, timing, apex, celeste, game-feel]
---
# Platformer - courbe de saut

> Extrait de la skill `platformer` utile au motion design : les **valeurs de référence d'un saut qui « se sent bien »** (temps jusqu'à l'apex, gravité de chute plus forte, hang à l'apex), avec la colonne Celeste comme repère « précis et nerveux ». À réutiliser pour animer un personnage, un logo ou une icône qui saute de façon crédible.

## Quand l'utiliser
- Animer un saut/rebond et vouloir un arc lisible, pas « flottant ».
- Comprendre pourquoi un saut symétrique paraît mou.

## Règles clés
| Réglage | Départ | Plage | Celeste |
|---|---|---|---|
| Hauteur de saut complet | 3.5 tuiles | 2–5 | ~3.5 tuiles (28 px) |
| **Temps jusqu'à l'apex** | **0.35 s** | 0.25–0.45 | ~0.37 s |
| Temps en l'air (sol plat) | **0.6–0.7 s** | 0.5–0.9 | ~0.68 s |
| Petit saut (tap) | 30 % du complet | 15–60 % | ~25 % |
| **Gravité de chute** | **1.8 × montée** | 1.3–2.5 | égale à la montée, mais vitesse terminale basse |
| Hang à l'apex | demi-gravité tant que vitesse verticale < ~40 % de l'impulsion | 0.4–0.6 × | — |
| Coyote time | 0.1 s | 0.06–0.15 | 0.1 s |
| Jump buffer | 0.1–0.15 s | 0.05–0.2 | — |
| Accélération au sol | vitesse max en 0.05–0.1 s | 0–0.2 s | 0.09 s |

La sensation « flottante » vient surtout d'un **hang trop long**, d'une **vitesse terminale trop basse** ou d'un **apex trop tardif** — pas seulement d'une gravité symétrique. Changer un réglage à la fois.

## Patterns / Code
Traduction en keyframes (complément) : à 24 fps, apex à 0.35 s ≈ **frame 8**, atterrissage vers 0.65 s ≈ **frame 16** → montée en ease-out (décélération vers l'apex), **petit plateau** (hang), descente en ease-in **plus rapide** que la montée, puis squash à l'impact (voir [[Game feel - trauma, hit-stop et squash]] : 1.3 × 0.7 → retour 0.18 s en back-out).
Physique : gravité de montée `g = 2h / t_apex²`, impulsion `v0 = 2h / t_apex` (complément, cinématique standard ; le dépôt fournit `scripts/jump_tuner.py` qui calcule et simule ces valeurs).

## Pièges à éviter
- Arc parabolique parfaitement symétrique = mou ; accélérer la chute.
- Compter les fenêtres de grâce en ticks entiers (un compte à rebours flottant perd un tick à certains rythmes : 0.1 s à 50 Hz = 4 ticks au lieu de 5).

## 💎 À retenir
- Apex ~0.35 s, en l'air ~0.65 s, chute ~1.8× plus « lourde » que la montée, mini-hang à l'apex.
- Squash à l'atterrissage pour vendre le poids.

## Liens
[[Game feel - trauma, hit-stop et squash]] · [[12 principes de l'animation]] · [[Timing et durées]] · [[Easing]] · [[Index Gamedev]]
