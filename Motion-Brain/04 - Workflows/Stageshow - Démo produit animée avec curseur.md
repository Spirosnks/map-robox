---
type: workflow
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/tree/main/stageshow
licence: MIT
tags: [workflow, demo-produit, curseur, hero, boucle, react, ui-animee, explainer]
---
# Stageshow - Démo produit animée avec curseur

> Recette pour produire une démo produit en boucle (hero de landing, carte de feature, tuile bento) où un curseur fait une chose satisfaisante dans une fausse UI crédible : **brief → still → cadrage → script en beats → motion → répétition filmée → revue neuve**. D'après la skill Stageshow (benjitaylor/skills).

## Quand l'utiliser
Hero animé, démo de feature, GIF/vidéo produit, ou l'équivalent dans [[Remotion]] (les règles de cadrage, de rythme et de boucle se transposent ; seule l'API change).

## Règles clés
### 1. Brief
- Choisir la **forme d'histoire** : « comment c'est à l'usage » (curseur + résultat sous la main), « un flow dans une app » (écrans comme un seul objet continu), « ce que fait le système » (la conséquence atterrit ailleurs, souvent sans curseur).
- Nommer le **payoff** et la **frame poster** (le beat qui raconte seul, résultat à l'écran).
- Compter les **vraies chaînes** : 3 à 7 ; le reste en placeholders.

### 2. Still d'abord
- Construire le poster à taille réelle : texte UI 11–15 px, 12 px d'inset, icônes d'un seul set, une famille de neutres + un accent, chrome du kit (jamais dessiné à la main), look = tokens du vrai produit.
- Le comparer à une capture du vrai produit à la même échelle.

### 3. Cadrage
- Layout de départ selon le support : **corner bleed** (hero à côté d'un texte), **bottom bleed** (carte/tuile), téléphone épinglé depuis le haut.
- Héros rogné de **10 à 40 %**, ≥ 2/3 de la largeur, **une gouttière**, satellites à moitié dehors, aucun coin mort, rien de vrai coupé.
- Dessiner la version **`compact` à 358 px** (viewport 390).

### 4. Script en beats
- **10–16 s**, **3 à 5 beats**, payoff tenu **2 s**, rien d'immobile > **3 s**.
- Ouvrir sur un écran fini ; entre les beats, le curseur se repose près de son prochain geste, jamais sur les mots qu'il clique (viser `x: 0.85, y: 0.6`).
- Un `a.mark('nom')` par beat.

### 5. Motion
- Narration : voyage `cubic-bezier(0.45, 0, 0.1, 1)`, arrivée `cubic-bezier(0.25, 0.8, 0.25, 1)` sur 0,8–1 s ; stagger 40–80 ms (scène), 80–120 ms (tuiles).
- **Feedback UI à la vitesse du vrai produit.**
- Continuité : ne changer que ce qui change (`Roll`, `Count` dernier chiffre d'abord), rien ne « pop », les solides bougent au lieu de fondre, un objet = un trajet (`Fly` ≥ 600 ms, look final dans le dernier tiers).
- **Boucle** : reset avec une cause visible ou invisible ; jamais de données rembobinées ni de navigation à l'envers ; sortie en reverse stagger < 0,5 s (40–80 ms) ; couture < ~1 s.
- Reduced motion : le `poster`.

### 6. Répétition filmée
Planche-contact de toute la boucle + le début de la suivante ; chaque beat à 40–80 ms ; 390 px et chaque look ; reduced motion ; toutes les lignes « jamais intentionnelles » à 0 (`--gate`). Hors kit : exporter des images avec [[FFmpeg]] et appliquer [[Général - Boucle de revue par planches contact]].

### 7. Revue neuve
Un relecteur qui n'a vu que les frames, le gold et un brief d'une ligne : « Est-ce que cette composition pourrait être n'importe quel produit de sa catégorie ? » ; liste classée cadrage → hiérarchie → motion → polish.

## Patterns / Code
Squelette (API du kit Stageshow) :
```tsx
async function script(a: Act<S>) {
  await a.wait(600)
  a.mark('open');    await a.click({ at: 'new', x: 0.85, y: 0.6 })
  a.put({ menu: true })
  a.mark('pick');    await a.move({ at: 'item-2' }); await a.click({ at: 'item-2' })
  a.put({ menu: false, added: true })        // le résultat suit le press
  a.mark('payoff');  await a.move({ at: 'empty-area' })
  await a.wait(2000)                          // payoff tenu 2 s
  a.mark('reset');   await a.click({ at: 'undo' })   // reset avec une cause visible
  a.put({ added: false })
}
<Stage width={640} height={400} compact={{ below: 560, width: 358, height: 320 }}
  initial={initial} poster={poster} script={script} play="loop" />
```
(Squelette illustratif écrit pour cette note avec l'API documentée ; les noms de cibles sont fictifs.)

## Pièges à éviter
- Appliquer les durées d'UI d'Emil au récit (trop nerveux) ou les durées de récit au feedback (trop mou).
- Une fenêtre entière centrée avec des marges égales : elle « flotte ».
- Une étincelle ou du violet pour signifier l'IA ; un logo inventé ; un emoji en icône.
- Faire taire un détecteur en cachant ou marquant la chose visée.

## Liens
[[Stageshow - Index]] · [[Stageshow - Story, boucles et rythme]] · [[Stageshow - Cadrage et composition]] · [[Stageshow - Craft de l'image fixe]] · [[Stageshow - Texte, apparitions, curseur et drags]] · [[Stageshow - Kit React (Stage, Act, pièces de motion)]] · [[Stageshow - Répétition et vérification]] · [[Remotion]] · [[Explainer - Du brief au MP4]]

## 💎 À retenir
Poster d'abord, cadrage ensuite (héros qui sort du cadre, une gouttière), 3–5 beats en 10–16 s avec un payoff tenu 2 s, deux courbes lentes pour raconter mais un feedback à la vitesse du produit, une boucle qui ne rembobine jamais, et une revue par un œil neuf sur des frames.
