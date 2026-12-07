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

## Voir aussi
[[Easing]] · [[Timing et durées]] · [[Chorégraphie et stagger]] · [[Transitions]] · [[Remotion]] · [[Synthèse des références]]
