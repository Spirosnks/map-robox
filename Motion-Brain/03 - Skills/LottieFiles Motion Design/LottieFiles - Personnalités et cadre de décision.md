---
type: skill
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [motion, personality, brand-motion, emotion, decision]
---
# LottieFiles — Personnalités et cadre de décision

> Le « pourquoi » avant le « comment » : 3 piliers, 3 couches de mouvement, 4 archétypes de personnalité et la carte émotion → mouvement.

## Quand l'utiliser
Au moment du brief : choisir le ton global d'un projet, traduire des mots-clés client (« élégant », « fun », « pro ») en paramètres d'animation.

## Règles clés

### Les 3 piliers
| Pilier | Question | Pilote |
|---|---|---|
| Intention émotionnelle | Que doit RESSENTIR le spectateur ? | easing, timing, amplitude |
| Narration visuelle | Quelle micro-histoire ? | setup → action → résolution |
| Artisanat du mouvement | Comment le rendre crédible ? | physique, secondaire, trajectoires |

### Les 3 couches
| Couche | Rôle | Amplitude | Timing |
|---|---|---|---|
| Primaire | action suivie par l'œil | 100 % | — |
| Secondaire | richesse (ombre, icône qui bouge) | 30-50 % | +50-100 ms, easing différent |
| Ambiante | vie de fond (dégradé, pulsation) | 10-20 % | continue, lente |

**Budget d'attention** : 1 mouvement héros par moment, 2-3 éléments actifs max, l'ambiant ne compte pas.

### Les 4 archétypes
| Archétype | Durée | Easing signature | Overshoot | Trajectoires | Squash/stretch | Usage |
|---|---|---|---|---|---|---|
| **Playful** | 150-300 ms | ease-out-back / spring rebondissant | 10-20 % | arcs, jamais droit | oui | enfants, social, onboarding, célébrations |
| **Premium** | 350-600 ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 0 % | courbes douces, léger parallax | jamais | luxe, finance, éditorial, portfolio |
| **Corporate** | 200-400 ms | `cubic-bezier(0.2, 0, 0, 1)` | 0-3 % | surtout droit | non | SaaS, dashboards, santé, banque |
| **Energetic** | 100-250 ms | ease-out-expo / elastic | 15-30 % | diagonales, grands déplacements | exagéré | sport, gaming, musique, events |

Par défaut : **Corporate pour l'UI, Playful pour l'illustration**.

**Palette de durées (quick / standard / slow)** :
| | Playful | Premium | Corporate | Energetic |
|---|---|---|---|---|
| Quick | 150 | 350 | 200 | 100 |
| Standard | 250 | 500 | 300 | 180 |
| Slow | 400 | 800 | 450 | 300 |

**Pattern d'entrée signature** : Playful = rebond depuis le bas ; Premium = fondu lent + scale 98→100 % ; Corporate = slide vers la droite + opacité ; Energetic = snap depuis le bord + overshoot.

### Émotion → mouvement
| Émotion | Caractère | Trajectoire | Easing | Durée |
|---|---|---|---|---|
| Joie | rebond, arcs | courbe montante | ease-out-back | 200-400 ms |
| Calme | fluide | courbes douces | sine in-out | 500-1000 ms |
| Urgence | sec, rapide | lignes droites | ease-out | 100-200 ms |
| Tristesse | lent, descendant | courbes tombantes | cubic in-out | 600-1200 ms |
| Surprise | soudain, expansif | radial vers l'extérieur | ease-out-expo | 150-300 ms |
| Élégance | lent, contrôlé | longs arcs | (0.4, 0, 0.2, 1) | 400-700 ms |
| Confiance | direct, décidé | droit, horizontal | ease-out | 200-400 ms |
| Tendresse | doux | courbes très subtiles | soft in-out | 600-1000 ms |

**La trajectoire est un langage** : anguleux = tension ; courbe = amical ; spirale = fantaisie ; diagonale = dynamique ; vertical ↑ = croissance ; ↓ = poids/fin ; horizontal = progression ; radial sortant = explosion ; entrant = focus.

**Direction = sens** : haut = aspiration ; bas = complétion ; gauche = retour/départ ; droite = progression/arrivée ; scale up = importance ; scale down = congé.

### Cadre de décision rapide
```
1. BUT        feedback → court, ease-out, minimal
              entrée → ease-out, selon personnalité
              sortie → ease-in, ~70 % de l'entrée
              emphase → scale ou pulse couleur
              ambiant → lent, continu, sine
2. PERSONNALITÉ → mots-clés du brief
3. PROPRIÉTÉS → minimum (2 = sweet spot)
4. TIMING → table + correction distance/poids
5. EASING → entrée out, sortie in, à l'écran in-out, boucle sine
```
Questions de contexte : utilisateur stressé → mouvement calme ; vu 100×/jour → rapide et discret ; vu une fois → peut être spectaculaire ; mise en page chargée → plus simple.

## Pièges à éviter
- Playful : overshoot > 25 % = cassé ; tout ne doit pas rebondir ; court + rebond = « glitchy ».
- Premium : trop subtil = invisible ; trop lent = attente.
- Corporate : trop prudent = ennuyeux ; un easing playful casse la confiance.
- Energetic : tout au max = rien ne ressort ; jamais sans phase de repos.

## Liens
[[LottieFiles Motion Design - index]] · [[Easing]] · [[Couleur et contraste]] · [[Storytelling et structure d'une vidéo motion]]

## 💎 À retenir
Choisir UN archétype par projet et le décliner en 3 constantes (courbe signature, 3 durées, 1 entrée). Les mots du client se traduisent directement en ms et en courbes.
