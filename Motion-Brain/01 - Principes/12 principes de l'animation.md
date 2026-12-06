---
type: principe
source: multi (LottieFiles/motion-design-skill, mattypark/Motion-graphics-skill, whaleyxbt/claude-motion) + complément
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT (LottieFiles) / notes originales
tags: [principe, disney, animation, squash-stretch, anticipation, follow-through]
---
# 12 principes de l'animation

> Les 12 principes de Disney (Thomas & Johnston, *The Illusion of Life*, 1981) traduits en **valeurs chiffrées** pour le motion design et l'UI. Ils expliquent pourquoi une animation paraît vivante ou robotique.

## Quand l'utiliser
À chaque animation : comme grille de conception (avant) et de diagnostic (après : « pourquoi ça fait cheap ? »).

## Règles clés
| # | Principe | Ce que ça veut dire | Valeurs concrètes |
|---|---|---|---|
| 1 | **Squash & stretch** | déformation qui exprime masse et souplesse, à volume constant | squash ≈ scale [1.2, 0.8], stretch ≈ [0.85, 1.15] ; impact 2-4 frames (30-65 ms à 60 fps), récupération 4-8 frames (65-130 ms) ; bouton : [1.04, 0.96]. **Jamais** en Premium/luxe |
| 2 | **Anticipation** | petit mouvement inverse avant l'action | 100-200 ms, 10-20 % de l'amplitude principale ; bouton −3 % avant d'agrandir, carte recule de 5-10 px ; sauter pour les micro-feedbacks < 150 ms |
| 3 | **Staging (mise en scène)** | une seule idée lisible à la fois | atténuer le non-héros à 40-60 % d'opacité (+ flou 2-4 px) ; le héros entre 100-200 ms après le décor ; **un point focal par frame** |
| 4 | **Straight ahead vs pose to pose** | image après image (organique) vs poses clés + intervalles (contrôle) | straight ahead → particules, génératif, simulations ; pose to pose → UI, motion graphics, tout ce qui se re-time |
| 5 | **Follow-through & overlapping** | les parties ne s'arrêtent pas en même temps | enfants 50-150 ms derrière le parent ; fins décalées de 100-200 ms ; spring à faible raideur pour les parties traînantes |
| 6 | **Slow in / slow out** | accélérer et décélérer | entrée ease-out, sortie ease-in, à l'écran ease-in-out, boucle sine ; **linear seulement** pour rotation continue, barres de progression, timers, grain → voir [[Easing]] |
| 7 | **Arcs** | les trajectoires naturelles sont courbes | décalage perpendiculaire de 10-20 px au milieu du trajet ; 5 px en corporate, 20 px+ en playful ; trajectoire droite = mécanique (assumé ou pas) |
| 8 | **Secondary action** | une action qui enrichit sans voler la vedette | amplitude 30-50 % du primaire, +50-100 ms, **easing différent** ; ex. carte entre → ombre grandit |
| 9 | **Timing** | le nombre d'images = le poids et l'humeur | lourd 400-800 ms, léger 100-250 ms, triste 600 ms+, joyeux 200-400 ms, urgent 100-200 ms ; entrées 30-50 % plus longues que les sorties → [[Timing et durées]] |
| 10 | **Exaggeration** | pousser au-delà du réel pour la lisibilité | overshoot : Premium 0 %, Corporate 0-5 %, Playful 15-25 %, Energetic 20-30 % ; rotation ±5-15° |
| 11 | **Solid drawing** | volume, perspective et lumière cohérents | proportions constantes entre clés ; ombres cohérentes avec une source de lumière ; en 2.5D, combiner scale + rotation + ombre |
| 12 | **Appeal** | le charme, la lisibilité | courbes douces, timing satisfaisant, personnalité cohérente ; tueurs d'appeal : saccades, timing incohérent, arrêts brusques, animation uniforme |

### Recettes qui combinent les principes
- **Appui bouton** : anticipation + squash + follow-through + secondaire (ombre) + timing (~150 ms + 200 ms de settle).
- **Entrée de carte** : anticipation + arc + slow out + follow-through (ombre +50 ms) + staging (les autres à 80 %).
- **Célébration de succès** : exagération + secondaire (particules) + squash + appeal.
- **Shake d'erreur** : timing + slow in/out + staging, **sans** exagération (une erreur est ferme).
- **Révélation de logo en vidéo** (complément) : anticipation (léger recul/scale 0,95) → action (ease-out expo) → overshoot 3-8 % → settle (spring) → secondaire (glow, particules) → tenue ≥ 1,5 s.

## Patterns / Code (complément, GSAP)
```js
const tl = gsap.timeline();
tl.to('.ball', { scaleX: 1.15, scaleY: 0.85, duration: 0.08, ease: 'power2.in' })    // anticipation/squash
  .to('.ball', { y: -160, scaleX: 0.9, scaleY: 1.1, duration: 0.35, ease: 'power3.out' }) // stretch + slow out
  .to('.ball', { y: 0, scaleX: 1, scaleY: 1, duration: 0.3, ease: 'power2.in' })     // slow in (gravité)
  .to('.ball', { scaleX: 1.2, scaleY: 0.8, duration: 0.06, yoyo: true, repeat: 1 })   // impact
  .to('.shadow', { scale: 0.6, opacity: 0.4, duration: 0.35, ease: 'power3.out' }, 0.08); // secondaire
```

## Pièges à éviter
- Appliquer squash & stretch à une UI de banque : ça casse la confiance.
- Overshoot > 25 % : perçu comme un bug.
- Tout arrêter sur la même frame : robotique (manque de follow-through).
- Animer « straight ahead » ce qui devra être re-timé : impossible à ajuster.

## Liens
[[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[LottieFiles - Personnalités et cadre de décision]] · [[After Effects]] · [[Principes - index]]

## 💎 À retenir
Les 4 principes qui font 80 % du résultat en motion design : **slow in/out, follow-through, anticipation, staging**. Le squash & l'exagération se dosent selon la personnalité de la marque.
