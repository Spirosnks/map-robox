---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/blob/main/stageshow/references/motion.md
licence: MIT
tags: [motion, curseur, texte, apparition, fly, drag, selection, camera, scroll, iphone, dynamic-island]
---
# Stageshow - Texte, apparitions, curseur et drags

> Les règles micro de Stageshow pour tout ce qui bouge **à l'intérieur** du cadre : du texte et des valeurs qui changent, des objets qui apparaissent, voyagent et partent, le curseur, les drags et sélections de texte, le scroll et la caméra, et les gestes sur téléphone (dont la Dynamic Island). Source : `references/motion.md` § 4 à 10 et `teaching.md`.

## Quand l'utiliser
Dès qu'un beat de démo touche du texte, une liste, un curseur ou un téléphone. Valable bien au-delà du kit : ce sont des règles de **continuité d'objet** applicables en [[Remotion]] ou [[After Effects]].

## Règles clés
### Texte et valeurs qui changent
- **Tout changement bouge** : un texte qui devient une pastille, un menu remplacé en une frame, un nombre qui saute = faute.
- **Ne changer que ce qui a changé** : `Roll` anime la portion modifiée et décale la suite de sa largeur mesurée.
- Mot de statut (Queued → Running → Passed) : `Roll`, jamais deux spans qui se croisent en fondu (« bavure ») ; plusieurs lignes : cascade de ~**60 ms** (`delay`).
- Décider l'**empreinte** d'un contrôle avant sa transition : `States` garde la plus grande, `Roll variant="fade"` redimensionne.
- Nombres : `Count`, **dernier chiffre d'abord**, chiffres inchangés immobiles, jamais de flou de lerp ; valeur à droite → `Roll align="end"`.
- Texte tapé qui devient chip **sur place** (`Field chip`). Un objet qui change garde son identité (un + qui devient × : **tourner les mêmes traits**).
- Le résultat suit le feedback de press ; changer l'état **après** que `a.click` est fini. Un spinner tourne **avant** d'être visible.

### Apparaître, voyager, partir
- **Rien ne « pop »** : tout a une entrée et reste monté jusqu'à la fin de sa sortie.
- Pas de trou ni de frame vide ; les voisins font de la place **continûment** ; une nouvelle ligne porte celles du dessous.
- Surface qui se redimensionne : taille, position et contenu en **une** transition, sans étirer le texte, ré-ciblée depuis la géométrie courante si interrompue.
- **Les objets solides ne traversent pas en fondu** (fenêtres, téléphones, cartes arrivent en bougeant, opaques). Cartes, toasts, pastilles, réactions arrivent **entières depuis juste au-dessus** (`Collapse reveal="drop"`), jamais découvertes par un bord dur.
- Le contenu arrive **après** son conteneur. Un popup a sa taille **avant** sa 1re frame ; une surface ouverte tient son ancre.
- Une chose qui grandit en voyageant prend le long settle (`Fly`, ≥ 600 ms) ; **un objet, un trajet, une place finale** (ouvrir la place avec `Collapse`, mesurer la fente, puis `Fly`) ; extrémités figées au décollage ; look final dans le **dernier tiers** ; atterrissage doux, sans rebond ni anneau.
- Un bord en pointillés ne change jamais de taille (le dessiner à taille finale et le faire seulement fondre).
- Un anneau de sélection qui passe d'un élément à l'autre : `Follow` (garde l'élan quand on le re-cible).

### Le curseur
- **Pas de curseur = pas de substitut** (pas de focus ring promené).
- Le **type** vient des éléments (`data-cursor` : `ibeam`, `hand`, `open`, `crosshair`, `resize-*`), il change **en franchissant le bord**, jamais après l'arrivée ; il change de style en **morphant**.
- **Ne jamais couvrir les mots cliqués** : viser dans la cible mais hors du texte (`x: 0.85, y: 0.6`).
- Un état posé par un clic (outil, ligne sélectionnée, filtre) **fond en ~150 ms**, jamais allumé en une frame.
- Chaque mouvement va vers l'action suivante ; le `Stage` estompe un curseur au repos après **4 s**. Histoires clavier : `act.key('cmd+k')` montre les touches.

### Drags et sélection
- Un drag souris = **un seul mouvement** ; il commence **où est la chose**, avec un offset de prise fixe.
- Sélection de texte : de gauche à droite depuis une frontière de mot, **toujours sous l'I-beam** (piloter via `a.caret(name, at)` dans le `onMove` du drag ; `--gate` échoue sur `selection drift`).
- Carte portée : **scale 1.03**, ombre plus profonde, **1–2° de tilt**, tout le contenu tilte avec ; posée à plat au drop. L'objet tenu suit le curseur exactement, **sans transition**. Les cibles de drop ne voyagent pas.

### Scroll et caméra
- Rien ne défile si le pointeur n'est pas dessus ; commencer par des lignes entières, fondre seulement les bords qui cachent du contenu.
- **La caméra a besoin d'une raison** (payoff illisible à la taille affichée). Le plan large doit être un bon still avant tout push-in ; **un push-in par histoire**, aller et retour ; le curseur ne bouge pas pendant que la vue bouge.

### Téléphones
- Agir là où les gens agissent (taper la notification pour ouvrir l'app, pas les actions long-press).
- Tactile : `cursor={{ style: 'touch' }}`, jamais la flèche macOS. Réponses in-app « UIKit » : `cubic-bezier(0.3, 0.75, 0.1, 1)` sur **0,5 s** ; `Expand` pour carte → écran.
- **Swipe = flick** : un tiers d'écran en ~**0,25 s** ; la page est lancée sur 0,5 s en `cubic-bezier(0.25, 1, 0.5, 1)`. Une ligne swipée reste dans sa liste (l'action est son dos, même hauteur).
- **Dynamic Island** : animer boîte + rayon ensemble, contenu sur un calque séparé ; croissance **500 ms sous-amortie**, rétraction **380 ms retardée de 120 ms**, squeeze au press **0.965** ; filtres goo (blur 2.6, matrice alpha 9 −4) seulement sur les formes noires.

### Recettes
Swap de page dans une fenêtre : chrome fixe, crossfade du body **200 ms + montée de 8 px** (jamais glisser des pages entières) · une démo par étapes garde son objet entre les étapes · replay = remonter avec une `key` à la frontière d'histoire.

## Patterns / Code
Paires d'enseignement (`teaching/`, même timeline, un défaut à gauche) : remplacement de label instantané → `Roll` · résultat sans press → feedback avant · nouvelle ligne qui pousse → animer la piste · objet qui perd son identité → tourner les traits · sortie sautée → garder monté 320 ms · interruption qui redémarre → re-cibler sans re-keyer · atterrissage qui saute de 4 px → mesurer l'avatar, pas son wrapper · boucle qui efface sans cause → bouton Clear · spinner qui démarre après apparition · texte qui bouge en se posant → transform dans une grille stable · label coupé par un bord dur → adoucir localement.

## Pièges à éviter
- Lignes `film.mjs` à regarder une par une : `appears, then moves`, `near-empty frames`, `lands on a transform`, `steps in its box`, `handoff shift`, `settle snap`, `fly size`, `hard edge`, `covers`. Corriger les vraies, nommer les intentionnelles, ne jamais couper du bon motion pour faire taire un détecteur.
- `will-change` : sur le calque qui porte du texte en mouvement (carte portée), **jamais sur toute la scène**.

## Liens
[[Stageshow - Index]] · [[Stageshow - Story, boucles et rythme]] · [[Stageshow - Kit React (Stage, Act, pièces de motion)]] · [[Emil - Gestes, drag et sheets (gestures)]] · [[Typographie animée]] · [[12 principes de l'animation]]

## 💎 À retenir
Continuité d'objet avant tout : ne changer que ce qui change, rien ne pop, les solides bougent au lieu de fondre, un objet fait un trajet et finit à sa place, le curseur ne cache jamais ce qu'il clique. Des règles directement réutilisables pour n'importe quel explainer d'UI.
