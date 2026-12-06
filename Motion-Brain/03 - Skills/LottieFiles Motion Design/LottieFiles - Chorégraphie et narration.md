---
type: skill
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [motion, choreography, stagger, narrative, sequencing]
---
# LottieFiles — Chorégraphie et narration

> Comment faire bouger plusieurs éléments ensemble sans chaos, et comment donner une micro-histoire (4 actes) à n'importe quelle animation, même de 200 ms.

## Quand l'utiliser
Entrée d'un dashboard, d'une grille, d'une modale avec contenu, transitions de page, toute séquence où ≥ 3 éléments bougent.

## Règles clés

### Entrée coordonnée
- **Le héros d'abord** : plus grand déplacement, easing le plus marqué ; le reste plus discret sur tous les axes.
- **Origine spatiale commune** : tout entre du même côté ; directions mélangées = chaos.
- **Contre-mouvement** : le héros va à droite → le fond glisse à gauche à 20-30 % de la vitesse ; héros monte → l'ombre s'étale et s'adoucit ; héros tourne horaire → ambiant anti-horaire (15-25 %).

### Règles du 1/3
- **Distance** : aucun mouvement ne traverse plus d'1/3 de l'écran sans changement de clé (direction, vitesse ou arc).
- **Densité** : avec ≥ 3 éléments, au plus 1/3 en mouvement simultané ; l'élément 1 se pose quand le 3 démarre.

### Stagger
| Pattern | Délai | Budget total | Usage |
|---|---|---|---|
| Micro cascade | 20-40 ms | < 200 ms | items de liste, cellules |
| Standard | 50-100 ms | < 400 ms | cartes, panneaux, nav |
| Dramatique | 100-200 ms | < 600 ms | sections héros |
| Vague | 30-60 ms | < 500 ms | data viz |

- Règle UI : **stagger total < 500 ms**. Même famille d'easing, on ne varie que le départ. Option : le dernier élément overshoote légèrement (ponctuation).
- Ordres : séquentiel (lecture), centre → extérieur (héros), aléatoire (organique), vague (sine), inverse (sorties).
- **Chevauchement** : 0 % = méthodique · 25 % = vif (standard) · 50 % = fluide · 75 % = rapide.
- Événement partagé : tous démarrent dans les 50 ms, depuis le point de déclenchement (plus proche = plus tôt).
- Profondeur par vitesse : avant-plan ×1.0 · milieu ×0.5 · fond ×0.2.

### Structure en phases
| Phase | Part | Rôle |
|---|---|---|
| Setup | 20-30 % | éléments entrent, scène posée |
| Action | 30-40 % | mouvement héros |
| Résolution | 30-40 % | stabilisation, réactions, respiration |
Laisser **100-200 ms d'immobilité** après la résolution avant un nouveau mouvement.

### Narration en 4 actes (scalable)
| Durée totale | Anticipation | Action | Réaction | Résolution |
|---|---|---|---|---|
| 100-200 ms | — | 60-70 % | — | 30-40 % |
| 200-400 ms | 10-15 % | 40-50 % | 10-15 % | 25-30 % |
| 400-800 ms | 15-20 % | 30-40 % | 15-20 % | 20-25 % |
| 800 ms+ | 20 % | 30-35 % | 15-20 % | 25-30 % |
Réaction : ombres +50-100 ms, voisins +50-150 ms, environnement +100-200 ms.
Progressions : **Build-up** (bas → montée → pic → retombée), **Cycle**, **Impact** (action soudaine → onde → lente stabilisation).

## Patterns / Code (recettes chronométrées)
**Dashboard**
```
0 ms    squelettes visibles (fondu 100 ms)
100 ms  métrique héros (250 ms, ease-out)
200 ms  widgets (200 ms chacun, stagger 60 ms)
350 ms  graphique se dessine (300 ms)
500 ms  tout est posé
650 ms  pulsation ambiante sur la métrique principale
```
**Modale** : fond s'assombrit (200 ms) → 50 ms : modale 95 → 100 % + fondu (300 ms) → 200 ms titre → 280 ms corps → 350 ms boutons → 400 ms bouton fermer.
**Ajout dans une liste** : items existants descendent (200 ms, in-out) → nouvel item glisse du haut (250 ms, out, +50 ms) → overshoot 3-5 %.
**Onglets** : indicateur glisse (250 ms, in-out) + ancien contenu fond (150 ms) → 100 ms : nouveau contenu depuis le côté de l'onglet (200 ms) → éléments stagger 40 ms.

GSAP (complément) :
```js
gsap.from('.card', { y: 20, autoAlpha: 0, duration: 0.25, ease: 'power3.out',
  stagger: { each: 0.06, from: 'start' } }); // 8 cartes → 0.42 s + 0.25 s
```

## Pièges à éviter
- Stagger qui dépasse le budget : l'utilisateur attend.
- Tout synchronisé : robotique ; décaler départs et arrêts de 50-150 ms.
- Deux héros en concurrence : un seul par moment, atténuer le reste (40-60 % d'opacité).

## Liens
[[Chorégraphie et stagger]] · [[Storytelling et structure d'une vidéo motion]] · [[Composition et hiérarchie]] · [[GSAP]] · [[LottieFiles Motion Design - index]]

## 💎 À retenir
Un héros, une origine, un easing par groupe ; ≤ 1/3 des éléments en mouvement ; stagger UI < 500 ms ; 100-200 ms de silence visuel entre deux temps.
