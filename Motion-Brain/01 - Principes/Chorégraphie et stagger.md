---
type: principe
source: multi (LottieFiles/motion-design-skill, whaleyxbt/claude-motion, iart-ai/motion-skills, mattypark/Motion-graphics-skill)
url: https://github.com/LottieFiles/motion-design-skill
licence: notes originales
tags: [principe, choreography, stagger, sequencing, overlap, counter-motion]
---
# Chorégraphie et stagger

> Faire bouger plusieurs éléments comme un ensemble : ordre, décalages, chevauchements, origine commune, contre-mouvement, couches primaire/secondaire/ambiante.

## Quand l'utiliser
Dès que plus de deux éléments s'animent : listes, grilles, titres mot par mot, dashboards, logos assemblés.

## Règles clés
- **Héros d'abord** (ou plus marqué), le reste plus discret sur tous les axes.
- **Origine commune** : tout entre du même côté ou depuis le point de déclenchement (plus proche = plus tôt).
- **Un easing par groupe**, on ne varie que les départs (et éventuellement la durée).
- **≤ 1/3 des éléments** en mouvement actif à la fois ; l'élément 1 se pose quand le 3 démarre.
- **Chevauchement** : 0 % méthodique · 25 % vif (standard) · 50 % fluide · 75 % rapide.
- **Contre-mouvement** à 20-30 % de la vitesse du héros (fond opposé, ombre qui s'étale).
- **Couches** : primaire 100 % · secondaire 30-50 % (+50-100 ms, easing différent) · ambiante 10-20 % (continue). Les ambiants à périodes non multiples (4 / 5,5 / 3,5 s ; 8 / 9 / 11 s) ne se synchronisent jamais.

### Valeurs de stagger (synthèse)
| Unité | UI | Vidéo |
|---|---|---|
| Lettres | 20-40 ms | 20-60 ms (iArt) |
| Mots | — | ~90 ms (claude-motion) |
| Items de liste | 40-60 ms (total < 400 ms) | 0,2-0,25 s (claude-motion) |
| Cartes / grilles | 50-80 ms, +20 ms par rangée | 80-120 ms (mattypark : cartes 80 ms, cercles 120 ms) |
| Points / anneaux | 20-40 ms | ~60 ms |
⚠️ La règle LottieFiles « **stagger total < 500 ms** » vaut pour l'UI (l'utilisateur attend). En vidéo, la limite est la **lecture** et le rythme, pas 500 ms.

### Ordres
`start` (lecture) · `center` (héros, onde) · `edges` (sorties, refermeture) · `random` (organique) · `end`/reverse (sorties, retour arrière). Optionnel : le dernier élément overshoote (ponctuation).

## Patterns / Code
```js
// GSAP : entrée depuis le centre, sortie vers les bords, deux fois plus rapide
tl.from(chars, { yPercent: 120, opacity: 0, duration: 0.6, ease: 'back.out(1.6)', stagger: { each: 0.04, from: 'center' } })
  .to(chars, { yPercent: -110, opacity: 0, duration: 0.3, ease: 'power3.in', stagger: { each: 0.02, from: 'edges' } }, '+=1.2');
```
```ts
// Remotion : stagger dérivé de la timeline
const k = (i: number) => sp(frame, TL.s3.chips[i], {damping: 10, stiffness: 215, mass: 0.7});
```
Recette dashboard (LottieFiles) : squelettes 0 ms → héros 100 ms → widgets 200 ms (stagger 60) → graphique 350 ms → tout posé 500 ms → pulsation 650 ms.

## Pièges à éviter
- Directions mélangées.
- Easing différent par élément d'un même groupe.
- Stagger si long que le premier élément sort avant que le dernier n'entre (sauf effet voulu).
- Tout en même temps (« everything fading in at once »).

## Liens
[[Timing et durées]] · [[Easing]] · [[Composition et hiérarchie]] · [[LottieFiles - Chorégraphie et narration]] · [[GSAP]] · [[Principes - index]]

## 💎 À retenir
Héros d'abord, origine commune, un easing par groupe, ≤ 1/3 en mouvement ; stagger UI total < 500 ms, en vidéo réglé sur la lecture (~90 ms/mot).
