---
type: principe
source: multi (whaleyxbt/claude-motion, mattypark/Motion-graphics-skill, LottieFiles/motion-design-skill, iart-ai/motion-skills) + complément
url: https://github.com/whaleyxbt/claude-motion
licence: notes originales
tags: [principe, transitions, match-cut, editing, continuity]
---
# Transitions

> Passer d'une scène, d'un état ou d'une idée à l'autre sans casser l'attention. Règle d'or partagée : **une transition est motivée** par un objet, un mouvement ou un son, jamais un wipe générique posé par défaut.

## Quand l'utiliser
Entre deux scènes d'une vidéo, entre deux états d'UI, entre deux pages.

## Règles clés

### Hiérarchie des transitions (de la plus « designée » à la plus brute)
1. **Objet persistant** (claude-motion) : un élément (barre de prompt, étincelle, slider) traverse les scènes et change de rôle. Le plus élégant.
2. **Transition motivée par un objet** : 5 points fusionnent en un qui devient l'iris de la scène suivante ; un moniteur s'aplatit en line-art et la caméra le traverse (mattypark recette C).
3. **Match cut** : raccord de forme, de couleur ou de mouvement (mattypark).
4. **Transition de mouvement** : whip pan / tilt avec motion blur, push-through, zoom-through.
5. **Transition graphique** : bandes, stores, papier déchiré, encre, iris, flash.
6. **Cut sec** sur le temps / la première syllabe (souvent le meilleur choix en reel).
7. Fondu enchaîné : à réserver au corporate (intensité 1) ou au passage du temps.

### Règles de timing
- **Chevaucher** : la scène suivante commence à se dessiner avant que la précédente soit sortie (claude-motion : 0,38 s de chevauchement) ; un trou = effet « chargement ».
- UI : 100-150 ms de chevauchement entre sortie et entrée ; même famille d'easing ; sortir près du point d'entrée suivant (LottieFiles).
- Transition de page UI : sortante 300 ms ease-in → entrante 400 ms ease-out (+100 ms) → élément partagé qui morphe 400 ms in-out.
- Transitions graphiques : 0,2-0,6 s (iArt : bandes 0,6 s stagger 0,08 ; stores 0,26 + 0,32 s ; whip 0,16 + 0,34 s avec blur 8 px ; flash 0,06 + 0,3 s).
- Hard cut d'1 frame noire = ponctuation (mattypark recette B).

### Direction et cohérence
- Avancer = gauche → droite ; revenir = droite → gauche ; une seule direction par projet.
- Les hits sonores tombent sur la **première frame** du nouveau monde ; whoosh qui démarre ~2-4 frames avant le cut (complément) → [[Rythme et sync audio]].
- Utiliser la **vitesse réelle** pour les traînées : `v(frame) − v(frame−1)` → motion blur / squash cohérents.
- Montage : J-cut (le son de la scène suivante arrive avant l'image), L-cut (le son déborde après le cut).

### Selon l'intensité (mattypark)
| Niveau | Transitions typiques |
|---|---|
| 5 hyper | whips, flashs, glitch RGB, zoom-through, cuts noirs 1 frame |
| 4 | punch zooms, cuts rapides, stickers |
| 3 | push-ins, wipes propres |
| 2 | zooms de focus, morph d'UI, easing doux |
| 1 | fondus, push-ins lents |

## Patterns / Code
Whip-blur (GSAP, iArt) :
```js
tl.to('#stage', { x: -100, filter: 'blur(8px)', duration: 0.16, ease: 'power2.in' }, t)
  .call(swapScene, null, t + 0.16)
  .to('#stage', { x: 0, filter: 'blur(0px)', duration: 0.34, ease: 'power3.out' }, t + 0.16);
```
Remotion (complément) : `@remotion/transitions` → `<TransitionSeries>` avec `fade()`, `slide()`, `wipe()`, `linearTiming({durationInFrames: 15})` ou `springTiming()` — mais préférer les transitions faites « main » via objets persistants.

## Pièges à éviter
- Wipe/preset générique à chaque cut : « assemblé, pas designé ».
- Trou noir entre deux scènes sans intention.
- Transition plus longue que le contenu qu'elle introduit.
- Collision entre l'élément sortant et l'entrant (à vérifier sur planche contact scrubée).

## Liens
[[Storytelling et structure d'une vidéo motion]] · [[Chorégraphie et stagger]] · [[Rythme et sync audio]] · [[Claude Motion - Règles de motion design]] · [[Motion Video Director - Direction, montage et intensité]] · [[Principes - index]]

## 💎 À retenir
D'abord un objet qui persiste, sinon un objet qui motive, sinon un match cut, sinon un cut sec sur le temps. Toujours chevaucher, jamais de trou.
