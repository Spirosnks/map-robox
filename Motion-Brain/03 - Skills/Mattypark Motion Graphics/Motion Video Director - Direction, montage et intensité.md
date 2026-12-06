---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved)
tags: [direction, editing, pacing, hook, intensity, footage]
---
# Motion Video Director — Direction, montage et intensité

> Savoir de réalisateur/monteur : structure d'une vidéo courte, rythme de coupe, vocabulaire de plans et de raccords, et le tableau des 5 niveaux d'intensité qui dit combien d'effets mettre selon le type de vidéo.

## Quand l'utiliser
À l'écriture du storyboard et au moment de doser les effets.

## Règles clés

### Structure et écriture
- **Hook (0-3 s) → Problème → Solution → Preuve → CTA.** Les fonctionnalités en résultats (« gagnez 5 h/semaine », pas « a de l'automatisation »).
- Hooks : affirmation forte, rupture de pattern, question, résultat d'abord, surprise visuelle à la frame 1. **Pas d'intro logo.**
- Preuve : vraie UI, chiffres, témoignages, avant/après ; simplifier l'UI (zoom, masque, surlignage) plutôt que l'inventer.
- **Une idée par plan** ; texte à l'écran ≤ 6-8 mots ; temps de lecture ≈ **0,3 s/mot + 0,5 s**.
- CTA : une seule action, montrée ET dite, à l'écran ≥ 2 s.

### Rythme
- Reels : un cut toutes les **0,5-2 s** ; explainers : **2-5 s par idée** ; varier (rapide-rapide-tenu).
- Couper sur les temps forts / les consonnes ; sur la première syllabe d'une phrase.

### Vocabulaire de plans et mouvements
Plans : large / moyen / serré / très gros plan, insert, amorce (OTS), POV. Mouvements : push-in (importance), pull-out (révélation), pan/travelling (suivre), parallax, dolly-zoom (tension), whip pan (transition), orbite (produit héros).
Montage : cut sur l'action, **J-cut / L-cut** (le son précède / déborde), raccords de forme/couleur/mouvement (match cut), jump cut pour supprimer les blancs, B-roll pour couvrir les coupes.

### Les 5 niveaux d'intensité
| Type | Niveau | À faire | À éviter |
|---|---|---|---|
| Showcase montage / reel / personal brand | 🔥 5 hyper | flashs, texte 3D, anneaux, glitchs, whips, punch zooms, SFX à chaque temps | blancs, plan fixe > 1,5 s |
| Pubs sociales / UGC | 4 haut | sous-titres cinétiques, punch zooms, stickers, emoji, cuts rapides | intros lentes |
| Éducatif / tuto | 3 moyen | surlignages, flèches, compteurs d'étapes, schémas, musique calme | effets qui masquent le contenu |
| SaaS / explainer produit | 2 clarté | UI animée propre, zooms de focus, curseur, easing doux, SFX discrets | gimmicks, caméra qui tremble, flashs |
| Corporate / B2B / finance / santé | 1 retenu | lower thirds, fondus, push-ins lents, beaucoup d'air | glitch, néon, flashs durs |
**Règle** : plus le message demande de confiance/clarté, moins il faut de mouvement décoratif. Chaque effet sert l'attention, l'emphase ou la transition.

### Effets sur footage
Punch zoom **105-120 %** sur l'emphase, zoom lent sur la phrase clé, whip/blur, dutch tilt, shake à l'impact, flash silhouette (matte), détourage + changement de fond, sous-titres derrière le sujet, bandes letterbox, freeze frame + étiquette, speed ramps, N&B punch-in, split-screen, wipes papier déchiré / encre, jump cuts sur les silences.
Détourage : **RobustVideoMatting** pour la vidéo (CPU ok à 512 px), rembg/u2netp pour les images, SAM2-tiny quand il faut cliquer ; cacher les mattes, adoucir 1-2 px, éroder légèrement contre les halos.

### Principes d'animation (version du skill)
Never linear pour l'UI ; easeOutCubic/Expo en entrée, easeInCubic en sortie, back/elastic seulement pour des marques ludiques. Entrées 200-500 ms, sorties plus rapides. Stagger 40-80 ms, overshoot 5-10 %. Un point focal par moment, le suivant près du précédent ; le mouvement d'abord, le texte ensuite. Direction « avant » = gauche → droite.

## Pièges à éviter
- Logo en ouverture : on perd les 3 premières secondes.
- Appliquer le niveau 5 à une vidéo B2B : perte de crédibilité.
- Texte qui reste < temps de lecture.

## Liens
[[Storytelling et structure d'une vidéo motion]] · [[Transitions]] · [[Rythme et sync audio]] · [[Composition et hiérarchie]] · [[Motion Video Director - index]]

## 💎 À retenir
Hook en 3 s, une idée par plan, 0,3 s/mot + 0,5 s de lecture, et un niveau d'intensité choisi d'après le besoin de confiance du message.
