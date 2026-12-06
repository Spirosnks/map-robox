---
type: skill
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [motion, quality, accessibility, reduced-motion, performance, troubleshooting]
---
# LottieFiles — Qualité, accessibilité et dépannage

> Checklist de livraison avec niveaux de sévérité, règles `prefers-reduced-motion`, budgets de performance et table « symptôme → cause → correction ».

## Quand l'utiliser
Avant de livrer une animation, ou quand « ça fait cheap / robotique / lent » sans savoir pourquoi.

## Règles clés

### Sévérités
- **CRITIQUE** : linear sur un déplacement · opacité seule pour un état important · > 1/3 d'écran sans clé intermédiaire · pas de couche primaire · stagger > 500 ms · animation de propriété de layout qui saccade.
- **HAUTE** : pas de secondaire · durée inadaptée · mauvais easing directionnel · personnalité incohérente · pas de follow-through · pas d'alternative reduced-motion.
- **MOYENNE** : pas d'ambiant · pas d'anticipation · overshoot inadapté · arcs perfectibles · pas de contre-mouvement.

### Accessibilité
| Mouvement d'origine | Alternative réduite |
|---|---|
| Slide d'entrée | fondu seul |
| Rebond / spring | instantané ou ease-out simple |
| Parallax | statique |
| Autoplay | en pause, déclenché par l'utilisateur |
| Chorégraphie complexe | un seul fondu |
| Ambiant continu | statique ou légère pulsation d'opacité |
Réduit = pas de déplacement spatial, on garde l'opacité, pas de spring, durée −50 % ou plus, jamais de boucle auto.
**Déclencheurs vestibulaires** : gros zooms, transitions plein écran, rotations > 100 px, parallax > 2 couches, changements de direction rapides.
**Cognitif** : même interaction = même animation ; bouton pause au-delà de 5 s ; aucune info critique portée par le seul mouvement.

### Performance
| Niveau | Propriétés | Éléments max |
|---|---|---|
| Optimal | transform, opacity | illimité (GPU) |
| Bon | + color, clip-path | 10-15 |
| Acceptable | + width, height, margin | 5-8 |
| À éviter | box-shadow, border-radius, filter | 1-3 |
60 fps = 16,67 ms/frame, logique < 10 ms ; < 20 éléments animés par viewport ; `will-change` avec parcimonie ; 30 fps acceptable pour l'ambiant. Mode sombre : réduire l'intensité de 10-20 %, éviter les flashs blancs purs.

## Patterns / Code (complément)
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
  .fade-ok { transition: opacity 150ms linear !important; } /* garder un fondu court */
}
```

## Dépannage
| Symptôme | Cause probable | Correction |
|---|---|---|
| Robotique | linear, trajectoires droites, tout synchro | ease-out, arc de 10-20 px au milieu, décalages 50-150 ms |
| Trop lent | durée hors table, in-out au lieu de out, trop d'anticipation | table, ease-out, anticipation ≤ 10 % |
| Trop rapide / brutal | modale < 300 ms, page < 400 ms, pas de résolution | allonger, +50-100 ms de settle, anticipation 100-200 ms |
| Cheap / plat | primaire seul, opacité seule, même easing partout | ajouter secondaire + ambiant, combiner propriétés, overshoot 3-10 % |
| Distrayant | trop d'éléments, amplitude, ambiant trop fort | règle 1/3, ambiant 10-20 %, pauses |
| Sans personnalité | easing par défaut | courbe signature de l'archétype |
| Saccades | width/height/margin, ombres/filtres | transform + opacity, pré-rendu |

**Diagnostic rapide (10 points)** : pas de linear spatial · durée conforme · primaire + secondaire · personnalité cohérente · easing directionnel · 1/3 distance · 1/3 éléments · follow-through · chaque mouvement a un but · supportable à la 100ᵉ vue.

## Pièges à éviter
- Supprimer toute animation en reduced-motion : on perd aussi le feedback ; garder des fondus courts.
- Animer `box-shadow` : animer plutôt l'opacité d'un pseudo-élément ombré (complément).

## Liens
[[Accessibilité du mouvement]] · [[Composition et hiérarchie]] · [[LottieFiles Motion Design - index]]

## 💎 À retenir
Le test ultime : « est-ce encore agréable à la 100ᵉ vue ? ». Et toujours une version reduced-motion qui garde l'information (fondus) sans le déplacement.
