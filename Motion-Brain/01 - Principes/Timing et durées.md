---
type: principe
source: multi (LottieFiles/motion-design-skill, whaleyxbt/claude-motion, mattypark/Motion-graphics-skill, amirmushichge/pixel-plays) + complément
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT / notes originales
tags: [principe, timing, durations, frames, fps, reading-time, stagger]
---
# Timing et durées

> Combien de temps doit durer un mouvement, combien de temps tenir un texte, et comment convertir des millisecondes en frames à 24/30/60 fps. **Deux régimes** : l'UI (interaction, 100-600 ms) et la vidéo motion design (lecture, 0,5-2 s par mouvement + temps de tenue).

## Quand l'utiliser
À chaque choix de durée ; au storyboard pour budgéter les secondes d'une vidéo.

## Règles clés

### 1. Durées UI (LottieFiles)
| Élément | Durée |
|---|---|
| Tooltip / micro-feedback | 80-120 ms |
| Bouton / toggle | 120-180 ms |
| Icône | 150-250 ms |
| Carte entrée/sortie | 200-350 ms |
| Modale | 300-400 ms |
| Transition de page | 400-600 ms |
| Révélation dramatique | 600-1200 ms |
| Ambiant (cycle) | 2-20 s |
Latences : hover < 100 ms, press < 150 ms, drag < 50 ms. Distance : ×0.8 (50 px) … ×1.6 (400 px) … ×1.8-2 (plein écran). Plateforme : mobile ×0.8, TV ×1.3.

### 2. Durées vidéo motion design (claude-motion, mattypark)
| Action | Durée |
|---|---|
| Révélation d'un mot (mask slide-up) | ~0,8 s |
| Blur-in d'un mot (caption) | 180-250 ms |
| Entrée d'un bloc / titre | 0,7-1,25 s |
| Sortie | 0,35-0,55 s (≈ moitié de l'entrée) |
| Frappe au clavier | 0,035 s/caractère |
| Plan en reel | 0,5-2 s |
| Idée en explainer | 2-5 s |
| Hook | ≤ 3 s |
| CTA à l'écran | ≥ 2 s |
| Transition graphique (bandes, whip, stores) | 0,2-0,6 s |
| Tenue logo final (complément) | 1,5-3 s |

### 3. Temps de lecture (les deux sources convergent)
- mattypark : **0,3 s/mot + 0,5 s**.
- claude-motion : **≥ 1 s** pour une phrase courte, **+0,25 s/mot au-delà de 3**, **≥ 2 s** pour le hook final.
- Exemple : 6 mots → 2,3 s (mattypark) / 1,75 s (claude-motion). En cas de doute, prendre la plus longue : « tenir plus longtemps et animer moins ».
- Le texte **ne bouge pas** pendant sa tenue (sauf respiration ≤ 2 %).

### 4. Entrées vs sorties — contradiction des sources
| Source | Sortie / entrée |
|---|---|
| LottieFiles (UI) | 65-75 % |
| claude-motion (vidéo) | ~50 % |
| mattypark | « plus rapide », sans ratio |
Synthèse : **UI ≈ 70 %**, **vidéo ≈ 50 %** (en vidéo, l'œil est déjà parti vers l'élément suivant).

### 5. Stagger — contradiction des sources
| Source | Valeur | Contrainte |
|---|---|---|
| LottieFiles (UI) | 20-100 ms, dramatique 100-200 ms | **total < 500 ms** |
| mattypark | 40-80 ms | — |
| claude-motion (vidéo) | mots 0,09 s, items 0,2-0,25 s, points 0,06 s | lisibilité d'abord |
| iArt showcase | lettres 0,02-0,06 s | sizzle muet |
Synthèse : lettres 20-50 ms · mots 60-100 ms · items UI 40-80 ms · items vidéo 150-250 ms. → [[Chorégraphie et stagger]]

### 6. Conversion ms → frames (f = ms × fps / 1000)
| ms | 24 fps | 25 fps | 30 fps | 60 fps |
|---|---|---|---|---|
| 40 | 1 | 1 | 1,2 | 2,4 |
| 50 | 1,2 | 1,25 | 1,5 | 3 |
| 80 | 1,9 | 2 | 2,4 | 4,8 |
| 100 | 2,4 | 2,5 | 3 | 6 |
| 150 | 3,6 | 3,75 | 4,5 | 9 |
| 200 | 4,8 | 5 | 6 | 12 |
| 250 | 6 | 6,25 | 7,5 | 15 |
| 300 | 7,2 | 7,5 | 9 | 18 |
| 400 | 9,6 | 10 | 12 | 24 |
| 500 | 12 | 12,5 | 15 | 30 |
| 600 | 14,4 | 15 | 18 | 36 |
| 800 | 19,2 | 20 | 24 | 48 |
| 1000 | 24 | 25 | 30 | 60 |
| 1500 | 36 | 37,5 | 45 | 90 |
| 2000 | 48 | 50 | 60 | 120 |
Arrondir au frame le plus proche ; à 24/30 fps, préférer des multiples de 2 frames (« on twos ») pour les durées courtes.
Durée d'une frame : 41,7 ms (24) · 40 ms (25) · 33,3 ms (30) · 16,7 ms (60).

**Raccourcis en frames (complément, usage AE/Remotion)**
| Usage | 24 fps | 30 fps | 60 fps |
|---|---|---|---|
| Micro (pop, clic) | 3-5 f | 4-6 f | 8-12 f |
| Rapide (UI, sortie) | 6-8 f | 8-10 f | 15-20 f |
| Standard (entrée) | 10-14 f | 12-18 f | 24-36 f |
| Lent / élégant | 18-24 f | 24-30 f | 48-60 f |
| Hold lecture courte | ≥ 24 f | ≥ 30 f | ≥ 60 f |

### 7. Cadence d'animation
- 60 fps : UI web, sims, motion très fluide (claude-motion rend à 60).
- 30 fps : réseaux sociaux standard, rendus Canvas (mattypark rend à 30).
- 24/25 fps : look cinéma/TV.
- **On twos / 8-12 fps** : look dessiné main — claude-motion re-seed le grain « on twos » et le line boil à 12 fps ; pixel-plays anime le vent à **8 fps** « pour sembler animé à la main, pas simulé ».

### 8. Respirations
- 100-200 ms d'immobilité après une résolution avant le mouvement suivant (LottieFiles).
- Un trou entre deux scènes se lit comme un « chargement » : chevaucher (claude-motion).

## Patterns / Code
```ts
// Remotion : secondes → frames depuis la timeline
const f = (s: number) => Math.round(s * fps);
const hold = (words: number) => Math.max(1, 1 + 0.25 * Math.max(0, words - 3)); // claude-motion
```

## Pièges à éviter
- Utiliser des durées UI dans une vidéo : texte qui flashe.
- Allonger toutes les animations au lieu d'allonger les **tenues**.
- Stagger qui fait durer une liste plus longtemps que sa lecture.

## Liens
[[Easing]] · [[Chorégraphie et stagger]] · [[Rythme et sync audio]] · [[Typographie animée]] · [[After Effects]] · [[Remotion]] · [[Principes - index]]

## 💎 À retenir
UI : 150-400 ms, sorties à 70 %. Vidéo : entrées 0,7-1 s, sorties à 50 %, et surtout des **tenues** (≥ 1 s + 0,25 s/mot). 100 ms = 3 frames à 30 fps, 6 à 60.
