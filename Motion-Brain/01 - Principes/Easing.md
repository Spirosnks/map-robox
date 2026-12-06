---
type: principe
source: multi (LottieFiles/motion-design-skill, whaleyxbt/claude-motion, mattypark/Motion-graphics-skill, iart-ai/motion-skills) + complément
url: https://github.com/whaleyxbt/claude-motion
licence: MIT / notes originales
tags: [principe, easing, cubic-bezier, spring, gsap, remotion, css]
---
# Easing

> L'easing décrit **comment** une valeur va de A à B dans le temps. C'est le premier levier de qualité : le même mouvement en linear paraît mécanique, en ease-out il paraît physique et intentionnel.

## Quand l'utiliser
Toujours. Choisir l'easing selon la **direction** (entrée/sortie), la **matière** et la **personnalité** du projet.

## Règles clés

### Règle directionnelle (consensus de toutes les sources)
| Situation | Famille | Pourquoi |
|---|---|---|
| Entrée / arrivée | **ease-out** (décélère) | arrive vite, se pose doucement |
| Sortie / départ | **ease-in** (accélère) | part et ne traîne pas |
| Déplacement à l'écran, A → B visibles | **ease-in-out** | trajet complet lisible |
| Boucle ambiante | **sine in-out** | raccord invisible |
| Rotation continue, progression, grain, dérive | **linear** | vitesse constante attendue |
Ne **jamais** utiliser linear sur un mouvement qui démarre ou s'arrête.

### Courbes de référence (cubic-bezier)
⚠️ Deux tables « Penner » circulent avec des valeurs différentes pour le même nom : celle de **Ceaser / easings.net v1** (anciennes, encore dans beaucoup de code) et celle d'**easings.net v2** (actuelle). Les deux sont valides, juste différentes.

| Nom | Ceaser (ancien) | easings.net (actuel) | Ressenti |
|---|---|---|---|
| easeOutSine | (0.39, 0.575, 0.565, 1) | (0.61, 1, 0.88, 1) | très doux |
| easeOutCubic | (0.215, 0.61, 0.355, 1) | (0.33, 1, 0.68, 1) | standard |
| easeOutQuart | (0.165, 0.84, 0.44, 1) | (0.25, 1, 0.5, 1) | net |
| easeOutQuint | (0.23, 1, 0.32, 1) | (0.22, 1, 0.36, 1) | très net, « premium web » |
| easeOutExpo | (0.19, 1, 0.22, 1) | (0.16, 1, 0.3, 1) | claquant puis très long settle |
| easeInCubic | (0.55, 0.055, 0.675, 0.19) | (0.32, 0, 0.67, 0) | sortie |
| easeInOutCubic | (0.645, 0.045, 0.355, 1) | (0.65, 0, 0.35, 1) | A → B |
| easeInOutQuart | (0.77, 0, 0.175, 1) | (0.76, 0, 0.24, 1) | A → B marqué |
| easeOutBack | (0.175, 0.885, 0.32, 1.275) | (0.34, 1.56, 0.64, 1) | overshoot ~10 % |
| easeInOutBack | (0.68, -0.55, 0.265, 1.55) | (0.68, -0.6, 0.32, 1.6) | anticipation + overshoot |
(Valeurs : complément, tables publiques Ceaser/easings.net.)

### Courbes « système » et des sources
| Courbe | Valeur | Source | Usage |
|---|---|---|---|
| Material 3 standard | (0.2, 0, 0, 1) | LottieFiles | défaut UI, Corporate |
| M3 emphasized decelerate | (0.05, 0.7, 0.1, 1) | LottieFiles | entrées UI |
| M3 standard accelerate | (0.3, 0, 1, 1) | LottieFiles | sorties UI |
| Material 2 standard | (0.4, 0, 0.2, 1) | LottieFiles (« Premium ») | élégant, ambiant |
| CSS `ease` | (0.25, 0.1, 0.25, 1) | LottieFiles l'appelle « Apple HIG » ⚠️ | défaut navigateur |
| Entrée vidéo | (0.16, 1, 0.3, 1) | claude-motion | titres, révélations |
| Sortie vidéo | (0.6, 0, 0.9, 0.35) | claude-motion | sortie qui ne traîne pas |
| In-out vidéo | (0.65, 0, 0.35, 1) | claude-motion | flips, morphs |
| Overshoot qui « atterrit » | (0.55, 0, 0.2, 1.12) | claude-motion | jauge qui arrive à son niveau |
| Tiroir iOS (complément) | (0.32, 0.72, 0, 1) | — | sheets, drawers |

### Équivalences entre outils (complément)
| Intention | CSS | GSAP | Remotion | After Effects |
|---|---|---|---|---|
| sortie douce | cubic-bezier(.33,1,.68,1) | `power2.out` | `Easing.out(Easing.cubic)` | Easy Ease Out + influence 70-90 % |
| sortie forte | (.16,1,.3,1) | `expo.out` | `Easing.bezier(.16,1,.3,1)` | influence ~95 % + speed graph |
| overshoot | (.34,1.56,.64,1) | `back.out(1.7)` | `Easing.back(1.7)` ou spring | expression overshoot |
| élastique | — | `elastic.out(1, 0.3)` | spring damping bas | expression inertial bounce |
GSAP : `power1` = quad, `power2` = cubic, `power3` = quart, `power4` = quint ; défaut `power1.out`.

### Springs
Paramètres : `stiffness` (raideur), `damping` (frottement), `mass`. Le comportement dépend du **damping ratio** `ζ = damping / (2·√(stiffness·mass))` : ζ < 1 oscille, ζ = 1 critique (le plus rapide sans dépasser), ζ > 1 lent sans dépassement. (LottieFiles confond `damping` et ζ — attention.)

| Ressenti | Valeurs | ζ ≈ | Source |
|---|---|---|---|
| Settle UI par défaut | d 14 / k 140 / m 0.8 | 0,66 | claude-motion |
| Lourd, calme | d 15-20 / k 140-240 / m 0.6-1 | 0,6-0,8 | claude-motion |
| Cran / knob | d 12 / k 190 / m 0.75 | 0,50 | claude-motion |
| Pop | d 9-11 / k 200-230 / m 0.7 | 0,40 | claude-motion |
| Accent élastique (1 par vidéo) | d 8 / k 200 / m 1 | 0,28 | claude-motion |
| Standard UI | d 18-24 / k 250-350 | 0,5-0,7 | LottieFiles |
| « Apple spring » | d 20 / k 300 | 0,58 | LottieFiles |
| Remotion par défaut (complément) | d 10 / k 100 / m 1 | 0,5 | doc Remotion |
| Framer Motion par défaut (complément) | d 10 / k 100 / m 1 | 0,5 | doc Motion |
| SwiftUI (complément) | `.smooth` bounce 0 · `.snappy` bounce 0.15 · `.bouncy` bounce 0.3 (durée 0,5 s) | — | Apple |
Quand utiliser : **springs pour ce qui est physique** (UI, objets, interactions interruptibles) ; **béziers pour la typo et la caméra** (durée exacte, re-timable) — règle de claude-motion.

### Easing par matériau et personnalité
Rigide ×1.2 sans overshoot · élastique ×0.8 avec 15-25 % · fluide ×1.5 · papier ×1.0 avec 3-5 % · gaz ×2.0 · verre ×0.9. Courbe signature : Playful = ease-out-back ; Premium = (0.4, 0, 0.2, 1) ; Corporate = (0.2, 0, 0, 1) ; Energetic = ease-out-expo. → [[LottieFiles - Personnalités et cadre de décision]]

## Patterns / Code
```css
.enter { transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms linear; }
.exit  { transition: transform 200ms cubic-bezier(0.6, 0, 0.9, 0.35); }
```
```ts
// Remotion
const k = interpolate(frame, [0, 24], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateRight: 'clamp' });
const s = spring({ frame, fps, config: { damping: 14, stiffness: 140, mass: 0.8 } });
```
```js
gsap.from('.title', { y: 40, autoAlpha: 0, duration: 0.8, ease: 'expo.out' });
```
Astuce : l'opacité se fond souvent mieux en **linear ou ease-out court** pendant que la position utilise l'easing expressif.

## Pièges à éviter
- ease-in-out sur une entrée : paraît lent et mou.
- easeOutExpo sur une longue durée : 70 % du mouvement en 20 % du temps puis une éternité de settle ; limiter à ~0,6-1 s.
- Back/elastic partout : réservé aux marques ludiques et aux moments héros.
- Mélanger plusieurs familles d'easing dans un même groupe staggeré.

## Liens
[[Timing et durées]] · [[12 principes de l'animation]] · [[GSAP]] · [[Remotion]] · [[Motion (Framer Motion)]] · [[After Effects]] · [[Claude Motion - Règles de motion design]] · [[LottieFiles - Timing, easing et springs]] · [[Principes - index]]

## 💎 À retenir
Entrée **(0.16, 1, 0.3, 1)** ou (0.2, 0, 0, 1) en UI ; sortie ease-in deux fois plus courte ; in-out (0.65, 0, 0.35, 1) entre deux états ; springs pour le physique, béziers pour la typo et la caméra ; vérifier ζ, pas juste « damping ».
