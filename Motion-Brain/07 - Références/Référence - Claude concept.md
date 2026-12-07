---
type: reference
source: vidéo de référence fournie par l'utilisateur
duree: 13.0
format: 1024x576, 30 fps
tags: [reference, motion-design, saas]
---
# Référence - Claude concept

> Concept motion de 13 s pour Claude : « je demande un site, le code défile, le site apparaît en 3D, je demande un fond bleu, il devient bleu ». Méthode de mesure : planches 6 et 15 fps, bandes 30 fps sur trois entrées, `motion.txt`, `cuts.txt`, `audio.json`. Temps en secondes, précision ±0,07 s sauf mention « 30 fps ».

## En bref
- **Ce que ça vend** : la boucle prompt → code → résultat → retouche, en deux demandes d'une phrase.
- **Le ressenti** : sombre, chaud, lumineux. Noir profond, flammes orange floues, contours néon, cartes 3D qui pivotent. Plus cinéma que la référence Lovable.
- **Pourquoi ça marche** : une seule coupe franche en 11,7 s ; la caméra descend d'un objet au suivant comme sur une longue page, et le changement de couleur du site (orange → bleu) se voit instantanément, sans texte d'explication.

## Script
Textes à l'écran, mot pour mot, dans l'ordre :

| t (s) | Texte | Nature |
|---|---|---|
| 0,60–1,23 | `Claude` (étoile + mot en serif) | logo |
| 1,30–2,73 | `Create` · `Write` · `Code` · `Life Stuff` · `Learn` | rangée de 5 puces à icône |
| 2,80–5,00 | `I want a website for my motion design work.` | tapé dans le champ |
| 3,63–5,00 | `+` · `Sonnet 5` · icônes micro, onde, bouton envoyer orange | bas du champ |
| 4,40–6,00 | Code React coloré, illisible en continu ; fragments lus : `import React from 'react'`, `import { motion } from 'framer-motion'`, `<div className="portfolio-container">`, `<motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}`, `Zensu Visuals`, `className="project-grid"`, `{projects.map((project, index) => (` | décor |
| 5,20–10,00 | `Home` `Contact` `About` `FAQ` · `Premium Motion Design` · `Price` | site généré (carte) |
| 6,73–8,90 | `I want a blue background.` | tapé dans le 2e champ |
| 10,43–11,67 | `Built with Claude.` | signature |

Structure narrative :

| Partie | Temps | Durée | Mots par écran |
|---|---|---|---|
| Accroche logo | 0–1,23 | 1,23 s | 1 |
| Choix du mode (Code) | 1,23–2,73 | 1,50 s | 6 (5 puces) |
| Demande 1 | 2,73–4,40 | 1,67 s | 9 |
| L'IA travaille (code) | 4,40–5,20 | 0,80 s | décor, 0 mot à lire |
| Résultat 1 | 5,20–6,60 | 1,40 s | 3 (titre) + 4 (menu) + 1 |
| Demande 2 (retouche) | 6,60–8,47 | 1,87 s | 5 |
| Résultat 2 | 8,47–10,03 | 1,56 s | les mêmes 8 |
| Signature | 10,03–11,73 | 1,70 s | 3 |
| Noir | 11,73–13,00 | 1,27 s | 0 |

Pas de problème, pas de CTA : démonstration pure qui finit sur la marque.

## Découpage plan par plan
Une seule coupe franche (2,73, la seule dans `cuts.txt`). Les autres « plans » sont des étapes d'une caméra continue.

| # | Début | Fin | Durée | À l'écran | Entrée | Sortie | Caméra |
|---|---|---|---|---|---|---|---|
| 1 | 0,00 | 1,23 | 1,23 | Flamme orange plein cadre, puis étoile Claude, puis le mot `Claude` | Étoile : apparaît de profil (écrasée en largeur) à 0,20, pivote face caméra, pleine à 0,40, passe du blanc au corail à 0,53. Lettres révélées gauche→droite 0,60–0,87 pendant que l'étoile glisse à gauche | Le mot devient flou (1,20) | La flamme rétrécit en continu (dézoom du fond de plein cadre à ~40 % de la largeur) |
| 2 | 1,23 | 2,73 | 1,50 | Rangée de 5 puces à contour néon sur la flamme | **Morph** (30 fps) : une pastille blanche naît entre l'étoile et le mot (1,23), devient la puce `Write` (1,30), se centre (1,37), puis les 4 autres puces s'écartent du centre avec flou horizontal (1,40–1,57), net à 1,63 | Coupe franche à 2,73 | Fixe. Curseur main : entre par le bas à droite à 1,93, se pose sur `Code` à 2,13, y reste 0,6 s |
| 3 | 2,73 | 3,63 | 0,90 | Très gros plan du champ noir : le texte tapé et un `+` | Coupe | Dézoom | Fixe. Le mot en cours de frappe est orange, les mots finis passent en blanc |
| 4 | 3,63 | 4,40 | 0,77 | Champ entier (coins arrondis), `Sonnet 5`, micro, onde, bouton orange, sur fond d'onde orange | Dézoom ~x2,2 en 2 à 3 images (pic `motion.txt` à 3,63) | Le champ sort par le haut | Fixe, la saisie se termine à 4,33 |
| 5 | 4,40 | 5,20 | 0,80 | Code coloré qui défile sous le champ | Apparaît ligne par ligne sous le champ, puis flou de mouvement vertical très fort (4,53–5,00) | La carte entre par la droite et le recouvre | Descente continue (énergie de mouvement 13 à 18, la plus haute de la vidéo) |
| 6 | 5,20 | 6,60 | 1,40 | Carte 3D du site, version orange, code derrière | Entre par la droite, pivotée sur l'axe Y avec flou, 12 images (5,20–5,60, 30 fps) | La carte monte | Rotation lente de la carte vers la face (5,60–6,40), légère poussée |
| 7 | 6,60 | 8,47 | 1,87 | Bas de la carte en haut, 2e champ en dessous avec `I want a blue background.` | La caméra descend (6,47–6,73) ; saisie 6,73–7,47 | La caméra remonte | Après la saisie, travelling lent vers la droite jusqu'au bouton envoyer (7,50–8,40) |
| 8 | 8,47 | 10,03 | 1,56 | Même carte, devenue bleue, lueur bleue à gauche | La carte change de couleur pendant la remontée (8,40–8,60) ; le champ sort par le bas, flou | La carte sort par le haut avec flou (9,93–10,07) | Remontée + dézoom (8,47–8,90), tenue avec dérive, point le plus calme à 9,40 |
| 9 | 10,03 | 11,73 | 1,70 | Étoile corail au centre sur noir, puis `Built with Claude.` | Étoile : monte du bas avec flou, 6 images (10,10–10,27, 30 fps). Lettres : tombent une à une le long d'un arc, de 10,43 à 11,20 | Étirement vertical flou, 3 images (11,63–11,73) | Tout dérive lentement vers le haut |
| – | 11,73 | 13,00 | 1,27 | Noir | | | |

## Rythme et vitesse
- **Plans** : 9 en 11,53 s utiles (de 0,20 à 11,73). Moyenne 1,28 s, médiane 1,40 s, plus court 0,77 s, plus long 1,87 s.
- **Changements par tranche** : 4 entre 0 et 5 s, 3 entre 5 et 10 s, 1 après 10 s. La vidéo **ralentit** : elle démarre vite et laisse respirer les résultats.
- **Coupes franches** : 1 sur 8 changements (12 %).
- **Temps de lecture** (net → début de sortie) : logo 0,33 s ; puces 1,10 s ; carte orange 0,90 s ; carte bleue 1,05 s ; signature complète 0,43 s.
- **Tenues** : il n'y a presque jamais d'image fixe. L'énergie de mouvement ne tombe sous 1,0 que de 2,77 à 3,37 (gros plan de saisie) et vers 9,40. Tout dérive en permanence.
- **Durées d'entrée (30 fps)** : morph logo → puces 13 images au total, dont 6 pour l'écartement ; carte 3D 12 images ; étoile finale 6 images ; chaque lettre de la signature 4 à 5 images.
- **Décalages** : lettres de la signature ~1,5 image (17 caractères en ~24 images) ; lettres du logo ~1 à 2 images (estimé à 15 fps).
- **Saisie** : 43 caractères en 1,53 s (≈28 car./s) ; 25 caractères en 0,74 s (≈34 car./s). Environ 1 caractère par image.
- **Musique** : BPM détecté 161,5 (intervalle médian 0,37 s). Le demi-tempo 81 BPM est aussi plausible, je ne peux pas trancher sans écouter.
- **Synchro** : 4 changements sur 8 (50 %) à ±0,1 s d'un temps, 4 sur 8 (50 %) à ±0,1 s d'une attaque, 5 sur 8 (62 %) l'un ou l'autre. Le hasard donne 50 % et 51 % : **aucun calage mesurable** sur la grille. Les attaques arrivent plutôt 0,15 à 0,25 s après le début du mouvement (décalages mesurés : −0,25, −0,16, −0,20, −0,17), ce qui ressemble à un bruitage posé sur l'arrivée du mouvement plutôt que sur son départ.

## Animations et transitions
| Technique | Où | Easing (estimé) | Durée |
|---|---|---|---|
| Logo qui pivote sur l'axe Y (de profil à face) puis change de couleur | 0,20–0,53 | expo-out | 6 images de rotation, 4 de teinte |
| Révélation du mot lettre par lettre pendant que le picto glisse pour lui faire place | 0,60–0,87 | ease-out | 8 images |
| Dézoom continu du fond pendant tout le plan | 0–1,20 | linéaire lent | 36 images |
| **Morph d'un élément en UI** : pastille blanche → une puce → rangée de 5 puces qui s'écartent du centre | 1,23–1,63 | expo-out, flou horizontal | 13 images |
| Curseur main qui entre, se pose, attend (pas de clic visible : c'est la coupe qui « clique ») | 1,93–2,73 | expo-out | 6 images de trajet, 18 de pause |
| Coupe franche vers un très gros plan | 2,73 | coupe | 0 |
| Saisie bicolore : mot en cours en orange, mots validés en blanc | 2,80–4,33 et 6,73–7,47 | linéaire | 1 car./image |
| Dézoom rapide qui révèle l'UI complète en cours de saisie | 3,63 | quasi instantané | 2 à 3 images |
| Descente de caméra avec flou de mouvement vertical (effet longue page) | 4,40–5,10 ; 6,47–6,73 | ease-in-out | 21 et 8 images |
| Code qui s'écrit et défile, traité comme une texture lumineuse | 4,40–6,00 | linéaire | 48 images |
| Carte 3D qui entre de côté en pivotant (rotation Y ~−35° → −8°, estimé) puis se redresse lentement | 5,20–6,40 | expo-out puis linéaire lent | 12 + 24 images |
| Travelling lent qui suit le texte jusqu'au bouton | 7,50–8,40 | linéaire | 27 images |
| Changement d'état sur place : la carte passe d'orange à bleu pendant un mouvement de caméra | 8,40–8,60 | fondu | ~6 images |
| Sortie par le haut avec flou, entrée du suivant par le bas | 9,93–10,27 | ease-in puis expo-out | 4 + 6 images |
| Lettres qui tombent le long d'un arc, une à une | 10,43–11,20 | ease-out, sans rebond | 4 à 5 images par lettre, décalage 1,5 |
| Sortie par étirement vertical flou | 11,63–11,73 | ease-in | 3 images |

## Direction artistique
- **Fond** : noir pur `#000000`. Par-dessus, une forme de flamme ou de ruban, très floue : jaune-orange `#F5AC39` au cœur, orange `#DE7824` sur les bords. Elle devient ensuite une large onde orange sombre (`#A55204`, `#602A04`). Après la retouche : bleu électrique `#0529ED`, `#0647AB`, bleu nuit `#021152`.
- **Typographie** : logo et signature en **serif** grasse (style Tiempos/Copernicus, estimé), blanc cassé. Toute l'UI en sans-serif medium. Titre de la carte ~7 % de la hauteur d'image. Texte tapé en gros plan ~5 % de la hauteur. Casse de phrase partout.
- **UI** : redessinée, simplifiée, fidèle à l'esprit de l'interface réelle (champ noir aux coins très arrondis, sélecteur de modèle, bouton envoyer orange carré arrondi). Puces : rectangle arrondi, contour blanc 2 px avec **halo néon** rose-corail (`#F9BD8B` environ), fond transparent. Carte du site : dégradé, coins arrondis (~20 px), liseré lumineux sur les arêtes, lueur de la même couleur que la carte projetée autour.
- **Profondeur** : vraie perspective sur la carte (rotation Y et X), flou de mouvement directionnel fort sur tous les déplacements, code légèrement flou en arrière-plan (profondeur de champ).
- **Curseur** : main pointeur blanche à contour noir, petite.
- **Glow** : présent sur le logo, les puces, le code, les arêtes de la carte. C'est la signature visuelle de la vidéo.

## Son (inféré)
Je n'ai pas entendu la piste ; tout vient de `audio.json`.
- Tempo estimé 161,5 BPM (ou 81). Temps détectés de 0,16 à 11,59 s.
- Piste peu dense : 34 attaques en 13 s. Trous de plus de 0,5 s entre attaques : 3,32–3,88, 4,55–5,36, 5,36–6,06, 6,06–6,80 (toute la partie code + carte orange est portée par une nappe, sans percussions marquées) et 11,56–12,68 (résonance de fin).
- Coups forts (RMS > 1,5 fois la moyenne) : 0,2–0,3 (apparition de l'étoile), 0,6–0,7 (le mot), 1,3–1,6 (**maximum à 1,4**, le morph en puces), 2,8 (la coupe), 5,7 et 6,1 (carte en place), 6,8–6,9 (descente vers le 2e champ), 7,6, 9,0–9,1 (carte bleue en place), 10,5–10,6 (signature), 11,9–12,0 (un dernier coup sur le noir, après la sortie de l'image).
- Creux : 0,0–0,1, puis 3,2 à 4,1 (le gros plan de saisie est presque silencieux, sans grappes de frappe clavier détectables).
- Du son continue pendant les 1,27 s de noir final (attaque à 12,68) : queue de réverbération probable.

## Recette pour Remotion
Valeurs en images à 30 fps.

1. **Une seule scène longue** : construire la démo comme une page verticale (champ 1, code, carte, champ 2) dans un conteneur, et animer `translateY` + `scale` de ce conteneur. Une seule coupe franche, placée sur le « clic ».
2. **Durée de plan** : 23 à 27 images pour les plans de liaison, 42 à 56 images pour les résultats.
3. **Rien n'est jamais fixe** : ajouter à chaque plan une dérive de 1 à 2 % d'échelle ou 10 à 20 px par seconde, linéaire.
4. **Morph logo → UI** : pastille blanche `scale 0 → 1` en 2 images, fondu vers la puce centrale en 2 images, puis les puces voisines partent du centre avec `translateX` et `blur(10px → 0)` en 6 images, `Easing.bezier(0.16, 1, 0.3, 1)`.
5. **Saisie bicolore** : 1 caractère par image ; le dernier mot en couleur d'accent, repasse en blanc à l'espace suivant.
6. **Punch-out en cours de saisie** : démarrer le plan à `scale 2.2` sur le texte, repasser à 1 en 3 images quand ~50 % de la phrase est tapée (ici à 0,90 s sur 1,53 s).
7. **Descente de page** : `translateY` de 1 hauteur d'écran en 21 images, `Easing.bezier(0.65, 0, 0.35, 1)`, avec flou de mouvement vertical (`<CameraMotionBlur shutterAngle={270}>` ou `blur` directionnel de 20 à 30 px au milieu du trajet).
8. **Code comme texture** : 15 à 25 lignes en police mono, couleurs syntaxiques saturées (vert, rouge, bleu, blanc), `text-shadow` lumineux, apparition ligne par ligne toutes les 1 à 2 images, jamais tenu assez longtemps pour être lu.
9. **Carte 3D** : `perspective: 1200px` ; entrée `translateX(60 % → 0)` + `rotateY(-35deg → -8deg)` en 12 images expo-out, puis `rotateY(-8deg → 0)` linéaire sur 24 images. `box-shadow: 0 0 60px <couleur de la carte>` et bordure 1 px à 40 % d'opacité.
10. **Retouche visible** : changer une seule propriété très lisible (couleur de fond) en 6 images, pendant un mouvement de caméra, et changer aussi la lueur du fond de scène.
11. **Signature** : lettres une à une, chacune `translate(12px, 18px) → 0` + rotation 15° → 0 en 5 images, décalage 1,5 image, tenue 12 images, sortie `scaleY(1 → 3)` + `blur(20px)` en 3 images.
12. **Fin** : 30 à 38 images de noir avec la queue du son.
13. **Glow** : `filter: drop-shadow(0 0 8px accent) drop-shadow(0 0 24px accent)` sur logo, puces et code.

Scènes types pour Builblox :

| Scène | Durée | Recette |
|---|---|---|
| Logo sur fond lumineux | 36 images | Fond flou qui rétrécit, picto en rotation Y 6 images, mot révélé 8 images |
| Choix du mode | 45 images | Morph du logo en puces (Obby, Tycoon, Simulator, RPG, Horror), curseur sur l'une, coupe |
| Champ de prompt | 50 images | Gros plan de saisie bicolore (« I want a zombie tycoon with a boss. »), punch-out à mi-phrase |
| Le jeu se construit | 24 images | Descente de page sur du Luau coloré et lumineux à la place du React |
| Jeu généré | 42 images | Carte 3D qui entre de côté avec une capture du jeu, se redresse |
| Retouche | 56 + 47 images | Descente vers un 2e champ (« Make it night time. »), remontée, la carte a changé d'ambiance |
| Catalogue TrackBlox, miniatures, modèles 3D | 42 images chacun | Même carte 3D, contenu différent ; garder un seul objet par plan |
| Signature / CTA | 50 images | Picto + « Built with Builblox. » en lettres tombantes, puis URL (absente de la référence) |

💎 À retenir : la preuve tient en un changement de couleur. Choisir pour Builblox une retouche aussi lisible à l'œil (jour → nuit, herbe → lave), pas un réglage subtil.

## Voir aussi
[[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Transitions]] · [[Remotion]] · [[Synthèse des références]]
