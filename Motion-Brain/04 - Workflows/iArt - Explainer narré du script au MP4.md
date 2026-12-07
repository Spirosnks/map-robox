---
type: workflow
source: iart-ai/explainer-video-skills (explainer-video, diagram-animation) + iart-ai/motion-skills (tools/verify)
url: https://github.com/iart-ai/explainer-video-skills
licence: MIT
tags: [workflow, explainer, script, voix-off, storyboard, remotion, sous-titres]
---
# iArt - Explainer narré du script au MP4
> Enchaînement des skills iArt pour un explainer de 30 à 90 s : le script et son calcul de durée d'abord, l'image ensuite, la vérification par images fixes avant tout encodage. Règles : [[iArt - Explainer - Script, storyboard et diagrammes]].

## Quand l'utiliser
Vidéo explicative produit ou concept avec voix off, rendue en [[Remotion]] (ou en HTML à harnais `?t=N`).

## Règles clés
- Une idée centrale ; le script est la colonne, l'image ne devance jamais la phrase.
- 2,3 mots par seconde (2,0 pour les lignes chiffrées) : 30 s ≈ 69 mots, 60 s ≈ 138, 90 s ≈ 207.
- Un seul tableau de timings alimente coupes **et** sous-titres.

## Patterns / Code
1. **Idée centrale** en une phrase répétable ; **une** analogie tirée du monde du spectateur.
2. **Script en quatre temps** : problème ~20 %, solution ~15 %, comment ~45 % (1 à 3 étapes, une scène chacune), bénéfice + CTA ~20 %. Compter les mots contre le budget.
3. **Découper en scènes** : durée = `mots / 2,3 + 0,4 s` ; minimum 1,0 s sans voix.
4. **Figer la feuille de style** avant la scène 2 : typo, couleur = sens, entrée `cubic-bezier(.22,1,.36,1)` 0,4 s, transition 0,25-0,4 s.
5. **Enregistrer ou synthétiser la voix**, mesurer les durées réelles et **corriger le tableau** (voir [[Motion Video Director - Voix off ElevenLabs]]).
6. **Construire les scènes** : diagrammes dans l'ordre nœuds → arêtes → libellés → surbrillance ([[iArt - Explainer - Whiteboard et tracés]], [[iArt - Explainer - Isométrique 2.5D]] selon le style) ; chiffres avec [[iArt - Data - Charts animés et bar chart race]].
7. **Sous-titres** depuis le même tableau : ≤ 2 lignes, ≤ 42 caractères, ≥ 1,0 s.
8. **Vérifier** : une image fixe par scène au moment de l'action (`npx remotion still … --frame=N --props=…` avec les props réellement livrés), planche contact, puis seulement le rendu complet et la sonde du MP4 ([[iArt - Boucle deliver-and-verify]]).
9. **Exporter** les formats demandés ([[Pipeline - Export final multi-formats avec FFmpeg]]).

## Pièges à éviter
- Construire les scènes avant d'avoir verrouillé le script : couper une phrase coûte moins qu'une scène.
- Ouvrir sur le logo.
- Garder les durées estimées après l'enregistrement de la voix.

## Liens
[[Explainer - Du brief au MP4]] · [[Général - Brief à rendu motion design]] · [[Storytelling et structure d'une vidéo motion]] · [[Remotion - Captions et sous-titres]] · [[iArt - Freelance - Brief, devis et révisions]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Mots → secondes → scènes → feuille de style → voix mesurée → images → stills → rendu. Le tableau de timings est la seule source pour les coupes et les sous-titres.
