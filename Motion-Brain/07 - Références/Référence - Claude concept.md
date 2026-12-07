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

## UI design — anatomie des composants
> Méthode : les 390 images extraites en PNG à la résolution native avec ffmpeg (dossier de travail supprimé après mesure ; les recadrages annotés restent dans `claude/ui/`), mesures au pixel sur la source 1024x576 puis converties en **référence 1920x1080 (facteur 1,875)**. Sauf mention contraire, les valeurs sont en px à 1920x1080. Couleurs relevées avec PIL (moyenne d'un carré de 3 à 5 px). Numéros d'image = image native à 30 fps.

### Inventaire
| Composant (image de référence) | Taille et place | Forme, fond, bord, ombre | Intérieur | Simplifié par rapport au vrai produit | États montrés |
|---|---|---|---|---|---|
| **Logo** (30) | Étoile ~280 de diamètre, mot en serif ~110 px (estimé), groupe centré | Étoile corail, mot blanc cassé, halo doux de la couleur du fond | – | – | Étoile de profil → face ; blanc → corail |
| **Puces de mode** (60) | Rangée de 5, **1545 de large = 80 % de l'image**, centrée, y 465 à 606. Hauteur 141 ; largeurs mesurées : `Write` 285, `Code` 261, `Life Stuff` 338 ; espacement 19 | Rayon 30. **Contour clair 4 à 5 px** `#FAC9C0` (blanc rosé) avec halo de ~10 px de la même teinte. Fond : noir ~35 % (estimé : l'intérieur de `Write` est `#653D36` là où le fond voisin est `#9F5D3C`). Pas d'ombre | Marge gauche 39 ; icône 52 ; écart icône-texte ~32 ; texte 52 px medium, blanc cassé | Les vraies puces de Claude font ~36 px de haut avec un texte de 14 px, sur fond clair. Ici 4 fois plus hautes, sans le champ au-dessus, sans titre d'accueil | Morph depuis une pastille pleine, repos. **Aucun état de survol** : la puce `Code` ne change pas sous le curseur |
| **Curseur** (66) | Main pointeur ~84 x 94 (estimé), posée sur le bas de `Code` | Blanche, contour noir, style système | – | 2 à 3 fois la taille réelle | Entrée floue, posée 16 images ; pas de clic visible |
| **Saisie en très gros plan** (96) | Texte **112 px** (hauteur de capitale 81, soit 7,5 % de la hauteur d'image), départ à x 467 ; `+` de 124 de large (trait 9) à gauche en bas | Le champ est noir sur noir : on ne voit que le texte, le `+` et un liseré orange sur le bord haut (y 343) | 1 ligne | Aucun cadre lisible : le champ n'existe que par son contenu | Saisie, texte orange → blanc |
| **Champ de prompt complet** (128) | **1558 x 409, soit 81 % de la largeur et 38 % de la hauteur** ; coin haut-gauche (186, 346) | Rayon 68. Aplat noir `#000000` posé sur l'onde orange (`#914104` à `#B25005`) : c'est le fond qui dessine la forme. **Pas de bordure, pas d'ombre** ; un halo orange très faible sur l'arête basse | Marges : gauche 77, haut 66, droite 83. Texte 60 px semi-gras blanc, 1 ligne. Rangée basse centrée à 82 du bas : `+` 66 ; `Sonnet 5` 45 px avec chevron ; micro ~56 de haut ; onde sonore 60 de large ; écarts 82 / 45 / 56 | Fidèle au vrai champ (mêmes 5 éléments, même ordre) mais sans texte d'aide, sans bouton de recherche ni de style, et 2,5 fois plus gros | Vide (jamais montré), saisie, plein |
| **Bouton envoyer** (128) | 65 x 60 ; en gros plan (234) 96 x 90 | Rayon 8 (12 en gros plan). Aplat `#EF4502`. Pas d'ombre | Flèche ↑ blanche fine | – | Repos uniquement : il n'est jamais pressé, c'est la caméra qui « valide » |
| **Mur de code** (152) | Colonne ~900 de large, centrée ; lignes de 32 px, pas de ligne 41 | Texte blanc avec lueur, **centré** et en police sans-serif (pas une police mono) ; mots clés vert `#12FF00`, rouge-rose `#FF3355`, bleu `#4455FF` (teintes estimées, compressé) ; bords de colonne flous (profondeur de champ) | ~20 lignes visibles | Du code décoratif : centré et sans indentation, il ne compilerait pas | Écriture ligne à ligne, filé vertical |
| **Carte du site généré** (186) | **1298 x 969, soit 68 % de la largeur et 90 % de la hauteur** (rapport 1,34) ; bord gauche à x 261 | Rayon 47. Dégradé : haut-gauche `#2B1300`, centre `#854104`, bas-gauche `#B74A05`, bas-droite `#CC7F05`. **Bordure lumineuse ~4 px** `#F5BC32`. Halo extérieur de la couleur de la carte, ~95 px de portée (`#923B00` à 11 px du bord, `#331602` à 90 px) | Marge 58. Logo rond 120 (bleu nuit `#212F46`, étoile argent). Menu 4 entrées, 45 px, écart ~62. Titre 2 lignes **103 px** (capitale 75), interligne 135, medium, blanc. Bouton `Price` 180 x 69, rayon 11, blanc `#FDFEFF`, texte noir 45 px semi-gras, à 84 du bas | Un site entier = logo + 4 liens + 1 titre + 1 bouton. Aucune image, aucune section | Version orange, version bleue (dégradé `#00012A` → `#042D7D` → `#0312AD`, lueur `#051FC9` à gauche) |
| **Second champ** (234) | Même composant, vu à x1,48 : texte 86 px, bouton 96 x 90 | Idem ; son arête haute porte un filet orange, et l'arête basse de la carte au-dessus un filet jaune `#F0A800` | – | – | Saisie, lecture, sortie |
| **Signature** (342) | Étoile 193 de diamètre ; `Built with Claude.` en serif gras ~75 px (estimé), 624 de large, centré, ~75 sous l'étoile | Étoile corail avec halo ; texte blanc avec légère lueur | – | – | Lettres qui tombent, tenue, étirement |

### Système de mise en page
- **Tout est centré et très gros** : puces 80 % de la largeur, champ 81 %, carte 68 % de la largeur mais 90 % de la hauteur. Les marges de sécurité sont de 5 à 10 % seulement.
- **Grossissement** : dans le produit, le champ fait ~670 px sur un écran de 1440 (46 %) avec un texte de 16 px. Ici 81 % de la largeur et 60 px de texte, soit x3,4 sur le texte à largeur d'écran égale. En très gros plan : 112 px, soit x6.
- **Page verticale** : champ 1, code, carte, champ 2 sont empilés dans une seule page beaucoup plus haute que l'image ; on n'en voit jamais plus d'un et demi à la fois.
- **Vide** : le fond est noir à plus de 50 % dans tous les plans après le logo. L'UI est noire elle aussi : ce sont le texte, les contours et les lueurs qui dessinent les formes.

### Échelle typographique (px à 1920)
| Rôle | Taille | Graisse |
|---|---|---|
| Saisie en très gros plan | 112 | semi-gras, sans-serif |
| Logo | ~110 (estimé) | gras, serif |
| Titre de la carte | 103 | medium |
| Saisie du second champ (gros plan) | 86 | semi-gras |
| Signature | ~75 (estimé) | gras, serif |
| Texte du champ complet | 60 | semi-gras |
| Puces | 52 | medium |
| Menu du site, `Sonnet 5`, bouton `Price` | 45 | regular à semi-gras |
| Code | 32 | regular |
Deux familles : une serif pour la marque (logo et signature uniquement), une sans-serif pour tout le reste.

### Jetons de couleur
| Jeton | Valeur |
|---|---|
| Fond | `#000000` |
| Surface (champ) | `#000000` |
| Lumière de fond, acte orange | `#F5AC39`, `#DE7824`, `#B25005`, `#914104` |
| Lumière de fond, acte bleu | `#051FC9`, `#0647AB`, `#021152` |
| Contour néon | `#FAC9C0` + halo |
| Bordure de carte | `#F5BC32` (orange), bleu clair pour la version bleue (non relevé au pixel) |
| Texte principal | `#FFFFFF` |
| Texte en cours de frappe | `#EA5E11` (moyenne relevée `#EA6111` en gros plan, `#EA4D0D` en vue large) |
| Accent / action | `#EF4502` |
| Bouton sur carte | fond `#FDFEFF`, texte noir |
| Code | vert `#12FF00`, rouge `#FF3355`, bleu `#4455FF` (estimés) |

### Profondeur
- **Lumière plutôt qu'ombre** : aucune ombre portée. Chaque objet a soit un contour lumineux (puces, carte), soit une lueur derrière lui (champ, carte).
- **3D réelle sur la carte** : à l'arrivée, le bouton `Price` est mesuré à 87 % de sa largeur finale (image 167), 98 % à l'image 186, 100 % à 192, soit une rotation Y d'environ 29° → 11° → 0° (estimé par le raccourci). À l'image 186 le bord droit de la carte est 2,7 % plus court que le gauche.
- **Profondeur de champ** : le code derrière la carte est flou, la carte nette.
- **Flou de mouvement directionnel** sur tous les déplacements de caméra.

## UI animation — comment chaque composant bouge
Positions en px à 1920 (source x 1,875), durées en images à 30 fps.

| Composant | Propriétés animées | Durée | Décalage | Easing reproduisant l'espacement mesuré | Effets secondaires |
|---|---|---|---|---|---|
| **Morph logo → puces** | Image 36 : le logo se floute. 37 : une **pastille blanche pleine** de la taille d'une puce apparaît d'un coup entre l'étoile et le mot. 38 : le mot `Write` y apparaît, le remplissage tombe à ~70 %. 39–41 : remplissage → 0, il ne reste que le contour ; le logo a disparu. 42–45 : les 4 autres puces sortent de derrière la puce centrale avec un flou horizontal très fort. 46 : les 5 sont là mais se chevauchent. 48 : séparées. 51 : en place | 15 (36–51) | aucun : les 4 puces partent ensemble, symétriquement | écartement expo-out sur 6 images, puis 3 images de pose : `Easing.bezier(0.16, 1, 0.3, 1)` sur 9 | puis la rangée dérive vers la gauche à ~1 px/image jusqu'à la coupe |
| Curseur | entre par le bas, flou à l'image 62, posé à 66 ; reste 16 images sans bouger | 4 + 16 | – | expo-out | pas de clic, pas de changement d'état de la puce : coupe franche à l'image 82 |
| **Saisie bicolore** | Ce n'est pas « le mot en cours » qui est orange : c'est une **traîne de ~5 caractères** derrière le curseur. Chaque caractère naît orange `#EA5E11` et vire au blanc en passant par un rose pâle. Mesure : à l'image 96 le texte va de x 250 à 559 (source) et l'orange de 412 à 559 ; à 104, texte jusqu'à 717, orange à partir de 608. Après le dernier caractère, la traîne finit de se résorber (orange restant : 40 px source à l'image 128, 0 à 131) | 43 caractères en 46 images (84–129) | – | ~0,9 caractère/image, par paquets de 1 à 2 | pas de curseur de saisie visible |
| **Punch-out en cours de saisie** | Le dézoom x1,87 se fait en **1 image** (109 → 110, hauteur de ligne 53 → 28 px source). Puis glissement doux : bord gauche du texte **411, 405, 398, 386, 373, 360, 345, 330, 317, 306, 296, 289, 283, 278, 274, 272, 268, 266, 264** (110–128), soit 146 px vers la gauche et 17 px vers le haut | 1 + 18 | – | coupe, puis ease-in-out doux : `Easing.bezier(0.45, 0, 0.3, 1)` (vitesse 6, 8, 11, 13, 13, 15, 15, 13, 11, 9, 8, 6, 6, 4, 2 px/image) | la saisie continue sans interruption |
| Descente vers le code | le champ sort par le haut : y du texte 411, 409, 403, 394, 381, 360 (128–133) | ~21 | – | expo-in puis flou de mouvement vertical | le code s'écrit ligne par ligne pendant la descente |
| **Carte : entrée** | `translateX` depuis la droite + rotation Y. Distance du bouton `Price` à sa position de repos : **971, 773, 654, 579, 514, 450, 319, 257, 221, 195, 174, 158, 141, 126, 111, 94, 79, 64, 53, 41, 34, 28, 23, 19, 15, 11** (159–184) | ~30 | – | deux temps : 7 images rapides (flou fort) puis longue glisse (reste x0,85 par image) : `Easing.bezier(0.12, 0.8, 0.25, 1)` sur 30 | rotation Y ~29° → 0° sur les mêmes 30 images ; lueur orange qui suit la carte |
| Descente vers le 2e champ | `translateY` de la page : 844 px en 34 images (186–220), avec échelle 1 → 1,55. Position y du bouton `Price` : 844, 840, 834, 829, 821, 814, 806, 795, 784, 771, 754, 735, 713, 684, 647, 600, 536, 463, 398, 351, 315, 283, 257, 229, 201, 171, 141, 111, 84, 60, 41, 24, 15, 8, 0 | 34 | – | ease-in-out asymétrique : 16 images d'élan, pic de 73 px/image aux images 202–203, palier à ~30 px/image, pose en 6 images : `Easing.bezier(0.6, 0, 0.3, 1)` | la saisie du 2e champ démarre à l'image 202, en plein mouvement |
| **Travelling vers le bouton envoyer** | `translateX` de 356 px en 28 images (220–248). Vitesse en px/image : 8, 8, 8, 8, 11, 9, 13, 11, 15, 15, 19, 21, 23, 24, **26**, 26, 23, 19, 17, 13, 11, 8, 8, 4 | 28 | – | ease-in-out symétrique, pic au milieu (image 235) : `Easing.inOut(Easing.sin)` | flou horizontal léger sur le texte ; aucun curseur, aucun clic |
| Remontée + changement de couleur | `translateY` 638 px en 30 images (250–280), échelle 1,55 → 1. Vitesse : 17, 19, 21, 24, 24, 28, 30, 34, 38, 41, 43, **45**, 45, 39, 34, 28, 24, 19, 15, 13, 11, 11, 8, 8, 6, 4 px/image. La carte passe d'orange à bleu entre les images **254 et 258** (relevé au même point : `#291203`, `#271108`, `#170D21`, `#080939`, `#09074C`) | 30 ; 4 à 5 pour la couleur | – | `Easing.inOut(Easing.sin)` ; couleur : fondu linéaire | la lueur de fond change en même temps ; le changement a lieu quand la carte est encore à moitié hors champ |
| Carte : sortie | `translateY` vers le haut : 0, −2, −6, −9, −15, −23, −28, −38, −47, −58, −73, −86, −105, −128, −152, −184, −227 (283–299) | 17 | – | expo-in (x1,2 par image) : `Easing.bezier(0.5, 0, 0.9, 0.3)` | flou vertical sur les 3 dernières images |
| Étoile finale | monte du bas avec flou (304–308), puis dérive lente vers le haut pendant toute la tenue (~2 px/image) | 5 | – | expo-out | halo |
| Lettres de la signature | chaque lettre tombe le long d'un arc avec rotation (~15° → 0, estimé) | 4 à 5 par lettre | 1,5 | ease-out sans rebond | – |
| Sortie de la signature | `scaleY` 1 → ~3 + flou vertical + descente | 3 (348–350) | – | ease-in | – |

**Caméra et UI** : un seul conteneur porte la page ; la caméra ne s'arrête jamais complètement. Aucun clic n'est montré dans toute la vidéo : la validation est toujours un mouvement de caméra (coupe après le curseur, descente après la 1re phrase, remontée après la 2e).

## Reconstruire ces composants (React/Remotion)
Valeurs pour une composition 1920x1080, 30 fps.

```tsx
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// --- Puce néon -----------------------------------------------------------
type NeonChipProps = {icon: React.ReactNode; label: string; fill?: number /* 0..1, 1 = pastille pleine */};
const neonChip = (fill = 0): React.CSSProperties => ({
  height: 141, padding: '0 39px', borderRadius: 30, gap: 32,
  border: '4px solid #FAC9C0',
  boxShadow: '0 0 10px #FAC9C0, inset 0 0 10px rgba(250,201,192,0.5)',
  background: `rgba(255,255,255,${fill})`,           // sinon rgba(0,0,0,0.35)
  fontSize: 52, fontWeight: 500, color: '#fff', display: 'flex', alignItems: 'center',
});
// morph : pastille pleine (1 image), remplissage 1 → 0 en 4 images, puis écartement
const fill = interpolate(f, [1, 5], [1, 0], clamp);
const spread = interpolate(f, [6, 15], [0, 1], {...clamp, easing: EXPO});
// puce i (−2..2) : translateX(i * 304 * spread), filter: blur(${(1 - spread) * 24}px)

// --- Champ de prompt -----------------------------------------------------
type PromptProps = {text: string; typed: number; model: string};
const prompt: React.CSSProperties = {
  width: 1558, height: 409, borderRadius: 68, background: '#000',
  padding: '66px 83px 0 77px', fontSize: 60, fontWeight: 600, color: '#fff',
};
const sendButton: React.CSSProperties = {width: 65, height: 60, borderRadius: 8, background: '#EF4502'};
// saisie avec traîne orange de 5 caractères
const typed = Math.floor(interpolate(f, [0, 46], [0, 43], clamp));
const charColor = (i: number) => interpolateColors(typed - i, [0, 4, 7], ['#EA5E11', '#EA5E11', '#FFFFFF']);
// punch-out : 1 image, puis glissement
const cam = f < 25 ? 1.87 : 1;
const slideX = interpolate(f, [25, 43], [146, 0], {...clamp, easing: Easing.bezier(0.45, 0, 0.3, 1)});

// --- Carte 3D ------------------------------------------------------------
type SiteCardProps = {theme: 'orange' | 'blue'; title: string[]; links: string[]};
const siteCard: React.CSSProperties = {
  width: 1298, height: 969, borderRadius: 47, padding: 58,
  background: 'linear-gradient(160deg,#2B1300 0%,#854104 50%,#CC7F05 100%)',
  border: '4px solid #F5BC32',
  boxShadow: '0 0 95px 10px rgba(146,59,0,0.9)',
};
const cardIn = interpolate(f, [0, 30], [0, 1], {...clamp, easing: Easing.bezier(0.12, 0.8, 0.25, 1)});
// transform: `perspective(2400px) translateX(${(1 - cardIn) * 971}px) rotateY(${(1 - cardIn) * -29}deg)`
const pageY = interpolate(f, [27, 61], [0, -844], {...clamp, easing: Easing.bezier(0.6, 0, 0.3, 1)});
const pageScale = interpolate(f, [27, 61], [1, 1.55], {...clamp, easing: Easing.bezier(0.6, 0, 0.3, 1)});
const panX = interpolate(f, [61, 89], [0, -356], {...clamp, easing: Easing.inOut(Easing.sin)});
const back = interpolate(f, [91, 121], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
const theme = interpolate(f, [95, 99], [0, 1], clamp);       // fondu orange → bleu, carte encore hors champ
const cardOut = interpolate(f, [124, 140], [0, -1100], {...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.3)});
```

### Règles de design UI pour la vidéo
1. **UI noire sur fond noir : c'est la lumière qui dessine.** Contour de 4 px + halo de 10 px pour les petits éléments, bordure de 4 px + halo de 95 px pour la carte. Aucune ombre.
2. **Remplir l'image** : 80 % de la largeur pour une rangée de puces ou un champ, 90 % de la hauteur pour la carte de résultat.
3. **Texte tapé à 60 px, puis 112 px en gros plan.** Si le spectateur doit lire la phrase, elle fait au moins 4 % de la hauteur d'image en hauteur de capitale.
4. **Garder les vrais éléments du produit, mais 5 seulement** (`+`, modèle, micro, onde, envoyer) : le champ reste reconnaissable en un coup d'œil.
5. **La saisie laisse une traîne d'accent de 5 caractères** qui vire au blanc : l'œil suit le point d'écriture sans curseur.
6. **Jamais de clic.** Le bouton envoyer n'est pas pressé ; la caméra va jusqu'à lui (356 px en 28 images) puis repart, et le résultat a déjà changé.
7. **Un site généré = 1 logo, 4 liens, 1 titre de 103 px, 1 bouton.** La retouche change une seule variable (le dégradé) en 4 à 5 images.
8. **Le dézoom se coupe, le reste glisse** : changement d'échelle en 1 image, suivi de 18 images de glissement doux pour l'absorber.

## Voir aussi
[[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Transitions]] · [[Remotion]] · [[Synthèse des références]]
