---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics
licence: MIT (code) · OFL (polices Geist) · ISC (icônes Lucide) · CC0 (SFX fournis)
tags: [motion, index, explainer, b-roll, sound-design, rotoscopie, html, playwright, ffmpeg]
---
# Barty-Bart Motion Graphics - Index

> Six skills Claude Code « une skill = un job » pour fabriquer de la vidéo motion **en code** : trois explainers produit, du B-roll calé sur la parole, du détourage local (SAM 2) et une passe son mesurée. Le point commun technique : **une page HTML dont chaque frame est une fonction pure du temps**, filmée par Playwright et assemblée par FFmpeg (pas de Remotion).

## Quand l'utiliser
| Besoin | Note | Durée par défaut |
|---|---|---|
| Démo produit calme, « page d'accueil de startup » | [[Explainer default (démo produit calme)]] | 60 s (45–90) |
| Teaser / sting hype calé sur le beat | [[Explainer high-energy (promo hype)]] | 15 s (12–20), 128 BPM |
| Histoire en plan-séquence, boucle | [[Explainer engaging (plan-séquence)]] | 12 s boucle (10–30) |
| Cutaways motion sur une vidéo face caméra | [[Motion B-roll]] + [[Motion B-roll - API du moteur]] | 3–10 s par clip |
| Détourer une personne / un produit / une main | [[Object separation (SAM 2)]] | — |
| Ajouter musique + bruitages mesurés | [[Sound effects (passe son mesurée)]] | — |

Workflows pas-à-pas : [[Explainer - Du brief au MP4]] · [[B-roll - Cutaways motion sur une vidéo face caméra]].
Moteur commun : [[Moteur HTML seek(t) (Playwright + FFmpeg)]].
Audio : [[SFX - Placement des bruitages sur une animation]] · [[SFX - Bibliothèque et top picks]] · [[SFX - Licences]] · [[SFX - Musiques libres suggérées]].
Source : [[Barty-Bart-motion-graphics]].

## Règles clés (communes à tout le dépôt)
- **Frame = f(t)** : `window.seek(t)` pur, pas de transition CSS, pas de `setTimeout`, aléatoire seedé. C'est ce qui permet le rendu image par image avec motion blur.
- **Motion blur réel** : 4 (ou 8) sous-frames sur un obturateur à 180°, mélangées par `tmix` FFmpeg.
- **Ressorts en forme fermée** plutôt que courbes CSS : `spring(t, ω, ζ)` ; ζ ≥ 0.95 pour la caméra « premium », 0.6–0.7 pour les impacts hype.
- **Ne jamais inventer de faits** : pas de stats, clients, notes, prix inventés ; barres relatives et lignes squelettes à la place.
- **Brief en un seul message**, puis autonomie (le modèle décide et dit ce qu'il a choisi).
- **Vérifier avec des planches de stills** avant tout rendu long, puis brouillon 30 fps sans blur, puis final 60 fps.

## Patterns / Code
Les trois explainers partagent mot pour mot le même « contrat de page », les mêmes helpers (`spring`, `track`, `kf`, `ease`, `seg`, `rng`) et le même `render.mjs` ; seuls diffèrent le style, la structure et la commande finale (`60 4 8` pour default, `60 8 8` pour high-energy/engaging). Détails dans [[Moteur HTML seek(t) (Playwright + FFmpeg)]].

## Pièges à éviter
- **Contradiction interne au dépôt sur le son** : les trois explainers *synthétisent* musique et SFX (oscillateurs, bruit filtré via `buildAudio`), alors que la skill `sound-effects` pose comme règle n°1 « Never synthesize music or sound effects in code ». Pour un rendu pro : explainer silencieux (`*_silent.mp4`) puis passe `sound-effects`.
- Deux moteurs différents : les explainers (`render.mjs`, ESM, sous-frames *après* t) et motion-broll (`engine/render.js`, CJS, sous-frames *centrées* sur t, PNG, ProRes alpha). Ne pas mélanger leurs conventions (`window.VIDEO` vs `window.DURATION`).

## Liens
[[Remotion]] (alternative React au même principe frame=f(t)) · [[FFmpeg]] · [[Easing]] · [[Timing et durées]] · [[Rythme et sync audio]] · [[Typographie animée]] · [[12 principes de l'animation]]

## 💎 À retenir
Le dépôt le plus « production vidéo » du lot : des skills qui livrent un MP4 mixé, pas juste du code. Sa vraie valeur réutilisable est le **pattern frame = f(t) + ressorts analytiques + Playwright/tmix**, transposable à n'importe quelle anim HTML, et la **passe son mesurée** (LUFS, true peak, grille de beat vérifiée). Attention à l'incohérence son synthétisé vs « jamais de synthèse ».
