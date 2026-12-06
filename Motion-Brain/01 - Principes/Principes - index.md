---
type: principe
source: multi
url:
licence: notes originales
tags: [principe, index, moc]
---
# Principes — index

> Point d'entrée de la théorie du motion design du vault : consolidé à partir de LottieFiles, Motion Video Director (mattypark), claude-motion (whaleyxbt), iArt et Pixel Plays, complété (marqué « complément ») là où les sources se taisaient.

## Quand l'utiliser
Avant un projet (brief, style board), pendant (choisir une durée, une courbe), après (diagnostiquer pourquoi ça ne marche pas).

## Règles clés — parcours conseillé
| Étape | Note | Question à laquelle elle répond |
|---|---|---|
| 1 | [[Storytelling et structure d'une vidéo motion]] | Qu'est-ce qu'on raconte, en combien de secondes ? |
| 2 | [[Composition et hiérarchie]] | Où regarde le spectateur ? |
| 3 | [[Couleur et contraste]] | Quelle palette, quel accent ? |
| 4 | [[Typographie animée]] | Quelles polices, quelles tailles ? |
| 5 | [[Kinetic typography]] | Comment le texte bouge-t-il ? |
| 6 | [[12 principes de l'animation]] | Pourquoi ça paraît vivant ? |
| 7 | [[Timing et durées]] | Combien de ms / frames ? |
| 8 | [[Easing]] | Quelle courbe, quel spring ? |
| 9 | [[Chorégraphie et stagger]] | Comment bougent-ils ensemble ? |
| 10 | [[Transitions]] | Comment passer d'une scène à l'autre ? |
| 11 | [[Rythme et sync audio]] | Comment caler sur la musique et la voix ? (note d'un autre agent) |
| 12 | [[Accessibilité du mouvement]] | Qui risque d'être exclu ? |
| + | [[Game feel et juice]] | Comment vendre un impact (note d'un autre agent) ? |

## Les 10 règles transversales (consensus des sources)
1. **Émotion et message avant la technique** : on choisit l'intention, puis la personnalité, puis les valeurs.
2. **Jamais de linear** sur ce qui démarre ou s'arrête ; entrée ease-out, sortie ease-in.
3. **Sorties plus courtes que les entrées** (UI ~70 %, vidéo ~50 %).
4. **Un point focal par frame**, un moment héros par vidéo.
5. **Un seul accent de couleur**, qui a un sens.
6. **Temps de lecture** : ≥ 1 s + 0,25 s/mot au-delà de 3 (ou 0,3 s/mot + 0,5 s) ; le texte lu ne bouge pas.
7. **Chevaucher** les scènes, transitions motivées par des objets.
8. **Tout est fonction du temps** (rendu déterministe), toutes les dates dans une timeline unique.
9. **Rien n'est fini sans avoir regardé les images** (planches contact).
10. **Accessibilité** : reduced-motion, contraste, ≤ 3 flashs/s.

## Contradictions entre sources (à connaître)
| Sujet | Version UI (LottieFiles) | Version vidéo (claude-motion / mattypark) |
|---|---|---|
| Durées | 80-600 ms | 0,7-1,25 s d'entrée + tenues |
| Ratio sortie/entrée | 65-75 % | ~50 % |
| Stagger | total < 500 ms | réglé sur la lecture (mots 90 ms, items 200-250 ms) |
| Couche ambiante | « toujours 3 couches » | texture discrète (grain 9 %), sinon sobriété |
| Loudness | — | −14 LUFS (sfx, mattypark) vs −21 LUFS par défaut dans `capture.mjs` des sims |
| Courbes | Material 3 (0.2, 0, 0, 1) | easeOutExpo (0.16, 1, 0.3, 1) |

## Liens
[[Accueil]] · [[After Effects]] · [[Remotion]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[Lottie]] · [[Général - Brief à rendu motion design]]

## 💎 À retenir
Lire d'abord Storytelling → Timing → Easing : ces trois notes règlent 80 % des problèmes de qualité.
