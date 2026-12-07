---
type: skill
source: iart-ai/motion-design-skills
url: https://github.com/iart-ai/motion-design-skills
licence: MIT
tags: [motion, principes, easing, cubic-bezier, spring, after-effects, graph-editor, stagger, timing]
---
# iArt — Principes, easing et Graph Editor (`animation-principles`)

> Skill « fondation » du pack motion-design d'iArt : décider *comment* une chose bouge (durée, courbe, stagger, ressort) indépendamment de l'outil. Elle livre des **nombres** prêts à passer à CSS, GSAP, Motion, Remotion ou After Effects. Références : bibliothèque de courbes, Graph Editor d'AE, 12 principes chiffrés.

## Quand l'utiliser
- Un mouvement « fait raide / flottant / cheap / robotique » et il faut diagnostiquer.
- Choisir durée + courbe + stagger d'une entrée, sortie ou transition.
- Façonner les clés à la main dans le Graph Editor d'[[After Effects]].

## Règles clés
### Avant tout chiffre : 3 piliers et 3 couches
- **Piliers** : intention émotionnelle (→ easing, durée, amplitude) · micro-récit setup → action → résolution (→ séquençage) · crédibilité physique (→ arcs, follow-through).
- **Couches** : *Primary* (le geste que l'œil suit) · *Secondary* (réactions : ombre, label qui se pose en retard) · *Ambient* (dérive lente, pulsation peu contrastée). La skill `motion-art-direction` les appelle Hero / Support / Texture.

### Courbes par rôle (valeurs easings.net)
| Rôle | Courbe | Durée |
|---|---|---|
| Entrée | `cubic-bezier(0.16, 1, 0.3, 1)` (easeOutExpo) | 300-500 ms |
| Sortie | `cubic-bezier(0.7, 0, 0.84, 0)` (easeInExpo) | 200-300 ms |
| Déplacement à l'écran | `cubic-bezier(0.65, 0, 0.35, 1)` (easeInOutCubic) | 300-400 ms |
| Pop de marque | `cubic-bezier(0.34, 1.56, 0.64, 1)` (easeOutBack) | 400-600 ms |
| Boucle continue | `linear` (seul usage légitime) | — |

Bibliothèque complète : ease-out Quad `0.5,1,0.89,1` · Cubic `0.33,1,0.68,1` · Quart `0.25,1,0.5,1` · Quint `0.22,1,0.36,1` · Expo `0.16,1,0.3,1` · Circ `0,0.55,0.45,1` ; ease-in Quad `0.11,0,0.5,0` · Cubic `0.32,0,0.67,0` · Quart `0.5,0,0.75,0` · Expo `0.7,0,0.84,0` ; in-out Quad `0.45,0,0.55,1` · Cubic `0.65,0,0.35,1` · Quart `0.76,0,0.24,1` · Expo `0.87,0,0.13,1` ; back : inBack `0.36,0,0.66,-0.56`, inOutBack `0.68,-0.6,0.32,1.6`. Material : standard `0.2,0,0,1`, decelerate `0,0,0,1`, accelerate `0.3,0,1,1`.

### Durées par élément
| Élément | Durée |
|---|---|
| Hover, tap | 100-150 ms |
| Toggle, switch | 150-200 ms |
| Tooltip, dropdown | 150-250 ms |
| Press bouton | 80-120 ms enfoncé / 200 ms relâché (back) |
| Modale entrée / sortie | 300-400 ms / 200-250 ms |
| Région de page | 300-500 ms |
| Carte / item de liste | 400-500 ms chacun |
| Titre héros plein écran | 500-800 ms |
| Mouvement caméra | 800-2000 ms (easeInOutQuad) |
| Compteur | 600-1200 ms (easeOutExpo) |

**Distance → durée** : `durée ≈ base × √(distance / distance_base)` (300 ms à 200 px → 600 ms à 800 px). Version « règle du pouce » de la skill : +30-50 % de durée quand la distance double.

### Stagger
- Listes 40-80 ms ; grilles denses 20-40 ms ; **total plafonné ~600-800 ms** : `total = (n − 1) × offset + durée_item`. Au-delà : réduire l'offset ou passer à un stagger par distance depuis un point focal.
- **Règle du 1/3** (deux formes) : aucun élément ne parcourt plus d'1/3 de l'écran sans clé intermédiaire ou changement d'échelle/opacité ; avec 3+ éléments, pas plus d'1/3 en mouvement actif à la fois.

### Physique
- Anticipation : contre-mouvement de 60-120 ms (bouton `scale 0.95` puis pop ; modale `y +8 px` 60 ms avant de monter).
- Follow-through : les éléments attachés se posent 40-80 ms après (carte à 400 ms, ombre 450, titre 460, sous-titre 500).
- Squash & stretch : `scaleY 1.2 / scaleX 0.85` en haut, `0.8 / 1.15` à l'impact ; produit des échelles ≈ 1.
- Beat : à 120 BPM, 1 temps = 500 ms, croche = 250 ms ; sans musique, un événement majeur toutes les ~500-800 ms.

### Ressorts
| Usage | Motion (`type:"spring"`) |
|---|---|
| Défaut UI vif | `stiffness 300, damping 30, mass 1` |
| Joueur | `400 / 17` |
| Doux, gros éléments | `120 / 20` |
| Sans rebond | `500 / 50` |
| Variante durée | `{ duration: 0.5, bounce: 0.25 }` |
react-spring : `default 170/26`, `gentle 120/14`, `wobbly 180/12`, `stiff 210/20`, `slow 280/60`. SwiftUI : `.spring(response: 0.4, dampingFraction: 0.8)`. Ressort = interactif/interruptible ; durée + easing = séquences calées sur une timeline (vidéo, scroll).

### Graph Editor d'After Effects
- `F9` (Easy Ease) = 33 % symétrique : **point de départ seulement**.
- « Snappy » standard : 1ʳᵉ clé influence sortante **15-25 %**, dernière clé influence entrante **80-90 %**, vitesse 0 (ex. exact 18 % / 85 %).
- Float doux : 50-65 % des deux côtés. Overshoot : clé intermédiaire ~6-10 frames avant la fin, valeur au-delà (100 → 112 %), influence entrante 85-95 %.
- Rebond à la main : 3-4 rebonds d'amplitude et de période décroissantes (0 → −200 → 0 → −90 → 0 → −35 → 0 → −12 → 0) ; vitesse franche au contact, nulle à l'apex.
- Speed Graph (colline) pour sculpter le ressenti ; Value Graph (S) pour l'overshoot. Un arc flottant peut venir des poignées **spatiales** (Rove Across Time), pas temporelles.

## Patterns / Code
Rebond inertiel AE (à poser après une clé) :
```js
amp = 0.10; freq = 3.0; decay = 5.0;   // 0.05 subtil … 0.2 rebondi
n = 0;
if (numKeys > 0) { n = nearestKey(time).index; if (key(n).time > time) n--; }
if (n === 0) { value; } else {
  t = time - key(n).time;
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
}
```

## Pièges à éviter
- `linear` ou easing symétrique sur une entrée → robotique. Trop long / ease-out trop mou → flottant : couper 30 %.
- Tout apparaît d'un coup, ou même durée quel que soit la taille → cheap.
- Pas d'anticipation, pas de follow-through, trajectoires droites → mécanique malgré l'easing.
- **Contradiction interne** : la skill `motion-art-direction` du même pack donne `cubic-bezier(0.4,0,0.2,1)` (Material legacy) comme courbe « Premium », alors qu'ici et dans `kinetic-typography` le « premium » est easeOutExpo `0.16,1,0.3,1`. Choisir une seule courbe par projet.
- Recoupe et confirme [[Easing]] (mêmes valeurs easings.net) et [[Timing et durées]] ; le plafond de stagger 600-800 ms est plus permissif que celui de LottieFiles (< 500 ms) — voir [[LottieFiles - Timing, easing et springs]].

## Liens
[[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[12 principes de l'animation]] · [[After Effects]] · [[Motion (Framer Motion)]] · [[Emil - Easing, durées et springs (référentiel)]] · [[iArt - Motion design - Direction, composition et couleur]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Entrée easeOutExpo 300-500 ms, sortie easeInExpo plus courte, déplacement easeInOutCubic ; stagger 40-80 ms plafonné à ~700 ms ; durée ∝ √distance. Dans AE : jamais `F9` brut, viser 15-25 % sortant / 80-90 % entrant.
