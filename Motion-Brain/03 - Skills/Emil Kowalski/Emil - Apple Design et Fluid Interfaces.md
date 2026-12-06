---
type: skill
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills/tree/main/skills/apple-design
licence: MIT
tags: [motion, apple, wwdc, springs, gestes, momentum, rubber-band, materiaux, typographie, emil-kowalski]
---
# Emil - Apple Design et Fluid Interfaces (`apple-design`)

> Les principes d'Apple (surtout *Designing Fluid Interfaces*, WWDC 2018) traduits pour le web : réponse immédiate, manipulation directe, interruptibilité, springs, passage de vitesse, projection d'élan, rubber-band, matériaux translucides, typographie. Fil rouge : **une interface paraît vivante quand le mouvement part de la valeur affichée, hérite de la vitesse de l'utilisateur, projette l'élan et peut être saisi et inversé à tout instant.**

## Quand l'utiliser
UI pilotée au geste, springs, sheets, transitions interruptibles, matériaux/profondeur (`backdrop-filter`), typographie (tracking/leading), accessibilité motion. Complément théorique de [[Emil - Gestes, drag et sheets (gestures)]].

## Règles clés
1. **Réponse** : feedback au `pointerdown`, pas au relâchement ; chasser chaque latence (debounce, timers, délai de tap ~300 ms) ; feedback continu pendant le geste.
2. **Manipulation directe** : `setPointerCapture`, respecter l'**offset de prise** (ne pas recentrer l'objet sous le doigt), garder un historique position/temps pour la vitesse.
3. **Interruptibilité (le principe n°1)** : ne jamais bloquer l'entrée pendant une transition ; **animer depuis la valeur de présentation** (le transform affiché), pas depuis la cible ; mélanger la vitesse à l'inversion (pas de « mur de brique ») ; **décomposer en springs X et Y indépendants**.
4. **Comportement plutôt qu'animation** : Apple remplace masse/raideur/amortissement par **damping ratio** (1.0 = critique, pas de dépassement ; < 1 = rebond) et **response** (secondes, ≠ durée). Défaut 1.0 ; ~0.8 seulement si le geste portait de l'élan.

| Interaction | Damping | Response |
|---|---|---|
| Déplacer / repositionner (PiP) | 1.0 | 0.4 |
| Rotation | 0.8 | 0.4 |
| Drawer / sheet | 0.8 | 0.3 |

5. **Passage de vitesse** : l'animation continue à la vitesse exacte du doigt. Vitesse relative si l'API l'exige : `v / (cible − courant)` (ex. 50 px/s pour 100 px restants → 0.5). Motion prend des px/s absolus (`velocity`).
6. **Projection d'élan** : calculer où le geste *allait*, puis snapper au point le plus proche de cette projection.
7. **Cohérence spatiale** : entrer et sortir par le même chemin ; ancrer à la source (`transform-origin`).
8. **Indiquer la direction** : les frames intermédiaires pointent vers le résultat (Control Center « grandit vers le doigt »).
9. **Rubber-band** : résistance progressive au-delà d'une borne.
10. **Détails de geste** : surbrillance au toucher, validation au relâchement, ~10 px d'hystérésis avant de choisir une direction, détecter tous les gestes plausibles en parallèle puis annuler les perdants, ne payer le délai du double-tap que là où il existe.
11. **Fluidité de frame** : pour un mouvement très rapide, un léger flou/étirement de mouvement lit mieux qu'une traînée nette.
12. **Matériaux** : barres/sheets translucides (`backdrop-filter`), contenu qui défile dessous ; matériau lourd = structure, léger = interactif ; **jamais translucide sur translucide** ; « matérialiser » (animer flou + échelle ensemble) plutôt que simple fondu ; effets de bord de scroll plutôt que bordure 1 px.
13. **Multimodal** (*Designing Audio-Haptic Experiences*) : causalité, **harmonie (visuel, son et haptique sur la même frame)**, utilité.
14. **Accessibilité** : `prefers-reduced-motion` (crossfades), `prefers-reduced-transparency` (surfaces pleines), `prefers-contrast: more` ; éviter fonds plein écran mobiles et oscillations lentes (~0.2 Hz).
15. **Typographie** (WWDC 2020) : tracking **dépendant de la taille** (gros titres négatifs `-0.02em`, petit texte légèrement positif), leading inverse à la taille, hiérarchie poids + taille + leading, respecter la taille de texte utilisateur, police système d'abord.
16. **Les 8 principes** (*Principles of Great Design*, WWDC 2026 selon la source) : But, Agence, Responsabilité, Familiarité, Flexibilité, Simplicité (≠ minimalisme), Craft, Délice (résultat des sept autres).

## Patterns / Code
```js
// Projection d'élan Apple (décroissance exponentielle, pas v²/2a)
function project(v /* px/s */, d = 0.998) { // 0.99 = plus sec
  return (v / 1000) * d / (1 - d);
}
const target = nearestSnapPoint(currentPosition + project(releaseVelocity));
animate(el, { y: target }, { type: 'spring', bounce: 0.2, duration: 0.4, velocity: releaseVelocity });

// Rubber-band
function rubberband(overshoot, dimension, c = 0.55) {
  return (overshoot * dimension * c) / (dimension + c * Math.abs(overshoot));
}
```
```css
.toolbar { background: rgba(255,255,255,0.6); backdrop-filter: blur(20px) saturate(180%);
  border-top: 1px solid rgba(255,255,255,0.4); } /* arête claire = la lumière accroche le matériau */
.display { font-size: clamp(2rem, 5vw, 4rem); line-height: 1.05; letter-spacing: -0.02em; font-optical-sizing: auto; }
@media (prefers-reduced-transparency: reduce) { .toolbar { background: white; backdrop-filter: none; } }
```

## Pièges à éviter
- Partir de la valeur logique/cible lors d'une interruption = saut visible.
- Un seul spring sur une distance 2D : se désynchronise si X et Y n'ont pas la même vitesse.
- Recognizers qui ne renvoient qu'un état final (`swipeleft`) : on perd le suivi continu.
- Surcharger de feedback (haptique partout) apprend à l'utilisateur à l'ignorer.
- Divergence avec `gestures` : ici, **aucune** transition CSS pour un geste ; `gestures` en tolère une au relâchement d'un drawer CSS-only.

## Liens
[[Emil Kowalski - Index]] · [[Emil - Easing, durées et springs (référentiel)]] · [[Emil - Gestes, drag et sheets (gestures)]] · [[Typographie animée]] · [[12 principes de l'animation]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Damping 1.0 par défaut, 0.8 seulement après un lancer ; response 0.3–0.4 s. Toujours partir de la valeur affichée et de la vitesse du doigt, projeter l'élan (`v/1000 · d/(1−d)`, d = 0.998) avant de choisir le snap. C'est la théorie physique derrière toutes les autres skills d'Emil.
