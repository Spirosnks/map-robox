---
type: reference
source: vidéo de référence fournie par l'utilisateur
duree: 13.57
format: 1024x576, 30 fps
tags: [reference, motion-design, saas]
---
# Référence - Lovable concept

> Concept motion de 13,6 s pour Lovable (builder d'apps par prompt). Un seul fil : « tu tapes une phrase, l'IA construit, tu demandes une retouche ». Méthode de mesure : planches 6 et 15 fps, bandes 30 fps sur les entrées, `motion.txt`, `cuts.txt`, `audio.json`. Les temps sont en secondes, précision ±1 image à 15 fps (±0,07 s) sauf mention « 30 fps ».

## En bref
- **Ce que ça vend** : un outil où une phrase tapée dans un champ devient un site (hero + section Features), puis se corrige avec une seconde phrase (« Make it more premium »).
- **Le ressenti** : doux et premium. Fond dégradé flou qui respire, UI en verre dépoli, caméra qui zoome et dézoome sans jamais couper pendant 8,8 s, puis rupture nette sur fond blanc.
- **Pourquoi ça marche** : un seul objet à regarder par plan (2 à 6 mots), la caméra fait le montage à la place des coupes, et la structure reproduit le vrai parcours produit (prompt → attente → résultat → itération → slogan).

## Script
Textes à l'écran, mot pour mot, dans l'ordre :

| t (s) | Texte | Nature |
|---|---|---|
| 0,33–1,10 | `Lovable` (logo cœur + mot) | logo |
| 1,27–3,10 | `What do you want to build ?` | titre au-dessus du champ |
| 1,60–3,10 | `A modern SaaS for creators` | tapé dans le champ |
| 1,60–2,03 | `Web App` · `Mobile app` · `Landing page` · `Dashboard` | puces sous le champ |
| 3,47–4,33 | `Thinking..` | sous l'orbe |
| 3,60–4,33 | `Lovable is assembling your project` | sous-ligne grise |
| 4,40–5,60 | `Understanding your idea` / `Planning the structure` / `Generating the design` / `Setting up the code` / `Almost there...` | liste d'étapes |
| 5,73–7,20 | `Lovable` (petit logo) · `Turn your ideas into income` · `The all in one platform for creators.` · `Get started →` · `Watch demo` | site généré (hero) |
| 7,30–8,70 | `Features` · `Create / Build with AI` · `Launch / Go live in seconds` · `Grow / Get users, fast` (3e carte coupée par le bord, lecture incertaine) | site généré (section) |
| 8,80–9,63 | `Not quite there yet?` | carton blanc |
| 9,73–10,67 | `Just ask Lovable` | carton blanc |
| 10,73–12,50 | `Make it more premium` | tapé dans le champ sombre |
| 11,67–12,50 | `I've updated the design with a more premium direction. I refined the typography, spacing, colors, buttons and card styling to make the whole experience feel cleaner, sharper and more polished.` | réponse de l'IA, en flux |
| 12,60–13,37 | `From idea to product.` | slogan final |

Structure narrative réelle (pas de « problème » au début, c'est une démo) :

| Partie | Temps | Durée | Mots par écran |
|---|---|---|---|
| Accroche logo | 0–1,13 | 1,13 s | 1 |
| Prompt (la demande) | 1,13–3,40 | 2,27 s | 6 (titre) + 5 (saisie) + 4 puces |
| Attente / l'IA travaille | 3,40–5,60 | 2,20 s | 1 puis 3 à 4 par ligne, 5 lignes |
| Résultat (preuve) | 5,60–8,77 | 3,17 s | 5 (titre hero) + 7 ; puis 1 + 3 cartes de 2 à 4 mots |
| Objection + réponse | 8,77–10,70 | 1,93 s | 4, puis 3 |
| Itération (2e prompt) | 10,70–12,53 | 1,83 s | 4, puis 30 mots (non destinés à être lus) |
| Slogan | 12,53–13,40 | 0,87 s | 4 |

Pas de CTA, pas d'URL, pas de prix : c'est un concept, il finit sur le slogan.

## Découpage plan par plan
« Plan » = un cadrage tenu. Seules 3 coupes franches existent (8,77 ; 10,70 ; 13,40, confirmées par `cuts.txt`), tout le reste est une caméra continue.

| # | Début | Fin | Durée | À l'écran | Entrée | Sortie | Caméra |
|---|---|---|---|---|---|---|---|
| 1 | 0,00 | 1,13 | 1,13 | Fond dégradé seul (2 images), puis cœur, puis `Lovable` | Cœur : échelle + flou, 4 images (0,07–0,17). Lettres une par une venant de la droite avec flou horizontal, de 0,33 à 0,73 | Cœur disparaît (1,07–1,10), le mot bascule vers le bas en perspective et sort par le bas | Légère poussée avant continue (le logo grossit d'environ 5 %, estimé) |
| 2 | 1,13 | 2,03 | 0,90 | Champ de prompt, titre, 4 puces | Le champ descend du haut pendant que le logo sort : passage de relais vertical. Titre révélé lettre par lettre (1,27–2,00), puces en cascade (1,60–1,87) | Zoom avant dans le champ | Fixe puis zoom |
| 3 | 2,03 | 3,10 | 1,07 | Gros plan du champ, `A modern SaaS for creators`, flèche → | Zoom avant brutal (~x2,7, 2 images, 2,03–2,10) pendant que la saisie continue | Clic : le champ s'efface en 1 image | Travelling latéral vers la droite (2,60–3,10) qui suit le texte puis la flèche ; le curseur main entre par le bas à 2,73 et atteint la flèche à 2,87 |
| 4 | 3,10 | 3,40 | 0,30 | La flèche seule, devenue ↑ | Reste du plan 3 (la flèche survit au champ) | Fondu en 1 image | La flèche glisse au centre |
| 5 | 3,40 | 4,33 | 0,93 | Orbe (anneau néon bleu en haut, orange en bas), `Thinking..`, sous-ligne | Apparition en 1 à 2 images à l'endroit où était la flèche ; texte tapé (3,47–3,80) | Fondu rapide (2 images) | Fixe ; l'anneau ondule en continu |
| 6 | 4,33 | 5,60 | 1,27 | Liste de 5 étapes en barres de verre | Barres en cascade, la 1re en très gros plan | Fondu au noir, 3 images (5,60–5,70) | Dézoom ~x2,2 pendant la cascade (pic 4,70–4,83), puis tenue 5,07–5,57 |
| 7 | 5,60 | 6,43 | 0,83 | Maquette du site sur fond noir : barre latérale grise, logo, titre hero, 2 boutons | Arrive minuscule au centre et grossit (5,70–5,90, ~6 images) | Poussée avant | Tenue quasi immobile 5,93–6,33 (énergie de mouvement < 0,5) |
| 8 | 6,43 | 7,20 | 0,77 | Hero seul sur le fond dégradé | Poussée avant ~x1,6 en 6 images (6,40–6,60) : la barre latérale sort à gauche, le noir se dissout dans le dégradé | Défilement vertical vers le haut avec flou | Fixe 6,60–7,10 |
| 9 | 7,20 | 8,77 | 1,57 | `Features` + 3 cartes en verre | Les cartes montent du bas en cascade gauche→droite (7,23–7,47), titre en dernier | Assombrissement 2 images puis coupe franche | Dérive lente (énergie ~0,5), plan le plus long |
| 10 | 8,77 | 9,63 | 0,86 | Blanc pur, `Not quite there yet?` petit, gris foncé | Balayage de lettres gauche→droite, 0,80→1,20 après coupe (≈12 images) | Flou horizontal, 2 images | Fixe |
| 11 | 9,63 | 10,70 | 1,07 | `Just ask Lovable` | Même balayage (9,73–10,20) ; `Lovable` plus contrasté | Halo magenta qui monte du bas (1 image) puis coupe | Fixe |
| 12 | 10,70 | 11,23 | 0,53 | Fond noir, lueur magenta/orange en bas, champ sombre, saisie | Coupe franche | Zoom avant | Fixe |
| 13 | 11,23 | 11,87 | 0,64 | Gros plan du champ, `Make it more premium` | Zoom avant ~x3 en 2 images (pic `motion.txt` à 11,23) | Dézoom | Fixe, la saisie se termine à ~11,60 |
| 14 | 11,87 | 12,53 | 0,66 | Champ + réponse sur 5 lignes | Dézoom ~x3 en ~9 images (11,70–12,00) pendant que la réponse s'écrit | Filé horizontal vers la gauche, 2 à 3 images (pic à 12,53) | Fixe |
| 15 | 12,53 | 13,40 | 0,87 | `From idea to product.` sur noir, taches bleue, orange, magenta | Balayage de lettres (12,60–12,93) | Fondu au noir en 2 images (13,33–13,40) | Fixe |
| – | 13,40 | 13,57 | 0,17 | Noir | | | |

## Rythme et vitesse
- **Plans** : 15 en 13,33 s utiles. Moyenne 0,89 s, médiane 0,87 s, plus court 0,30 s (plan 4), plus long 1,57 s (Features).
- **Changements par tranche** : 5 entre 0 et 5 s, 5 entre 5 et 10 s, 4 entre 10 et 13,4 s (soit 11,8 par 10 s sur la fin). Rythme constant, pas d'accélération nette ; seuls les plans 12 à 14 sont plus courts (0,53 à 0,66 s).
- **Coupes franches** : 3 seulement sur 14 changements (21 %). Les 11 autres sont des mouvements de caméra ou des morphs.
- **Temps de lecture** (texte complet et net → début de sortie) : logo 0,34 s ; `Not quite there yet?` 0,40 s ; `Just ask Lovable` 0,40 s ; slogan 0,40 s ; liste d'étapes 0,50 s ; Features 1,17 s. Règle observée : ~0,4 s de tenue pour 3 à 4 mots, c'est très court.
- **Tenues entre mouvements** : 0,34 à 0,50 s en général, 1,17 s une seule fois (plan 9).
- **Durées d'entrée (mesurées à 30 fps)** : cœur du logo 4 images ; chaque lettre de `Lovable` 3 images, décalage 1,5 à 2 images, mot complet en 12 images ; barre de la liste 2 images (barre vide floue) + 2 à 3 images pour le texte, soit 4 à 5 images ; maquette 6 images ; zooms avant 2 images.
- **Décalages (stagger)** : lettres du logo 1,5–2 images ; lignes de la liste 4 à 5 images (0,15 s) : 4,40 / 4,53 / 4,73 / 4,87 / 5,00 ; puces sous le champ ~2 images ; cartes Features ~3 images (estimé).
- **Saisie** : 26 caractères en 0,93 s (≈28 car./s, 1 caractère par image) ; 20 caractères en 0,87 s (≈23 car./s). Réponse de l'IA : ~184 caractères en ~0,65 s, donc par blocs de mots, pas lettre à lettre.
- **Musique** : BPM détecté 107,7 (intervalle médian entre temps 0,56 s, cohérent). Un plan moyen = 1,6 temps.
- **Synchro** : 4 changements sur 14 (29 %) tombent à ±0,1 s d'un temps, alors que le hasard donnerait 31 % : le montage **n'est pas calé sur la grille de temps**. 13 sur 14 (93 %) tombent à ±0,1 s d'une attaque sonore, mais avec 85 attaques en 13,5 s le hasard donne déjà 88 % : ce chiffre ne prouve rien. Lecture honnête : le son suit l'image (bruitages posés sur chaque mouvement), pas l'inverse.

## Animations et transitions
| Technique | Où | Easing (estimé) | Durée |
|---|---|---|---|
| Logo : pictogramme en échelle + flou, puis lettres une à une venant de la droite avec flou de mouvement horizontal | 0,07–0,73 | expo-out par lettre | 4 images (picto), 3 images par lettre |
| Passage de relais vertical : l'élément sortant bascule en perspective (rotation X) vers le bas pendant que le suivant descend du haut | 1,13–1,40 | ease-in-out | ~8 images |
| Révélation de texte par balayage d'opacité lettre à lettre, gauche→droite (les lettres passent de gris clair à pleine couleur) | titre du champ, cartons blancs, slogan | linéaire | 10 à 14 images pour 16 à 21 caractères |
| Saisie au clavier avec curseur `|` | 1,60–2,53 et 10,73–11,60 | linéaire, 1 car./image | 26 à 28 images |
| Zoom avant « punch-in » dans le champ pendant la saisie | 2,03 et 11,23 | quasi instantané, flou de mouvement | 2 images |
| Travelling latéral qui suit la ligne de texte jusqu'au bouton | 2,60–3,10 | ease-in-out lent | ~15 images |
| Curseur main qui entre par le bas, se pose, clic | 2,73–3,07 | expo-out | 4 images de trajet, ~6 de pause, clic |
| Survie d'un élément : le champ disparaît, la flèche reste, tourne (→ devient ↑), glisse au centre et devient l'orbe | 3,10–3,40 | ease-out | 9 images |
| Orbe de chargement : anneau néon bicolore déformé en continu | 3,40–4,33 | boucle | 28 images |
| Liste en cascade + dézoom simultané (on commence collé à la 1re ligne, on finit en vue d'ensemble) | 4,33–5,07 | expo-out, flou de mouvement fort | 22 images |
| Maquette qui « naît » minuscule au centre et grossit | 5,70–5,90 | expo-out | 6 images |
| Poussée avant qui change le décor (le fond noir se dissout dans le dégradé) | 6,40–6,60 | ease-in-out | 6 images |
| Défilement vertical flou entre deux sections de page | 7,13–7,47 | expo-out | ~10 images |
| Coupe sur changement de valeur : dégradé sombre → blanc pur → noir | 8,77 et 10,70 | coupe | 0 |
| Dézoom qui révèle la réponse sous le champ | 11,70–12,00 | expo-out | 9 images |
| Filé horizontal (whip) vers le plan final | 12,50–12,57 | linéaire | 2 à 3 images |

Pas de rebond ni de dépassement (overshoot) visible : tout arrive et s'arrête net ou en douceur.

## Direction artistique
- **Fond principal** : dégradé « aurora » très flou et animé lentement, avec une grande forme sombre en arc qui mange le bas et la droite. Couleurs relevées : orange brûlé `#AA6430`, mauve `#845277`, rouge framboise `#A9324E`, lavande `#705D95`, rose vif `#E65B9E`, bas presque noir `#34283E`.
- **Fond de l'acte 2** : noir `#000000` avec lueurs saturées : magenta `#EB00F6`, orange `#F39907`, bleu `#0B6CF7`. Cartons de transition : blanc `#FEFEFE`, texte gris `#686868` à noir.
- **Typographie** : sans-serif géométrique, graisse normale à medium (proche Inter, estimé). Logo en gras. Textes volontairement petits : les cartons blancs font ~2 % de la hauteur d'image (cap-height, estimé), le slogan ~3 %. Casse de phrase, jamais de capitales. Le gros texte n'existe que par le zoom caméra.
- **UI** : entièrement redessinée et simplifiée (pas de capture d'écran). Champs et cartes en verre dépoli : rectangle arrondi (rayon ~12 px à 1024 de large), remplissage blanc à ~10 % d'opacité, pas de bordure visible, pas d'ombre portée. Champ sombre de l'acte 2 : `#333333`. Boutons du site généré : dégradé magenta → bleu. La barre latérale de la maquette est un simple squelette gris (4 barres).
- **Profondeur** : pas de 3D réelle, sauf la bascule du logo à 1,13. La profondeur vient du flou du fond, du flou de mouvement et des zooms.
- **Curseur** : main pointeur blanche à contour noir (style système), petite, visible 0,35 s.
- **Grain** : non visible à cette résolution (indéterminé).

## Son (inféré)
Je n'ai pas entendu la piste ; tout vient de `audio.json`.
- Tempo estimé 107,7 BPM, présent de 1,16 à 12,26 s.
- Piste dense : 85 attaques en 13,5 s (6,3 par seconde), aucune pause de plus de 0,5 s. Probablement un lit musical + bruitages de frappe clavier (grappes d'attaques pendant les saisies : 0,46–1,16 et 4,46–5,04).
- Coups forts (RMS > 1,5 fois la moyenne) : 1,1–1,3 (logo → champ), 2,5–2,8 (fin de saisie, arrivée du curseur), 4,5 (première ligne de la liste), 6,5 (poussée vers le hero), 7,3 (arrivée des Features), 10,6–11,1 (**pic maximal à 10,8**, la coupe vers le fond noir), 11,7 (dézoom réponse), 13,4 (fin).
- Creux : 5,9–6,0 (tenue de la maquette sur noir) et 10,3 (juste avant la coupe à 10,70) : le silence prépare le coup.
- Placement probable des bruitages : whoosh sur chaque zoom, clic à 3,07, impact grave à 10,7.

## Recette pour Remotion
Toutes les valeurs en images à 30 fps.

1. **Durée de plan** : viser 24 à 32 images par plan (0,8 à 1,07 s), un seul plan long de 45 à 48 images pour montrer le résultat. Jamais moins de 9 images.
2. **Tenue de lecture** : 12 images minimum après la fin de l'entrée pour 3 à 4 mots ; 35 images pour un écran de produit complet.
3. **Caméra plutôt que coupe** : envelopper toute la scène dans un conteneur `transform: scale() translate()` animé. Punch-in : `scale 1 → 2.7` en 2 images avec flou de mouvement (`@remotion/motion-blur`, `<CameraMotionBlur shutterAngle={180}>` ou `<Trail>`). Dézoom : `scale 2.2 → 1` en 9 images, `Easing.bezier(0.16, 1, 0.3, 1)`.
4. **Entrées** : `Easing.bezier(0.16, 1, 0.3, 1)` (expo-out), 4 à 6 images, avec `filter: blur(12px → 0)` et opacité 0 → 1. Pas d'overshoot : `spring({damping: 200})` si spring.
5. **Logo lettre à lettre** : chaque lettre `translateX(40px → 0)`, `blur(8px → 0)`, opacité 0 → 1 en 3 images, décalage 2 images.
6. **Balayage de texte** : opacité par caractère de 0,25 à 1, décalage 0,6 image par caractère (≈12 images pour 20 caractères), linéaire.
7. **Saisie** : 1 caractère par image, curseur `|` fixe (pas de clignotement visible sur ces durées). Lancer le punch-in après ~45 % de la phrase.
8. **Cascade de liste** : décalage 4 images entre lignes ; chaque ligne = barre vide floue (2 images) puis texte (3 images). Démarrer la caméra à `scale 2.2` centrée sur la ligne 1 et dézoomer pendant la cascade.
9. **Élément survivant** : garder un élément (flèche, icône) à l'écran quand le reste disparaît, le déplacer au centre en 9 images, et faire naître la scène suivante à sa position.
10. **Coupes franches** : les réserver aux changements de valeur (sombre → blanc → noir), 2 ou 3 par vidéo, et poser le coup sonore le plus fort dessus, précédé de 0,3 s de creux.
11. **Sortie** : filé horizontal de 2 à 3 images (`translateX(-40 %)` + `blur(30px)`) ou fondu de 2 images.
12. **Fond** : 3 à 4 taches radiales très floues (`filter: blur(80px)`) qui dérivent de 2 à 3 % de l'image par seconde, plus une forme noire en arc pour garder du contraste sous le texte.
13. **Verre** : `background: rgba(255,255,255,0.10)`, `border-radius: 12px` (à 1024 px ; 22 px à 1920), `backdrop-filter: blur(20px)`.

Scènes types pour Builblox :

| Scène | Durée | Recette |
|---|---|---|
| Logo Builblox | 30 images | Picto 4 images, lettres 3 images décalées de 2, tenue 10 images, bascule vers le bas |
| Champ de prompt | 60 images | Titre « What do you want to build? » en balayage, puces (Obby, Tycoon, Simulator, RPG) en cascade de 2 images, saisie à 1 car./image, punch-in x2,7, travelling vers le bouton, curseur, clic |
| L'IA construit | 28 + 38 images | Orbe néon + « Thinking.. », puis liste en cascade (« Understanding your idea », « Building the map », « Scripting the gameplay », « Almost there... ») avec dézoom |
| Jeu généré | 25 + 45 images | Le jeu naît minuscule sur noir (6 images), poussée avant qui fait revenir le fond dégradé, tenue longue |
| Catalogue TrackBlox | 45 images | Défilement vertical flou depuis le jeu, cartes en verre qui montent en cascade de 3 images, titre en dernier |
| Miniatures | 30 images | Même grille de cartes, une carte par miniature, dérive lente |
| Modèles 3D | 30 images | Un modèle au centre dans une carte de verre, rotation lente, même entrée |
| Objection + retouche | 26 + 32 + 55 images | Carton blanc « Not quite there yet? », « Just ask Builblox », coupe sur noir, second prompt (« Add a boss fight »), réponse en flux |
| Slogan / CTA | 26 images | Balayage de texte sur noir avec 3 taches de couleur, fondu 2 images. Ajouter l'URL, absente de la référence |

💎 À retenir : la vidéo ne coupe presque jamais. Elle zoome dans le champ, suit le bouton, garde la flèche et la transforme. C'est cette continuité qu'il faut reproduire avant tout le reste.

## UI design — anatomie des composants
> Méthode : les 407 images extraites en PNG à la résolution native avec ffmpeg (dossier de travail supprimé après mesure ; les recadrages annotés restent dans `lovable/ui/`), mesures au pixel sur la source 1024x576 puis converties en **référence 1920x1080 (facteur 1,875)**. Sauf mention contraire, toutes les valeurs ci-dessous sont en px à 1920x1080. Couleurs relevées avec PIL (moyenne d'un carré de 3 à 5 px). Le verre est posé sur un dégradé mouvant : ses opacités sont déduites de l'écart intérieur/extérieur, donc données en fourchette. Numéros d'image = image native à 30 fps (image N = N/30 s).
>
> Deux corrections par rapport au premier passage, mesures à l'appui : le punch-in dans le champ est de **x1,6** (pas x2,7), et le verre du champ est à **5–6 % de blanc** (pas 10 %). Les sections du dessus ne sont pas modifiées.

### Inventaire
| Composant (image de référence) | Taille et place | Forme, fond, bord, ombre | Intérieur | Simplifié par rapport au vrai produit | États montrés |
|---|---|---|---|---|---|
| **Logo** (30) | Mot `Lovable` 602 x 128, soit 31 % de la largeur, centré ; cœur à gauche ~110 (estimé) | Blanc pur, gras ; cœur en dégradé orange → rose → bleu. Pas d'ombre | – | Logo seul, aucun habillage | Lettres floues en arrivée, net, bascule en perspective |
| **Champ de prompt en verre** (60) | 1050 x 163, soit **54,7 % de la largeur** et 15 % de la hauteur ; coin haut-gauche à (437, 456) ; centré horizontalement | Rayon 24. Fond blanc à 5–6 %, liseré intérieur haut plus clair (~9 % sur 7 px). **Aucune bordure, aucune ombre**. Flou d'arrière-plan non mesurable (le fond est déjà flou) | Marge gauche 34 ; texte 43 px (hauteur de capitale 31), regular, blanc ; 1 ligne | Le vrai champ Lovable a une zone multi-lignes, des pièces jointes, un sélecteur. Ici : 1 ligne + 1 bouton | Vide avec curseur, saisie, gros plan, disparition |
| **Bouton envoyer (verre)** (60) | 90 x 90, collé à droite du champ (retrait droit 47, centré verticalement) | Rayon 19. Blanc ~8 % par-dessus le verre du champ (soit ~14 % cumulé). Pas de bord | Flèche → blanche, 52 de large, trait 7 | Carré de verre au lieu du bouton rond plein du produit | Repos ; pressé (échelle ~0,82) ; flèche tournée de −90° ; seul à l'écran |
| **Titre du champ** (60) | `What do you want to build ?` ~62 px (capitale 45), aligné à gauche sur le champ, ligne de base 60 au-dessus du champ | Blanc, regular. Légèrement incliné (~1,3°, le bloc titre + champ a un tilt 3D qui respire) | – | – | Balayage lettre à lettre |
| **Puces de suggestion** (60) | Hauteur 75 ; largeurs 221 / 240 / 257 / 219 ; 30 sous le champ ; espacements 45 à 49 (le dernier 17, la rangée n'est pas encore posée quand le zoom part) | Rayon 19. Blanc 7–8 %. Pas de bord | Texte 36 px regular blanc, centré | 4 libellés courts, pas d'icône | Apparition seulement (jamais cliquées) |
| **Champ en gros plan** (78) | 1628 x 251, soit **85 % de la largeur** ; texte 62 px (capitale 44) | Idem, x1,6 | Idem | Le titre et les puces sortent du cadre : il ne reste que la phrase et le bouton | Saisie, survol, clic |
| **Curseur** (88) | Main pointeur 100 x 107 (soit ~1,1 fois le bouton) | Blanche, contour noir ~4, style système | – | Curseur 2 à 3 fois plus gros qu'un vrai curseur à l'écran | Entrée, posé, rétréci + estompé au clic |
| **Orbe de chargement** (112) | 480 x 516 (**48 % de la hauteur d'image**), centré en x, haut à y 197 | Anneau irrégulier (blob), trait 6 + halo ~22. Dégradé le long du trait : bleu `#123AEF` en haut, rose pâle `#D98FAB` sur les flancs, orange `#FBB41F` en bas. Intérieur vide | `Thinking..` 43 px blanc, 47 sous l'anneau ; sous-ligne grise ~37 px (estimé) | Remplace toute l'interface de génération par un seul objet | Boucle : le contour se déforme en continu |
| **Liste d'étapes** (162) | 5 barres de 825 x 107 (43 % de la largeur), pas vertical 162 (espacement 55), bloc centré | Rayon 19. Blanc 15–30 % (plus opaque que le champ, variable selon le fond). Pas de bord, pas d'ombre | Marge gauche 56 ; texte 42 px regular blanc | Pas de coche, pas de spinner, pas de pourcentage : uniquement du texte | Barre vide floue → texte ; aucune étape « terminée » |
| **Fenêtre du site généré** (186) | ≥ 1669 de large (87 %), bord haut à y 178, sort du cadre en bas | Rayon 45. Noir `#000002` sur fond `#040005` : la fenêtre ne se lit que par un halo violet très faible (`#0C010D`) autour | Logo 242 x 49 en haut à gauche | Aucune barre de navigateur, aucun onglet, aucune URL | Petite → pleine → poussée |
| **Barre latérale squelette** (186) | 446 de large, du y 287 jusqu'en bas | Gris `#4C4C4C`, rayon haut 28 | Pastille d'en-tête 285 x 69 `#969696` (rayon 15) ; 3 barres 199 x 41, pas 86, gris clair `#B6B6B6` à `#DCDCDC` (compressé), arrondies à droite seulement | Navigation réduite à 4 rectangles gris | Statique |
| **Hero du site** (186 puis 204) | Dans la maquette : titre 65 px (capitale 47), interligne 77 ; sous-titre 41 px gris ; boutons 285 x 68 et 240 x 68, espacés de 75. Après la poussée x1,6 : titre **100 px**, boutons 456 x 109 et 381 x 109, espacés de 120 | Boutons : rayon 9 (15 après poussée), dégradé horizontal `#E245FF` → `#2427FE`, pas d'ombre mesurable | Texte des boutons bleu nuit, ~54 px après poussée ; flèche fine → | 1 titre, 1 sous-titre, 2 boutons. Aucune image, aucun menu | Le sous-titre se ré-écrit en balayage pendant la poussée |
| **Cartes Features** (246) | 3 cartes de 463 x 347, espacées de 51, rangée alignée à gauche à x 214 ; la 3e est mangée par l'arc noir du fond | Rayon 32. **Verre sombre** : noir à 15–20 % (les cartes assombrissent le fond au lieu de l'éclaircir). Bas de carte fondu dans le fond | Marge 56 ; tuile d'icône 77 x 68 (noir +12 %, rayon ~8) à 79 du haut ; pictogramme noir ~45 ; 2 lignes de 28 px, texte presque noir | 3 cartes de 2 lignes ; pas de description | Montée, tenue |
| **Titre `Features`** (246) | 75 px (capitale 54), centré sur la rangée, ligne de base 79 au-dessus des cartes | Noir `#020000`, regular | – | – | Fondu 4 images |
| **Cartons blancs** (282, 312) | Fond `#FDFDFD` ; texte ~45 px (estimé), bloc 426 x 51, centré | Noir pur | – | Rien d'autre à l'écran | Balayage, glissement de sortie |
| **Champ sombre** (330) | 909 x 141, soit **47 % de la largeur**, centré, haut à y 472 | Rayon 32. Aplat `#333333`. Ni bord ni ombre | Marge gauche 32 ; texte ~31 px blanc ; bouton 86 x 81 `#5B5B5B` (rayon ~15, estimé), retrait droit 34 ; flèche blanche | Même squelette que le champ en verre, version opaque | Saisie, gros plan x2,32, avec réponse |
| **Réponse de l'IA** (368) | Champ à 1294 x 201 ; texte en dessous : 5 lignes, 37 px, pas de ligne 67 (interligne ~1,8), largeur 713, retrait 79 depuis le bord gauche du champ, 64 sous le champ | Blanc, pas de bulle, pas d'avatar | – | Une réponse = du texte nu | Écriture par blocs |
| **Carton final** (392) | `From idea to product.` 636 x 60, ~56 px (estimé), centré | Blanc sur noir ; taches `#006AFF` (haut droite), `#FD9B01` (bas droite), `#C800E2` (bas gauche) | – | Pas de logo, pas d'URL | Balayage, fondu |

### Système de mise en page
- **Un seul objet centré par plan.** Marges latérales au repos : 23 % de chaque côté pour le champ en verre, 26,5 % pour le champ sombre, 28,5 % pour la liste.
- **Grossissement** : un champ de prompt réel fait ~700 px sur un écran de 1440 (49 %) avec un texte de 16 px (1,1 % de la largeur). Ici le texte du champ fait 43 px au repos (2,2 % de la largeur, soit x2) puis 62 px en gros plan (3,2 %, soit x2,9), et le champ monte à 85 % de la largeur. La liste a des lignes de 107 px de haut, 3 à 4 fois une ligne d'interface réelle.
- **Vide** : au repos, l'UI (titre + champ + puces) couvre ~55 % x 30 % de l'image, soit environ 16 % de la surface. Le reste est du fond.
- **Alignement** : titre, champ et puces partagent le même bord gauche (x 437). Les cartes Features sont la seule composition décentrée (elles débordent à droite).

### Échelle typographique (px à 1920)
| Rôle | Taille | Graisse |
|---|---|---|
| Logo | ~157 (capitale ~113, estimé d'après la boîte 602 x 128) | gras |
| Titre hero après poussée | 100 | regular |
| Titre `Features` | 75 | regular |
| Titre du champ, texte en gros plan | 62 | regular |
| Slogan final | ~56 | regular, lettres espacées (estimé) |
| Cartons blancs | ~45 | regular |
| Texte du champ, `Thinking..`, étapes | 42–43 | regular |
| Puces, réponse de l'IA | 36–37 | regular |
| Champ sombre au repos | 31 | regular |
| Libellés des cartes | 28 | regular |
Une seule famille (sans-serif géométrique), une seule graisse hors logo. Huit tailles, mais jamais plus de deux à la fois à l'écran.

### Jetons de couleur
| Jeton | Valeur |
|---|---|
| Fond acte 1 | dégradé flou (voir Direction artistique) |
| Fond acte 2 | `#000000` |
| Carton clair | `#FDFDFD` |
| Verre clair (champ) | `rgba(255,255,255,0.055)` |
| Verre clair (puces, bouton) | `rgba(255,255,255,0.08)` |
| Verre clair fort (étapes) | `rgba(255,255,255,0.15)` à `0.30` |
| Verre sombre (cartes) | `rgba(0,0,0,0.18)` ; tuile d'icône `rgba(0,0,0,0.12)` en plus |
| Surface opaque | `#333333` ; surface élevée `#5B5B5B` |
| Squelette | `#4C4C4C`, `#969696`, `#B6B6B6` |
| Texte principal | `#FFFFFF` (sur sombre), `#000000` (sur clair et sur verre sombre) |
| Texte secondaire | gris ~`#9A9A9A` (estimé, compressé) |
| Accent | dégradé `#E245FF` → `#2427FE` |
| Orbe | `#123AEF`, `#D98FAB`, `#FBB41F` |
| Bordures | aucune, nulle part |

### Profondeur
Trois couches seulement : fond flou animé, UI à plat, curseur. Pas d'ombre portée du tout ; la séparation vient de l'opacité du verre. 3D réelle limitée à deux moments : la bascule du logo (rotation X, image 35–39) et un tilt de ~1 à 2° du bloc champ qui respire (le titre est mesuré incliné de 1,3°, les barres de la liste n'ont pas exactement la même largeur : 825 à 834). Flou de mouvement fort sur tous les déplacements rapides.

## UI animation — comment chaque composant bouge
Positions en px à 1920 (source x 1,875), durées en images à 30 fps.

| Composant | Propriétés animées | Durée | Décalage | Easing reproduisant l'espacement mesuré | Effets secondaires |
|---|---|---|---|---|---|
| Cœur du logo | échelle ~0,3 → 1, flou → 0, opacité | 4 (images 2–6) | – | expo-out | – |
| Lettres du logo | `translateX` depuis la droite, traînée horizontale (2 copies fantômes), opacité | 3 par lettre | 1,5 à 2 | expo-out | le cœur glisse à gauche pour faire la place |
| Sortie du logo | rotation X vers l'arrière + descente + flou | 5 (35–39) | – | ease-in | le champ descend en même temps |
| **Champ : arrivée par le haut** | `translateY` ; mesure (flèche du bouton, y) : **204, 276, 347, 407, 463, 504, 518, 527** sur 8 images (36–43) | 7 | – | quasi linéaire puis frein sur 2 images : `Easing.bezier(0.3, 0.5, 0.4, 1)` | puis flottement : 527 → 506 (image 50) → 523 (image 60), soit ±10 px sur 17 images |
| Titre du champ | balayage d'opacité gauche → droite ; bord droit du texte : 26 caractères en 16 images (41–57), par paquets de 1 à 3 lettres | 16 | – | linéaire | lettres grises avant d'être blanches |
| Puces | opacité 0 → 1 + montée de 24 px | 5 | **1 image** entre puces (46, 46, 47, 48) | ease-out | – |
| **Punch-in vers le gros plan** | Ce n'est pas un zoom : c'est une **poussée latérale**. Image 61, la vue large part à gauche et la vue x1,6 entre par la droite, les deux visibles dans la même image. Bord gauche du texte en gros plan : **1296, 964, 818, 731, 675, 636, 606, 585, 568, 555, 540, 525** (61–72) | 11 | – | expo-out `Easing.bezier(0.16, 1, 0.3, 1)` sur ~10 images, puis vitesse résiduelle de 13 px/image | flou de mouvement horizontal ; la saisie continue pendant le mouvement |
| Saisie (champ verre) | 26 caractères, images 42 à ~78 | ~36 | – | ~1 caractère/image au début (17 caractères en 18 images), puis 1 caractère toutes les 2 images pendant le gros plan (8 en 18 images) | curseur `|` collé au texte |
| Travelling vers le bouton | `translateX` de la caméra ; vitesse : 21 → 26 → 39 → 56 → 90 → 137 → **139 px/image** (image 79) → 103 → 75 → 58 → 45 → 36 → 30 → 24 (86) | 14 (73–86) | – | ease-in-out, pic au milieu : `Easing.bezier(0.6, 0, 0.3, 1)` | dérive finale ~10 px/image jusqu'au clic |
| **Curseur** | Entre par le bas en ligne presque droite, légèrement vers la gauche ; position y du haut de la main : **866, 831, 653, 596, 576** (82–86), x : 1189, 1142, 1103, 1071, 1046 | 4 de trajet, puis 6 posé | – | expo-out (178 px sur la 2e image) | pas d'ombre, pas de traînée |
| Clic | bouton + main : échelle 1 → ~0,82 (image 92–93) ; main opacité → 0 en 2 images ; le champ disparaît en 1 image | 2 | – | coupe | pas d'onde, pas de halo : le retour visuel est la rotation de la flèche |
| Flèche survivante | rotation 0 → −90° en 2 images (93–94), puis montée : y du haut : 499, 484, 435, 413, 388 (94–98), fondu à 99 | 6 | – | ease-in sur la montée | le carré de verre reste autour de la flèche |
| Orbe | apparition floue en 1 image (101), net à 102 ; déformation continue du contour | boucle | – | – | texte `Thinking..` tapé lettre à lettre dès 103 |
| **Liste : cascade + dézoom** | Lignes : barre vide floue 2 images, texte en 2 à 3 images (naît au centre et s'étend). Caméra : échelle mesurée par le pas entre lignes : 2,15 (137–143, la liste défile vers le haut en accélérant : 388, 356, 317, 264, 195, 98) puis **1,29, 1,20, 1,16, 1,11, 1,09, 1,075, 1,06, 1,05, 1,04** (145–153), 1,02 (155), 1,00 (168) | 5 par ligne ; dézoom 2 images brutales + 23 de queue | **4 images** entre lignes (départs 133, 137, 141, 146, 150) | dézoom : chute x2,15 → x1,29 en 2 images puis décroissance exponentielle (reste x0,8 par image) : `Easing.bezier(0.05, 0.9, 0.1, 1)` sur 25 images | flou de mouvement vertical fort |
| Maquette | échelle : **0,18, 0,77, 0,905, 0,955, 0,975, 0,99, 1** (172–178) | 6 | – | expo-out très sec (reste x0,4 par image) : `Easing.bezier(0.1, 1, 0.2, 1)` | tenue immobile 178–186 |
| **Poussée vers le hero** | échelle 1 → 1,59. Largeur du groupe de boutons : 737, 797, 821, 849, 876, 902, 921, 932, 939, 947, 954 (193–203) après 6 images d'élan (bord gauche : −6, −6, −11, −15, −28, −39 px par image, 187–193) | 16 (187–203) | – | ease-in-out centré sur 193 : `Easing.bezier(0.65, 0, 0.35, 1)` | le fond noir de la fenêtre se dissout dans le dégradé |
| Sortie du hero | anticipation : échelle 1 → 0,885 en 7 images (206–213), puis départ vers le haut ; y des boutons : 686, 683, 679, 675, 675, 675, 671, 668, 660, 649, 623, 574, 319 (206–218) | 12 | – | expo-in (les 3 dernières images font 80 % du trajet) | flou vertical |
| Cartes Features | arrivent avec le défilement (219–223), nettes à 224 ; carte 3 à 226 ; titre en fondu 226–229 | 5 + 4 | carte 3 : +3 images | expo-out | – |
| Balayage des cartons | front du balayage : 17 px source par image (~1,5 caractère/image), 11 images pour 20 caractères ; chaque lettre met ~7 images pour passer de gris clair à noir | 11 + 7 | – | linéaire | sortie : glisse à gauche + fondu en 3 images (288–291) ; le 2e carton rétrécit de 4,5 % pendant sa tenue |
| **Champ sombre** | entrée : échelle **1,087, 1,058, 1,041, 1,029, 1,019, 1,010, 1,006, 1,002, 1** (321–329). Punch-in : **1, 1, 1, 1,03, 1,04, 1,08, 1,15, 1,67, 1,95, 2,09, 2,19, 2,25, 2,29, 2,31, 2,32** (330–344) | 8 ; 14 | – | entrée : décroissance x0,67 par image (expo-out). Punch-in : 6 images d'élan, 2 images de saut, 6 de pose : `Easing.bezier(0.7, 0, 0.15, 1)` | dérive ensuite de 2,32 à 2,17 sur 8 images |
| Dézoom vers la réponse | échelle relative à l'arrivée : **1,25, 1,20, 1,14, 1,10, 1,08, 1,06, 1,045, 1,03, 1,025, 1,017, 1,01, 1,006, 1** (356–368), précédé de 3 images d'élan | 15 | – | décroissance x0,75 par image : `Easing.bezier(0.16, 1, 0.3, 1)` | la réponse s'écrit pendant le mouvement, par blocs de mots (~184 caractères en ~20 images) |
| Curseur de saisie | clignote : visible 8 images, absent 7 (346–353 oui, 354–360 non, 361–368 oui, 369+ non), période 15 images | – | – | créneau | invisible pendant la frappe rapide |
| Filé de sortie | `translateX` : 0, −9, −24, −49, −83, −139, −231, −351 (368–375) | 8 | – | expo-in (x1,6 par image) : `Easing.bezier(0.7, 0, 0.84, 0)` | flou horizontal sur les 3 dernières images |

**Caméra et UI** : tout le « montage » de l'acte 1 est une transformation du conteneur d'UI. Le fond a son propre mouvement lent et ne suit pas les zooms (parallaxe totale : l'UI zoome, le fond non). Pas de dérive pendant les tenues, sauf le flottement de ±10 px du champ.

## Reconstruire ces composants (React/Remotion)
Valeurs pour une composition 1920x1080, 30 fps.

```tsx
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// --- Champ de prompt en verre -------------------------------------------
type GlassPromptProps = {text: string; typedChars: number; caret: boolean; pressed: number /* 0..1 */};
const glassPrompt: React.CSSProperties = {
  width: 1050, height: 163, borderRadius: 24, paddingLeft: 34, paddingRight: 47,
  background: 'rgba(255,255,255,0.055)',
  boxShadow: 'inset 0 7px 7px -7px rgba(255,255,255,0.35)', // liseré haut, pas d'ombre portée
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  fontSize: 43, fontWeight: 400, color: '#fff',
};
const glassSend: React.CSSProperties = {
  width: 90, height: 90, borderRadius: 19, background: 'rgba(255,255,255,0.08)',
};
const chip: React.CSSProperties = {
  height: 75, padding: '0 40px', borderRadius: 19, background: 'rgba(255,255,255,0.08)',
  fontSize: 36, color: '#fff', display: 'flex', alignItems: 'center',
};
// arrivée par le haut (image locale f), puis flottement
const y = interpolate(f, [0, 7], [-323, 0], {...clamp, easing: Easing.bezier(0.3, 0.5, 0.4, 1)})
        + 10 * Math.sin(((f - 7) / 17) * Math.PI) * (f > 7 ? -1 : 0);
// puces : décalage 1 image
const chipIn = (i: number) => interpolate(f - 10 - i, [0, 5], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
// style : opacity: chipIn(i), translateY: (1 - chipIn(i)) * 24

// --- Punch-in = poussée latérale, pas un zoom ----------------------------
const push = interpolate(f, [25, 35], [0, 1], {...clamp, easing: EXPO});
// vue large : translateX(-push * 1920) ; vue gros plan (scale 1.6) : translateX((1 - push) * 1920)

// --- Curseur + clic ------------------------------------------------------
const cur = interpolate(f, [46, 50], [0, 1], {...clamp, easing: EXPO});
// main 100x107 : translate(143 * (1 - cur), 290 * (1 - cur))
const press = interpolate(f, [56, 58], [1, 0.82], clamp);         // bouton + main
const arrowRot = interpolate(f, [57, 59], [0, -90], clamp);       // la flèche survit
const arrowUp = interpolate(f, [59, 63], [0, -111], {...clamp, easing: Easing.in(Easing.quad)});

// --- Liste d'étapes ------------------------------------------------------
const stepBar: React.CSSProperties = {
  width: 825, height: 107, borderRadius: 19, paddingLeft: 56, marginBottom: 55,
  background: 'rgba(255,255,255,0.18)', fontSize: 42, color: '#fff',
};
const barIn = (i: number) => interpolate(f - i * 4, [0, 2], [0, 1], clamp);      // barre floue
const textIn = (i: number) => interpolate(f - i * 4 - 2, [0, 3], [0, 1], clamp); // texte
const listCam = interpolate(f, [10, 35], [2.15, 1], {...clamp, easing: Easing.bezier(0.05, 0.9, 0.1, 1)});

// --- Maquette du site ----------------------------------------------------
const mockScale = interpolate(f, [0, 6], [0.18, 1], {...clamp, easing: Easing.bezier(0.1, 1, 0.2, 1)});
const heroPush = interpolate(f, [15, 31], [1, 1.59], {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)});
const heroBtn: React.CSSProperties = {
  width: 285, height: 68, borderRadius: 9, background: 'linear-gradient(90deg,#E245FF,#2427FE)',
};

// --- Cartes en verre sombre ----------------------------------------------
const featureCard: React.CSSProperties = {
  width: 463, height: 347, borderRadius: 32, padding: '79px 56px', marginRight: 51,
  background: 'rgba(0,0,0,0.18)',
  WebkitMaskImage: 'linear-gradient(#000 60%, transparent)',  // bas fondu dans le fond
};

// --- Champ sombre --------------------------------------------------------
const darkPrompt: React.CSSProperties = {
  width: 909, height: 141, borderRadius: 32, background: '#333', paddingLeft: 32, paddingRight: 34, fontSize: 31,
};
const darkIn = interpolate(f, [0, 8], [1.087, 1], {...clamp, easing: EXPO});
const darkPunch = interpolate(f, [9, 23], [1, 2.32], {...clamp, easing: Easing.bezier(0.7, 0, 0.15, 1)});
const darkOut = interpolate(f, [32, 47], [2.17, 1.42], {...clamp, easing: EXPO});
const caretOn = Math.floor(f / 7.5) % 2 === 0;                    // 8 images visibles, 7 absentes
const whip = interpolate(f, [47, 55], [0, -400], {...clamp, easing: Easing.bezier(0.7, 0, 0.84, 0)});
```

### Règles de design UI pour la vidéo
1. **Zéro bordure, zéro ombre.** Le verre se détache uniquement par 5 à 30 % de blanc (ou 18 % de noir). Plus le composant doit être lu vite, plus il est opaque : champ 5 %, puces 8 %, étapes 15–30 %.
2. **Texte d'interface au double du réel, puis au triple en gros plan** : 43 px au repos, 62 px en gros plan pour un champ qui ferait 16 px dans le produit. Un champ = 55 % de la largeur au repos, 85 % en gros plan.
3. **Un composant = une ligne de texte + un bouton.** Tout le reste du produit (pièces jointes, sélecteurs, barre de navigateur, avatars) est supprimé ; la navigation devient 4 rectangles gris.
4. **Rayon proportionnel à la hauteur** : 24 pour 163 de haut, 19 pour 75 à 107, 32 pour 141 à 347, soit 15 à 25 % de la hauteur. Jamais de pilule complète.
5. **Le zoom dans un champ est une poussée latérale de 10 images** vers une copie x1,6, pas un changement d'échelle, et la saisie ne s'arrête pas pendant le mouvement.
6. **Le clic ne produit ni onde ni halo** : le bouton et la main rétrécissent à 0,82 en 2 images, et l'icône du bouton survit pour devenir la scène suivante.
7. **Cascades très serrées** : 1 image entre puces, 4 images entre lignes de liste, 3 entre cartes. Les éléments arrivent presque ensemble, c'est la caméra qui étale le temps.
8. **Curseur surdimensionné** (100 px de large, plus gros que le bouton visé) et visible moins de 12 images.

## Voir aussi
[[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Transitions]] · [[Remotion]] · [[Synthèse des références]]
