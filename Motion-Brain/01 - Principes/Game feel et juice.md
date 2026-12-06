---
type: principe
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/game-feel
licence: Apache-2.0
tags: [motion, principe, game-feel, juice, impact, feedback, easing, squash-stretch, accessibilite]
---
# Game feel et juice

> Le « juice » est la couche de **feedback** qui vend une action : plusieurs petites réponses brèves et exagérées (mouvement, son, particules, flash, secousse, pause) déclenchées **ensemble** sur un seul événement. Né dans le jeu vidéo, le principe s'applique tel quel au motion design dès qu'il y a un **impact** : un logo qui tombe, un chiffre qui s'affiche, un CTA, une transition sur un beat.

## Quand l'utiliser
- Un mouvement est correct mais « plat », sans poids ni satisfaction.
- Il faut hiérarchiser plusieurs événements d'une même animation (petit / moyen / grand moment).
- Dans une UI animée, pour qu'un clic, un ajout, une réussite se « sentent ».

## Règles clés
### 1. Proportionnalité par paliers
Classer chaque événement dans un palier et lui associer un **bundle** fixe (repris de la skill `game-feel`) :
| Palier | Secousse (trauma) | Freeze | Particules | Extras |
|---|---|---|---|---|
| petit | 0.10–0.20 | aucun | 0–4 | tick sonore |
| moyen | 0.30–0.50 | 40–60 ms | 6–12 | flash |
| grand | 0.70–1.00 | 100–150 ms | 20–40 | flash, zoom, chiffre |
Un seul point d'entrée par palier garde l'ensemble **cohérent** : le climax doit rester le plus fort.

### 2. Empiler des canaux, pas amplifier un seul
Commencer avec **2–3 canaux** (son, particules, secousse), ajouter jusqu'à ce que l'événement « lise ». Les canaux possibles : squash & stretch, overshoot, flash 1–3 frames, freeze frame, secousse, particules au point de contact, chiffre/texte qui pop, punch de zoom / vignette / aberration chromatique, son.

### 3. Une courbe par intention
- **Overshoot (back-out)** pour les apparitions / pops.
- **Ease-out** pour se poser (le défaut).
- **Ease-in** uniquement pour l'anticipation.
- **Ease-in-out (sine)** pour les déplacements A→B de caméra ou de panneaux.
- Bounce / elastic : avec parcimonie (registre cartoon).
→ voir [[Easing]].

### 4. Squash, stretch, anticipation, follow-through
Squash ≈ **1.3 × 0.7** (aire ~constante) à l'impact, retour en **~0.18 s** en back-out. Petite anticipation avant un gros geste, follow-through après : c'est ce qui donne le **poids** (cf. [[12 principes de l'animation]]).

### 5. Secousse = trauma², décroissante, lisse
Amplitude = trauma² (les petits coups ne bougent presque rien, les gros frappent), décroissance linéaire (~1.0–1.5/s), bruit lisse ou sinus sommés — **jamais un aléatoire par frame**. Offsets de départ 8–16 px, roulis 0.05–0.12 rad.

### 6. Tout revient au repos
Chaque effet se termine **exactement** à sa valeur de repos (échelle 1, offset 0). Une dérive résiduelle cesse d'être lue comme du feedback.

### 7. Le juice ne touche pas la « simulation »
En jeu : on secoue la caméra, pas le personnage. En motion design (complément) : on secoue un **calque parent / la caméra**, pas l'élément dont la position sert de référence à d'autres (alignements, masques, tracking de texte).

### 8. Doser et rendre accessible
- Sur-juicer les actions routinières fatigue et noie les vrais moments.
- **Flashs lumineux ≤ 3 par seconde** (WCAG 2.3.1) ; proposer une version « reduce flashing » (teinte statique) et « reduce motion » (sans roulis ni zoom punch). Côté web : respecter `prefers-reduced-motion` (complément).

## Patterns / Code
Recette « impact moyen » en motion design (complément, transposée des valeurs de la skill) à 60 fps :
```text
t=0      : squash 1.3×0.7 + flash blanc (2 frames) + burst 8 particules + son
t=0–3f   : freeze (≈50 ms) — tout figé sauf le flash
t=3f     : secousse trauma 0.4 (amplitude 0.16 × max), décroissance ~0.4 s
t=3–14f  : retour d'échelle 0.18 s en back.out(1.7)
```
Code de référence (shake, hit-stop, ease-out-back) : [[Game feel - trauma, hit-stop et squash]].

## Pièges à éviter
- Aléatoire par frame (buzz) ; secousse qui ne décroît pas.
- Freeze trop long (> ~150 ms) = sensation de lag ; en jeu, l'audio n'est pas ralenti par le time scale.
- Tweens d'interface ralentis pendant un freeze (utiliser le temps réel).
- Effets qui se chevauchent sans priorité (deux freezes, deux tweens sur la même propriété).

## 💎 À retenir
- **Paliers + bundles** : petit / moyen / grand, proportionnés.
- **Plusieurs canaux brefs** > un seul effet énorme.
- Overshoot pour apparaître, ease-out pour se poser, ease-in pour anticiper.
- Trauma² décroissant pour toute secousse ; retour exact au repos ; ≤ 3 flashs/s.

## Liens
[[Game feel - trauma, hit-stop et squash]] · [[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[Rythme et sync audio]] · [[Caméra - follow, damping et cadrage]] · [[Platformer - courbe de saut]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[Index Gamedev]]
