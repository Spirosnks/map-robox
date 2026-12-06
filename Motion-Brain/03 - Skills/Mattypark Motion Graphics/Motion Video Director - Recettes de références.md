---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved)
tags: [references, reverse-engineering, recipes, style, reels]
---
# Motion Video Director — Recettes de références

> Quatre vidéos réelles décortiquées par l'auteur (look, typo, mouvements, SFX, timings) et le protocole pour décortiquer les vôtres. Des styles « clé en main » à reproduire en code.

## Quand l'utiliser
Quand le client dit « je veux un truc comme ça » ; pour choisir un style de départ.

## Règles clés — protocole d'analyse
Demander systématiquement une référence. Analyser **max 15 s** : `ffprobe` → frames à 4 fps en planches horodatées → bandes à 10 fps autour des cuts (`select='gt(scene,0.3)'`) → spectrogramme, transitoires grave/aigu, transcription → option Demucs. Écrire : format & étalonnage · système typo (polices, graisses, hex, tailles) · timeline par plan (t, visuel, mouvement, easing, transition) · procédés récurrents · carte SFX (t → son → ce qu'il synchronise) · rythme (durée moyenne de plan, BPM). Transformer en recette, la faire valider, construire.

## Les 4 recettes
### A · Reel talking-head premium (agent immobilier, 9:16, intensité 3-4)
- Footage : look 85 mm, faible profondeur de champ, lumière douce, étalonnage chaud-vert ; nouveau lieu toutes les ~3 s, cuts secs en début de phrase.
- Captions : 1-3 mots à la fois autour du sujet. Liaison = grotesk ultra-fine (Inter 200) blanc 80 % ; mot-clé = grotesk lourde 2-3× plus grosse avec **dégradé + léger biseau** (ex. teal `#2E7F95 → #A7DCE6`, lilas `#A35BC9 → #E3B8F3`, jaune néon `#FFE14A` glow orange `#FF8A00` ~20 px, placé **derrière la tête** via matte).
- Mouvement : mots blur-in ~200 ms, sortie dissolution lettre par lettre ; compteur 38 → 48 → 50 pendant que 6 cartes photo (bord blanc 2 px, rayon 12 px) popent en arc (scale 0 → 1,08 → 1, stagger 80 ms) ; capture de post en plan 3D incliné (rotateZ −6°) ; boutons pilule qui grandissent point → cercle → pilule sur le mot prononcé.
- SFX : nappe musicale discrète, sub hit sur le premier mot-clé (~1,8 s), ticks pendant le compteur, pops doux par carte, **rien sur les mots de liaison**.

### B · Documentaire storyteller (16:9 letterbox, intensité 5)
- 1-2 s par idée, chaque phrase = un nouveau monde, cuts noirs d'1 frame comme ponctuation.
- Enchaînement de looks : talking head sombre chaud → papier crème halftone `#F1E8C8` avec ombre de feuillage (gobo) + grain → type rouge abîmé `#B3202C` dans une boîte de sélection qui tourne et devient badge → fenêtre en papier déchiré sur footage → mots 3D extrudés posés dans la pièce → collage onirique avec mots manuscrits jaunes `#FFD84A` sur courbes → cadre photo 3D sous spot, dolly lent → papier grunge violet `#7B6FB0` → glitch RGB → tunnel hyperespace → archive N&B qui scintille → whip vers l'A-roll.
- SFX : whoosh à chaque changement de monde, glitch sur la tranche, riser vers le mot héros, crépitement de projecteur, **les hits tombent sur la première frame du nouveau monde**.

### C · Lancement SaaS type Slack (16:9, intensité 2-3)
- Ouverture calme (photo désaturée, grain, vignette) ; ligne mono qui se décode « Life. But organized. » ; orbes floues aux couleurs de marque qui se condensent en icônes dans un dock en verre.
- Moves : tilt vertical avec gros motion blur (transition) ; push macro avec DOF ; curseur qui survole (×1,15) ; clic → fenêtres UI qui jaillissent en cartes 3D en éventail.
- 2D↔3D : moniteur 3D qui arrive en rotation (rotateY ~70° → 0, ease-out) + cercles concentriques de marque (stagger 120 ms) → s'aplatit en line-art → la caméra traverse (scale > 300 %) vers le blanc.
- Typo : sans géométrique large ; « Zero » géant rogné sur un blob dégradé (`#3CC9B0`, `#F7D21E`, `#E01E6A`) → « Zero Alignment » → swap « Zero Momentum » → logo grand avec overshoot puis petit ; lettres du wordmark très espacées puis **tracking collapse**.
- SFX : musique douce avec pulses sub (~0,33 s), whoosh d'air sur le tilt, sweeps descendants sur les zooms UI, clics vitreux, **un seul impact + réverb sur le logo puis quasi-silence**.

### D · Promo agence kinetic, concept Frontify (16:9, intensité 4, calé sur le beat)
- Palette : blanc cassé `#FAF8FA` ↔ noir `#0A0A0A` alterné à chaque cut, un seul accent orange `#FF6A1A` ; une seule display géométrique.
- « Your » énorme avec écho orange flou ; « Branding » qui s'étire horizontalement ; « Messy » sur une grille sombre de travaux atténués.
- **Card snake** : 20-30 copies d'une carte le long d'une courbe de Bézier, chaque copie = la carte retardée d'1 frame et un peu plus petite.
- Pile de cartes qui se mélange à chaque temps → explose en grille 4×2 avec flips 3D Y → zoom sur un label qui devient une puce de barre de recherche → frappe + clic → inversion fond noir, bouton orange qui se squashe en cercle.
- Rythme : riser 3,6 → 5,5 s vers un drop sur le logo, puis **un cut/shuffle par temps (~0,31 s ≈ croches à 96 BPM)**.

## Goût commun aux quatre
1. Une seule couleur d'accent (ou dégradé de marque) porte toute l'emphase.
2. Les mots-clés sont traités, les mots de liaison restent discrets.
3. Chaque phrase = une nouvelle idée visuelle ; on coupe sur la première syllabe.
4. Monde 2D, 3D seulement aux pics.
5. La preuve réelle (UI, posts, photos) flotte en cartes.
6. Les SFX marquent les **changements** (nouveau monde, révélation, clic), pas chaque mot ; la musique se baisse sous la VO ; le silence autour du hit logo le rend fort.

## Pièges à éviter
- Copier les hex sans la marque du client : ce sont des exemples, la palette vient du brief.
- Intensité 5 (recette B) sur un sujet corporate.

## Liens
[[Kinetic typography]] · [[Transitions]] · [[Rythme et sync audio]] · [[Couleur et contraste]] · [[Motion Video Director - index]]

## 💎 À retenir
Les 6 points du « goût commun » sont une excellente checklist de direction artistique pour n'importe quelle vidéo courte.
