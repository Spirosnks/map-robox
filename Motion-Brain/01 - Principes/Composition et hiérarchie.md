---
type: principe
source: multi (mattypark/Motion-graphics-skill, whaleyxbt/claude-motion, LottieFiles/motion-design-skill) + complément
url: https://github.com/mattypark/Motion-graphics-skill
licence: notes originales
tags: [principe, composition, hierarchy, safe-zones, focal-point, layout]
---
# Composition et hiérarchie

> Où placer les choses et comment guider l'œil dans une image en mouvement : un point focal à la fois, zones de sécurité par format, règles de cadrage, hiérarchie par taille/couleur/mouvement.

## Quand l'utiliser
Style frames, storyboard, revue de planches contact.

## Règles clés

### Attention
- **Un point focal par frame** (claude-motion, mattypark) ; si deux éléments se disputent, l'un attend.
- Le point focal suivant apparaît **près du précédent** (eye-trace) ; le mouvement guide d'abord, le texte suit.
- Budget : 2-3 éléments en mouvement actif max ; ≤ 1/3 des éléments animés en même temps (LottieFiles).
- Staging : atténuer le reste à 40-60 % d'opacité (+ flou 2-4 px) pendant le moment héros.
- Profondeur par vitesse : avant ×1, milieu ×0,5, fond ×0,2.

### Cadrage
- Règle des tiers, headroom, **espace dans la direction du regard** (lead room), espace négatif réservé au texte, symétrie pour les plans héros (mattypark).
- Aucun mouvement ne traverse plus d'1/3 de l'écran sans changement de clé (LottieFiles).
- Écarter ce qui cache le sujet ; un objet héros > une foule (claude-motion sims).

### Zones de sécurité
| Format | Règle | Source |
|---|---|---|
| Tous | rien d'important à moins de **~60 px** du bord (sur 1080) | claude-motion |
| 9:16 (1080×1920) | haut **~220 px**, bas **~420 px**, droite **~140 px** libres (UI TikTok/Reels) ; captions à 60-70 % de la hauteur | mattypark |
| 16:9 broadcast (complément) | action safe 93 %, title safe 90 % (SMPTE RP 2046-1) | — |
| X / feed | frame 0 = vignette ; message lisible à 360 px de large | claude-motion |
Formats : 9:16 1080×1920, 16:9 1920×1080, 1:1 1080×1080, **4:5 1080×1350** (défaut des sims claude-motion, bon pour le feed).
Changer de format = **recomposer** chaque scène, jamais recadrer/letterboxer.

### Hiérarchie
- Par **taille** (mot-clé 2-4×), **graisse**, **couleur** (un accent), **mouvement** (le héros bouge le plus), **ordre d'apparition** (le héros d'abord).
- Labels décoratifs petits, contenu important gros.
- Même élément = même apparence dans toutes les scènes.

## Patterns / Code
Checklist de revue composition (claude-motion) : un focal / aucune collision pendant les transitions / safe area / frame 0 réelle / rien de rogné / texte lisible en vignette téléphone.

## Pièges à éviter
- Texte dans la zone basse en 9:16 : caché par la légende et les boutons.
- Deux héros simultanés.
- Frame 0 noire en autoplay muet.
- Mouvements de directions mélangées dans un même groupe.

## Liens
[[Couleur et contraste]] · [[Typographie animée]] · [[Chorégraphie et stagger]] · [[Claude Motion - Boucle de revue visuelle]] · [[Motion Video Director - Son, couleur et QA]] · [[Principes - index]]

## 💎 À retenir
Un focal par frame, le suivant à côté du précédent ; safe zones 9:16 = haut 220 / bas 420 / droite 140 px ; recomposer, ne jamais recadrer.
