---
type: principe
source: multi (mattypark/Motion-graphics-skill, whaleyxbt/claude-motion, LottieFiles/motion-design-skill, amirmushichge/pixel-plays) + complément
url: https://github.com/mattypark/Motion-graphics-skill
licence: notes originales
tags: [principe, color, contrast, wcag, palette, accent, grading]
---
# Couleur et contraste

> Construire une palette de motion design qui sert le message : 60-30-10, un seul accent qui signifie quelque chose, contraste WCAG, cohérence d'étalonnage, couleurs d'état et rampes de lumière.

## Quand l'utiliser
Style board, choix de palette, couleurs d'état (succès/erreur), étalonnage de footage.

## Règles clés

### Structure de palette
- **60-30-10** : dominante / secondaire / accent ; l'accent est réservé aux CTA et aux surlignages (mattypark).
- **Un seul accent, et il veut dire quelque chose** (ce qui change, la réponse, le gagnant). « Si tout est corail, rien ne l'est » (claude-motion).
- Tokens de palette définis à un seul endroit, aucun hex inventé dans les composants.
- Dériver teintes et ombres de la marque plutôt qu'inventer de nouvelles teintes.
- Schémas : complémentaire = punch (teal/orange) ; analogue = calme ; **monochrome + 1 accent = premium**.
- Alternance fond clair/fond sombre à chaque cut = rythme graphique (recette D : `#FAF8FA` ↔ `#0A0A0A` + orange `#FF6A1A`).

Exemples de palettes réelles des sources :
| Pièce | Fond | Texte | Accent |
|---|---|---|---|
| claude-motion Effort | `#141413` | `#F0EEE6` (+ 64 / 38 / 16 % d'opacité) | `#D97757` corail |
| iArt showcase | `#08070b` | `#f5f2ec` | `#ffb347` ambre (+ cyan, violet, rose) |
| mattypark D | `#FAF8FA` / `#0A0A0A` | inverse | `#FF6A1A` |

### Contraste
- Texte **≥ 4,5:1** (WCAG AA), **≥ 3:1** pour le gros texte (≥ 24 px ou 18,66 px gras) ; vérifier en **niveaux de gris** (contraste de valeur).
- Sur fond vidéo : ombre portée, voile, ou glow sombre derrière le texte.
- Mode sombre : intensité du mouvement −10-20 %, éviter les flashs blancs purs (LottieFiles).

### Couleur et sens
| Couleur | Émotion | Mouvement associé |
|---|---|---|
| Bleu | confiance, calme | transitions douces, moyennes |
| Vert | succès, croissance | montée, expansion, léger overshoot |
| Rouge | alerte | sec, rapide, shake horizontal |
| Orange | énergie | rebonds, diagonales |
| Violet | premium, mystère | révélations lentes |
| Jaune | optimisme, prudence | pulsations rapides |
| Teal | modernité | transitions nettes |
Règles d'état : **passer** au vert (ne pas commencer vert) ; rouge = flash puis retour (ne pas maintenir) ; avertissement = pulsation ambre ; neutre = jouer sur l'opacité plutôt que la couleur (LottieFiles).

### Lumière qui raconte
- Piloter la lueur par l'**état** (glow = niveau d'effort), pas par le temps (claude-motion).
- **Rampes hue-shiftées** : ombres qui dérivent vers le violet/froid, lumières vers le jaune chaud (pixel-plays) — donne de la profondeur sans noir pur.
- Bloom : émissifs < ~1,0 sauf au moment héros (claude-motion sims).

### Étalonnage footage
Peaux naturelles ; un seul LUT/courbe pour tout le projet (mattypark).

## Patterns / Code
```ts
export const C = { bg: '#141413', cream: '#F0EEE6', creamDim: 'rgba(240,238,230,0.64)',
  muted: 'rgba(240,238,230,0.38)', coral: '#D97757', coralHi: '#EE9B79' } as const;
```
Contraste (complément) : `L = 0.2126 R + 0.7152 G + 0.0722 B` (canaux linéarisés), ratio `(L1 + 0.05) / (L2 + 0.05)`.

## Pièges à éviter
- Accent utilisé sur 5 éléments à la fois.
- Texte fin clair sur footage clair sans protection.
- Pure white flash en mode sombre (agressif, et risque photosensible si répété : ≤ 3 flashs/s, voir [[Accessibilité du mouvement]]).

## Liens
[[Composition et hiérarchie]] · [[Typographie animée]] · [[Accessibilité du mouvement]] · [[Pixel Plays - Règles visuelles pixel art isométrique]] · [[Principes - index]]

## 💎 À retenir
60-30-10, un accent qui a un sens, ≥ 4,5:1, ombres froides / lumières chaudes, et la lumière qui suit l'état de l'histoire.
