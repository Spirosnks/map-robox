---
type: skill
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [motion, ui-motion, micro-interactions, feedback, ambient, patterns]
---
# LottieFiles — Patterns UI

> Recettes prêtes à l'emploi : entrées/sorties, appui bouton, hover, succès, erreur, chargement, mouvement ambiant. Toutes les valeurs du skill, regroupées.

## Quand l'utiliser
Implémenter vite une micro-interaction cohérente avec la personnalité choisie ([[LottieFiles - Personnalités et cadre de décision]]).

## Règles clés

### Entrées
| Stratégie | Propriétés | Valeurs |
|---|---|---|
| Slide | position + opacité | offset 20-40 px, ease-out, 200-350 ms |
| Scale (émergence) | scale + opacité | 85-95 % → 100 %, 250-400 ms (modales, popovers) |
| Révélation | clip-path / mask | 300-500 ms, ease-out |
| Assemblage | parties depuis plusieurs points | stagger 50-100 ms, total 300-600 ms (logos, icônes) |

| Personnalité | Offset slide | Scale de départ | Overshoot |
|---|---|---|---|
| Playful | 30-50 px | 70-80 % | 10-20 % |
| Premium | 15-25 px | 95-98 % | 0 % |
| Corporate | 20-30 px | 90-95 % | 0-3 % |
| Energetic | 40-80 px | 50-70 % | 15-30 % |

Sens : du bas = arrivée ; de droite = avancer ; de gauche = revenir ; du haut = dropdown/autorité.

### Sorties (65-75 % de l'entrée, ease-in)
Slide out 150-250 ms · Dissolve (opacité ± scale 98 %) 150-250 ms · Collapse (scale 85-95 % + opacité) 150-250 ms · Transfert vers une destination (ajout panier) 250-400 ms, in-out.
Continuité : faire sortir près du point d'entrée suivant, **chevauchement 100-150 ms**, même famille d'easing.

### Boutons
| | Press | Release | Total |
|---|---|---|---|
| Playful | scale 0.95 (60 ms) | overshoot 1.05 (80 ms) → 1.0 spring (120 ms) | ~260 ms |
| Premium | 0.98 (80 ms), opacité 90 % | 1.0 (150 ms), sans overshoot | ~230 ms |
| Corporate | 0.97 (60 ms), fond −10 % | 1.0 (100 ms) | ~160 ms |
Variante « Disney » (Playful) : anticipation 0.97 (50 ms) → squash [1.04, 0.96] (100 ms) → overshoot 1.02 → 1.0 ; ombre qui rétrécit, icône −2 px.

### Hover (entrée < 100 ms, sortie 150-200 ms)
Bouton scale 1.02-1.05 · Carte 1.01-1.02 + ombre · Lien couleur + soulignement · Icône 1.1 + 2-5° · Image 1.03 (overflow hidden, 150 ms).

### Toggle
Pouce 120-180 ms in-out, couleur de piste simultanée, léger squash dans le sens du mouvement.

### Succès
Conteneur 0.9 → 1.0 (200 ms, ease-out-back, 5-10 %) → coche dessinée (150 ms, +100 ms) → vert (200 ms) → halo/particules (300 ms). Total 400-500 ms. Passer AU vert, ne pas commencer vert.

### Erreur
Shake horizontal ±10-15 px, 2-3 oscillations d'amplitude décroissante, 300-400 ms, in-out, **sans overshoot**, teinte rouge brève (flash puis retour). Validation inline : message glisse (200 ms) → bordure rouge (150 ms) → icône (150 ms, +50 ms).

### Chargement
Spinner linear 1000-1500 ms/tour · Skeleton : balayage 1500-2000 ms, base 10-20 %, pic 30-40 % · Indéterminé 1500-2500 ms in-out.

### Ambiant (10-20 % de l'énergie du primaire)
| Effet | Valeurs |
|---|---|
| Respiration | scale 0.98-1.02, sine, 2-4 s (CTA : 0.97-1.03, 2.5 s ; au-delà de ±5 % ça réclame l'attention) |
| Flottement | y ±5-15 px, 3-5 s ; plusieurs éléments à 4 / 5.5 / 3.5 s, décalés de 30 % / 60 % pour ne jamais se synchroniser |
| Dégradé | 8-20 s/cycle, ±10-20 % position ou ±15° |
| Parallax scroll | avant ×1, milieu ×0.5, fond ×0.2, très fond ×0.1 ; < 100 px total ; jamais sur du texte |
| Rotation lente | déco 10-30 s/tour, engrenage 3-5 s, orbite 5-15 s |
| Shimmer | balayage 1.5-2.5 s, pause 2-5 s, opacité 0 → 30 % → 0 |
| Particules | neige 10-20 éléments, 20-60 px/s ; poussière 5-10 ; étincelles 8-15, 0.5-1.5 s chacune ; < 20 éléments |

## Patterns / Code (complément, Framer Motion)
```tsx
<motion.button
  whileHover={{ scale: 1.03, transition: { duration: 0.09 } }}
  whileTap={{ scale: 0.97, transition: { duration: 0.06 } }}
  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
/>
<motion.div animate={{ x: [0, -12, 12, -8, 8, 0] }} transition={{ duration: 0.35, ease: 'easeInOut' }} />
```

## Pièges à éviter
- Opacité seule pour un changement d'état important : combiner avec position ou scale.
- Overshoot sur une erreur : une erreur doit être « ferme ».
- Plusieurs ambiants synchronisés : effet mécanique ; utiliser des périodes premières entre elles.

## Liens
[[Motion (Framer Motion)]] · [[GSAP]] · [[Lottie]] · [[Transitions]] · [[LottieFiles Motion Design - index]]

## 💎 À retenir
Hover < 100 ms, press < 150 ms, succès ~450 ms avec overshoot, erreur ~350 ms sans overshoot ; l'ambiant reste à 10-20 % et ne se synchronise jamais.
