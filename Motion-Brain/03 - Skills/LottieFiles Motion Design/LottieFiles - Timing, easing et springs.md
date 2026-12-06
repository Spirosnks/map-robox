---
type: skill
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [motion, timing, easing, cubic-bezier, spring, ui-motion]
---
# LottieFiles — Timing, easing et springs

> Les tables de valeurs du skill, vérifiées et annotées. Valeurs **UI** (interaction) ; pour la vidéo voir [[Timing et durées]].

## Quand l'utiliser
Pour choisir une durée ou une courbe sans tâtonner, et pour harmoniser un design system de mouvement.

## Règles clés

### Durée par type d'élément
| Élément | Durée | Pourquoi |
|---|---|---|
| Tooltip / micro-feedback | 80-120 ms | doit sembler instantané |
| Bouton / toggle | 120-180 ms | feedback réactif |
| Transition d'icône | 150-250 ms | changement d'état lisible |
| Carte entrée/sortie | 200-350 ms | conscience spatiale |
| Modale / dialogue | 300-400 ms | changement de focus |
| Transition de page | 400-600 ms | changement de contexte |
| Révélation dramatique | 600-1200 ms | montée théâtrale |
| Ambiant | 2000-20000 ms | imperceptible |

**Distance → multiplicateur** : 50 px ×0.8 · 100 px ×1.0 · 200 px ×1.3 · 300 px ×1.5 · 400 px ×1.6 · plein écran ×1.8-2.0.
**Sortie = 65-75 % de l'entrée** (entrées 30-50 % plus longues).
**Latences max d'interaction** : hover < 100 ms · press < 150 ms · release 200-300 ms · shake d'erreur 300-400 ms · long press 500-800 ms · début de drag < 50 ms.
**Plateforme** : desktop ×1.0 · tablette ×0.9 · mobile ×0.8 · montre ×0.6 · TV/borne ×1.3.
**Poids** : lourd (modales) 300-500 ms, 0 % overshoot ; moyen (cartes) 200-350 ms, 3-5 % ; léger (badges) 80-200 ms, 5-15 %.

### Easing directionnel
Entrée = ease-out · Sortie = ease-in · À l'écran = ease-in-out · Boucle = sine in-out · Rotation/progression = linear.

### Courbes de référence (vérifiées)
| Nom (skill) | cubic-bezier | Usage | Commentaire |
|---|---|---|---|
| MD3 Standard | (0.2, 0, 0, 1) | défaut à l'écran | ✅ conforme Material 3 |
| MD3 Emphasized (decelerate) | (0.05, 0.7, 0.1, 1) | entrées | ✅ |
| MD3 Accelerate | (0.3, 0, 1, 1) | sorties | ✅ « standard accelerate » M3 |
| MD3 Decelerate | (0, 0, 0, 1) | entrée | ✅ « standard decelerate » M3 |
| « Apple HIG » | (0.25, 0.1, 0.25, 1) | iOS | ⚠️ c'est le `ease` CSS par défaut ; iOS/SwiftUI utilise surtout des springs (complément) |
| Gentle float | (0.4, 0, 0.2, 1) | ambiant, Premium | = « standard » de Material 2 |
| Bounce settle | (0.175, 0.885, 0.32, 1.275) | overshoot playful | = easeOutBack (Ceaser) |
| Elastic snap | (0.68, -0.55, 0.265, 1.55) | dramatique | = easeInOutBack |

### Easing par matériau
| Matériau | Durée | Overshoot |
|---|---|---|
| Rigide (métal, pierre) | ×1.2 | 0 % |
| Élastique (caoutchouc) | ×0.8 | 15-25 % |
| Fluide (eau, peinture) | ×1.5 | 5 % |
| Papier (cartes) | ×1.0 | 3-5 % |
| Gaz (fumée) | ×2.0 | 0 % |
| Verre | ×0.9 | 0 % |

### Springs
| Ressenti | stiffness | damping |
|---|---|---|
| Très raide | 400+ | 25-30 |
| Standard | 250-350 | 18-24 |
| Rebondissant | 150-250 | 10-15 |
| Très rebondissant | 100-200 | 5-10 |
| Doux | 100-150 | 20-25 |
| « Apple Spring » | 300 | 20 |

⚠️ **Correction** : le skill écrit « damping < 1.0 oscille, 1.0 = le plus rapide sans oscillation ». C'est vrai pour le **damping ratio ζ**, pas pour le paramètre `damping` ci-dessus. Relation (complément) : `ζ = damping / (2·√(stiffness·mass))`. Ex. stiffness 300, damping 20, mass 1 → ζ ≈ 0.58 (oscille un peu).

### Budget d'overshoot
Succès 5-10 % · Erreur 0 % · Feedback 2-5 % · Célébration 15-25 % · Premium 0 %.

## Patterns / Code (complément, CSS)
```css
:root {
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);       /* Corporate, défaut */
  --ease-emphasized: cubic-bezier(0.05, 0.7, 0.1, 1); /* entrées */
  --ease-exit: cubic-bezier(0.3, 0, 1, 1);           /* sorties */
  --ease-back: cubic-bezier(0.175, 0.885, 0.32, 1.275);
  --dur-quick: 200ms; --dur-std: 300ms; --dur-slow: 450ms; /* palette Corporate */
}
.card-enter { transition: transform var(--dur-std) var(--ease-emphasized), opacity var(--dur-std) linear; }
.card-exit  { transition: transform calc(var(--dur-std) * .7) var(--ease-exit); }
```

## Pièges à éviter
- `ease-in-out` là où `ease-out` suffit : paraît plus lent.
- Même durée pour tout : monotone ; utiliser la palette.
- Linear sur un déplacement spatial : robotique.

## Liens
[[Easing]] · [[Timing et durées]] · [[LottieFiles Motion Design - index]] · [[Motion (Framer Motion)]] · [[GSAP]]

## 💎 À retenir
Entrée ease-out, sortie ease-in à ~70 %, durée × distance. `(0.2, 0, 0, 1)` est la meilleure courbe « par défaut » UI. Attention à la confusion damping / damping ratio.
