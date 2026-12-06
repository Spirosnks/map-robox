---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/blob/main/stageshow/references/motion.md
licence: MIT
tags: [motion, storytelling, boucle, loop, easing, stagger, choregraphie, demo-produit]
---
# Stageshow - Story, boucles et rythme

> La partie « réalisation » de Stageshow (`references/motion.md` § Story/Loops/Pace, `choreography.md`, `kit/ease.ts`) : choisir la forme de l'histoire, écrire 3–5 beats jusqu'à un payoff, boucler sans rembobiner les données, et rythmer avec deux courbes lentes et « non pressées ».

## Quand l'utiliser
Écrire le script d'une démo produit animée (hero loop, carte de feature), ou n'importe quel explainer court en boucle (les règles se transposent telles quelles à [[Remotion]]).

## Règles clés
### La forme de l'histoire
| Forme | Quand | Exemple |
|---|---|---|
| **Comment c'est à l'usage** | le geste est l'histoire : un curseur fait une chose satisfaisante, le résultat apparaît sous sa main | `hero-demo` |
| **Un flow dans une app** | quelques écrans racontés comme **un seul objet continu**, payoff au dernier | `phone-touch` |
| **Ce que fait le système** | la conséquence atterrit ailleurs ; rendre le lien visible (valeur sur un connecteur, carte qui vole dans une liste) ; souvent sans curseur | `subscriptions` |
« **La beauté décide** » : entre une histoire plus riche et un cadre plus calme, choisir le cadre.

### Beats et payoff
- **10–16 s** par loop de hero ; **3 à 5 beats** ; une répétition = un beat court, jamais le flow entier deux fois.
- **Ouvrir sur un écran fini qui marche en still** (un fil de discussion s'ouvre sur un vrai message, pas des barres).
- Entre les beats, le curseur se repose sur une surface vide, près de son prochain mouvement.
- Un **satellite** arrive au beat qu'il paie, avec sa charge, ou est là dès la première frame.
- Le **payoff est visible à la taille affichée** (un avatar de 16 px au bord n'en est pas un) et **arrive plein** (jamais une surface vide un quart de seconde).
- Un bouton dont le label change **change sur lui-même** (`{done ? 'Resolved' : 'Resolve'}` dans le même `Button`, qui fond le label et anime sa largeur).
- **Le poster** est la frame que la plupart des gens verront (vignette, reduced motion, capture) : le beat qui raconte seul, jamais en plein changement, avec le résultat laissé à l'écran.

### Boucles
- Le reset retire **ce que la boucle a ajouté, d'un seul geste** (une réponse et sa réaction partent ensemble).
- **Tout reset a une cause visible ou est invisible** : cause vue (undo avec ses touches, clear, fermer) > sortie autour d'une ancre > snap pendant que c'est caché (`act.snap`).
- **Les données ne rembobinent jamais à l'écran.** Une boucle ne joue **jamais une navigation à l'envers** (une app ouverte depuis une notification ne se rétracte pas dedans) : annuler l'état sur place en **reverse stagger rapide (~70 ms d'écart)**.
- Sortie autour d'une ancre : tout ce que l'histoire a ajouté part en reverse stagger, **tout bouge en < 0,5 s, 40–80 ms d'écart** ; le contenu produit reste.
- **Payoff tenu 2 s** avant la sortie ; rien d'immobile plus de **3 s** ; pas de temps mort à la couture (< ~1 s après la sortie, l'action suivante a commencé) ; une vidéo en boucle démarre sur une frame calme.
- Une histoire qui accumule tourne en **convoyeur** (le lot construit sort, un nouveau entre depuis le cadre, reset invisible).

### Rythme et easing
- **Deux courbes, sans précipitation** : voyage `cubic-bezier(0.45, 0, 0.1, 1)` ; arrivée depuis nulle part `cubic-bezier(0.25, 0.8, 0.25, 1)` sur **0,8 à 1 s**. Juger la distance et le chevauchement, pas la durée.
- Un voyage a un **départ, une traversée claire et une arrivée douce**.
- **Le feedback UI reste aussi rapide que dans le vrai produit** ; seul le mouvement narratif ralentit.
- Réponses liées **qui se chevauchent** ; un réglage précède son label puis ses dépendants ; une confirmation suit toujours sa cause.
- **Stagger 40–80 ms** en ordre de lecture dans une scène (`act.stagger` = 60 par défaut) ; **80–120 ms** entre tuiles d'une grille.
- Une petite icône expressive peut dépasser (overshoot) pendant que sa carte et son texte se posent sans rebond.
- Changement de couleur entre teintes éloignées ≈ **200 ms** (ça passe par la « boue » de toute façon).
- **Tenir un résultat = s'arrêter** : pas de nouvelle pulsation, pas de recomptage.

### Courbes du kit (`kit/ease.ts`, mesurées sur des films de lancement produit)
| Nom | Bezier | Usage |
|---|---|---|
| `house` | `0.65, 0, 0.1, 1` | mouvements dans un plan (push-in, pan, long trajet de curseur), pic ~40 %, longue traîne ; **1,4 à 2,7 s** |
| `through` | `0.8, 0, 0.1, 1` | moitié sortante d'un mouvement qui finit sur un cut |
| `settle` | `0.05, 0.85, 0.3, 1` | moitié entrante après un cut ; **0,6–0,8 s** (1,6 s pour un gros pull-out) |
| `enter` | `0.1, 0.8, 0.3, 0.95` | curseur qui arrive hors-champ, déjà en mouvement |
| `trip` | `0.78, 0, 0.17, 1` | un long trajet de curseur à travers le cadre |
| `camera` | `0.45, 0, 0.1, 1` | push-in du `Camera` (= la courbe « voyage » de motion.md) |
Autres valeurs du kit : courbe la plus utilisée dans le CSS du kit `0.22, 1, 0.36, 1` (bulles de messages, 0,35–0,45 s) ; frappe `act.type` 35 ms par caractère ; réponses in-app iOS `0.3, 0.75, 0.1, 1` sur 0,5 s ; lancer de page `0.25, 1, 0.5, 1` sur 0,5 s.

## Patterns / Code
```ts
import { EASE, easeCss, bezier } from './kit'
el.style.transition = `transform 1.8s ${easeCss('house')}`   // CSS
const p = bezier('settle')(t)                                 // fonction 0..1 pour un tween piloté à la main
```
Choreography (`choreography.md`) : nommer la frame qui reste immobile, l'état déclencheur, les réponses dépendantes, la destination et le maintien **avant** de choisir un timing. Masque doux **local** là où une piste entre/sort ; jamais adoucir toute l'interface.

| Job | Décision |
|---|---|
| Feedback direct | démarre sur l'input |
| Voyage entre positions stables | départ, traversée, arrivée douce |
| Mises à jour liées | reconnaissance, transfert et résultat cumulé peuvent avoir des durées différentes ; le résultat suit sa cause |
| Introduire une composition | petit mouvement avant, settle plus long ; peu de scale sur du texte lisible |
| Remplacer du contenu | garder conteneur, alignement, intervalle de lecture ; masquer seulement la fente qui bouge |
| Tenir un résultat | stop |

## Pièges à éviter
- Une seule courbe partout aplatit la hiérarchie.
- **Contradiction interne** : `motion.md` donne la courbe de voyage `0.45, 0, 0.1, 1`, `ease.ts` appelle `house` une courbe plus raide `0.65, 0, 0.1, 1` pour les mouvements dans un plan ; les deux coexistent (camera = 0.45).
- Vs [[Emil - Easing, durées et springs (référentiel)|Emil]] : ici 0,8–1 s pour une arrivée est **normal** (c'est du storytelling regardé, pas de l'UI utilisée). Le feedback, lui, reste aux valeurs produit.
- Revoir la variation au ralenti : vérifier aussi le **texte** (shimmer de glyphes) pas seulement la géométrie ; un export à horloge virtuelle fluide ne dit rien de la lecture live.

## Liens
[[Stageshow - Index]] · [[Stageshow - Texte, apparitions, curseur et drags]] · [[Emil - Chorégraphie (choreograph)]] · [[Easing]] · [[Timing et durées]] · [[Remotion]] · [[Rythme et sync audio]]

## 💎 À retenir
10–16 s, 3–5 beats, payoff tenu 2 s, rien d'immobile > 3 s, reset causé ou invisible, données jamais rembobinées. Deux courbes lentes pour raconter (`0.45, 0, 0.1, 1` voyage ; `0.25, 0.8, 0.25, 1` arrivée 0,8–1 s), mais le feedback garde la vitesse du vrai produit.
