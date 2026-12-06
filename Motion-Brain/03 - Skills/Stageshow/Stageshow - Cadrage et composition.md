---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/blob/main/stageshow/references/framing.md
licence: MIT
tags: [cadrage, framing, composition, bento, satellite, crop, gutter, layout, demo-produit]
---
# Stageshow - Cadrage et composition

> Comment un écran s'assoit dans son cadre décide s'il se lit comme un **plan produit** ou comme une **capture dans une boîte**. Stageshow fixe le cadrage **avant** de construire l'écran : 20 règles chiffrées, 17 layouts, des tokens d'ombre, une version `compact` à 358 px et 14 règles pour les grilles bento. Source : `references/framing.md`, `bento.md`, `backgrounds.md`.

## Quand l'utiliser
Avant le premier pixel d'une démo produit (hero, carte de feature, tuile bento), et à chaque fois qu'on déplace ou redimensionne une fenêtre. Transposable tel quel à un plan [[Remotion]] ou [[After Effects]] qui montre une UI.

## Règles clés
### Les 20 règles (condensées)
1. **Un héros**, au plus **un ou deux satellites** (reçu, téléphone, carte de détail) qui portent le propos.
2. Garder ce qui **identifie** le produit (titre, vrai chrome, lignes qui donnent une raison à l'action) ; logo et nav facultatifs.
3. **Le support choisit le premier layout** : corner bleed pour un hero à côté de texte, bottom bleed pour une carte, téléphone épinglé depuis le haut.
4. **Ne rogner que du remplissage.** Payoff, action, ce que touche le curseur et tout vrai mot restent entiers. Un bouton, une pastille ou une ombre coupés par le bord = la faute classique.
5. **Rogner 10 à 40 % du héros** hors scène : la fenêtre/le téléphone occupe **≥ 2/3 de la largeur** et sort par un bord. Les formes lisibles coupées (carte, piste de slider, rangée d'avatars) sortent d'**un tiers ou plus**.
6. **La scène masque tout** (`overflow: hidden`), un coin arrondi par bord. Les fondus sont pour les pistes qui glissent, les piles, les graphiques, et une seule fenêtre qui fond à son pied.
7. **Les satellites chevauchent le bord du héros, à moitié dehors** ; entièrement dehors → les relier par un leader de 1 px terminé par un point.
8. **Profondeur distincte** : `--ss-shadow-satellite` sur un satellite posé sur le héros, `--ss-shadow-ground` pour une surface seule ; ombre sur la forme, jamais sur un wrapper.
9. **Commencer à plat et de face** ; un tilt se mérite (comparer avec la version droite à taille finale). Perspective seulement sur demande.
10. **Une seule gouttière**, mesurée dans le crop final ; toutes les distances au bord la reprennent.
11. Une gouttière pleine ou bien au-delà : **dépasser de moins de 24 px** ou s'arrêter à quelques pixels = erreur.
12. Une fenêtre garde la forme de son appareil : entière ≥ **1,25:1** ; rognée, la partie visible est au moins carrée. Jamais écraser.
13. Ce que l'histoire ouvre reste dans le cadre, à une gouttière des bords, sur **toutes** les frames.
14. Sur une scène colorée, héros inset **8 à 20 %** des côtés et sortant par le bas.
15. **Aucun coin mort**, au repos ni pendant la boucle.
16. L'UI ancrée (popover, menu, toast) **n'est pas un satellite** : elle est là où le produit la mettrait.
17. Deux satellites = **deux natures** (une carte + un petit objet système), jamais deux cartes de même largeur sur un bord (film : `framing: twin satellites`).
18. Un satellite couvre du **chrome**, pas du contenu.
19. Surfaces liées : rôles et poids différents.
20. Une petite illustration peut demander plus d'air que l'app elle-même.

### Les 17 layouts
| Layout | Héros | Usage |
|---|---|---|
| Pinned, bottom bleed | inset 8–12 % gauche/droite/haut, 15–35 % sous le bas, centré | cartes de feature, tuiles bento |
| Corner bleed | inset 10 % haut et gauche, 15–35 % au-delà à droite et en bas | hero à côté d'un texte |
| Stage with gutters | inset 8–20 % sur fond coloré, sort par le bas | moments de marque |
| Satellite focus | héros rogné fort ; satellite 30–40 % de sa largeur qui porte l'histoire | une notification, un reçu, un diff |
| Wide hero | fenêtre 900–1100 px à 1:1, sort en bas (et souvent sur les côtés) | hero pleine largeur |
| Row of windows | 3–4 fenêtres même hauteur, les externes coupées | agents, onglets, sessions |
| Device pair | desktop ~75–80 % de large ; téléphone à cheval sur la droite (≈ 1/3 dehors) dès la frame 1 | histoires cross-device |
| Many of one | grille d'une même petite chose qui sort de tous les bords, une seule tuile en focus | previews, déploiements, templates |
| Fade crop | fenêtre qui fond sur son dernier tiers (masque) | quand un bord couperait arbitrairement |
| Close-up | fenêtre entière agrandie **1,3–1,6×** | une carte sur un seul contrôle |
| Panel over product | panneau de réglages à cheval sur la marge + un leader neutre | un réglage et son effet |
| Overlapping windows | une carte sans chrome devant, son bord sur une ligne structurelle | deux vues d'un même évènement |
| Stacked cards | deux composants même largeur, **12 px** d'écart | un réglage au-dessus de ce qu'il pilote |
| Opposite corners | copie en bas à gauche, produit accroché au coin haut-droit | tuile bento avec une ligne de texte |
| Tilted stack | 3 cartes à **−6°, 4°, −2°**, décalées 12–20 px | papier (reçus, tickets) : le seul endroit où le tilt se mérite |
| Corner chip | petite pastille centrée sur le coin, à moitié dehors | un fait vivant (personnes en ligne, statut) |
| Monochrome row | 3 fenêtres en niveaux de gris, fondues au pied | clients, intégrations |

### Petits formats et page
- **La page est le fond** : « page blanche » = scène transparente, pas de plaque derrière l'appareil. Entière et centrée avec de l'air sur 4 côtés, une fenêtre **flotte** (le défaut que ce fichier combat). `unframed` seulement si le développeur le demande.
- **`compact` est un second design, pas un écrasement** : **358 px** dans un viewport de 390 (`compact={{ below: 560, width: 358, height: 320 }}`) ; recadrer plus serré, retirer ou empiler un satellite.
- Une carte seule dans une colonne de 680 px veut **500–560 px** de large (texte lu à 15–20 px).
- Téléphone satellite : **≥ 40 % de la largeur visible de la fenêtre** et ≥ 220 px ; plutôt sortir par le bas que rétrécir. Notifications à la vraie proportion iOS (bannière = écran moins 18 pt de chaque côté, jamais coupée). Un téléphone rogné en haut perd barre de statut **et** nav ensemble.
- Fondus : masque de **32 px** sur une piste, ou les derniers 25–30 % d'une pile (`--ss-fade`, 64 px par défaut). Toujours un **masque**, jamais un overlay de couleur ; une seule fenêtre fondue par scène.

### Bento (14 règles, l'essentiel)
- **Pas toutes les tuiles en UI** : environ **1/3 à 1/2** ; le reste = stat, phrase, objet, diagramme, collection, photo (licenciée, jamais un « paysage » en CSS).
- **Un héros** (2 colonnes ou 2 rangées). Une tuile UI montre **un composant**, pas une fenêtre ; le chrome de fenêtre apparaît **au plus une fois** par grille.
- **Voisins contrastés** en damier ; deux crops de fenêtre jamais côte à côte.
- Tuile stat : **48–72 px**, un vrai chiffre (pas de « 10x »), unité sur la même ligne (`white-space: nowrap`).
- Copie courte, **hors de l'image**, en type de page **17–24 px** ; run-in « **Titre.** suite grise ».
- Même rayon, gap, padding et position de copie pour toutes les tuiles ; la variété est dedans.
- **Rien ne se répète** d'une tuile à l'autre (chaîne, avatar, couleur).
- **Le motion a un seul leader** : dans une grille de support, chaque tuile fait **une** petite chose, jouée une fois au scroll avec un stagger de **80–120 ms** en ordre de lecture, ou au survol.
- **Un `Stage` par tuile, à 1:1** ; jamais tout le grid dans un seul Stage (une grille de 1000 px dans une colonne de 630 dessine des titres de 15 px à 9,5 px).
- Planifier la grille dans un tableau (tuile, span, nature, la chose unique, mots) avant de construire. Layout par défaut : « Hero and strip » (2/3 + 1/3 puis 3 égales).

## Patterns / Code
```tsx
<Stage width={656} height={340} initial={{}} className="my-well">
  {() => (<>
    <Window url="dashboard.northwind.co" className="hero"
      style={{ position: 'absolute', left: 129, top: 24, width: 720, height: 420 }} />
    <div className="satellite" style={{ position: 'absolute', left: 24, top: 150, width: 210 }} />
  </>)}
</Stage>
```
```css
.my-well .ss-stage { overflow: hidden; background: var(--ss-well); border-radius: 12px; }
.my-well .hero { box-shadow: var(--ss-shadow-hero); }
.my-well .satellite { box-shadow: var(--ss-shadow-satellite); border-radius: 10px; background: var(--ss-surface); }
```
Tokens d'ombre : `--ss-shadow-hero` (une seule pour les fenêtres héros d'une page), `-window` (défaut de `Window`, plus discret), `-satellite` (plus serré, car une ombre large bave sur une fenêtre blanche), `-ground` (filet + longue chute faible), `-float` (popovers), `-card`, `-lift` (objet porté).

## Pièges à éviter
- Une fenêtre entière centrée avec des marges égales sur un hero : elle **flotte**.
- Bouger une fenêtre sans re-vérifier le crop et refilmer toute la boucle.
- Fondre un côté, fondre le contenu focal, fondre deux fenêtres.
- Sur fond sombre, la profondeur vient d'une **surface plus claire** (`--ss-raised`), pas d'une ombre.
- Le Close-up (1,3–1,6×) est le seul endroit où agrandir : sinon le héros reste **en proportion d'un vrai écran** (« Nothing outsized »).

## Liens
[[Stageshow - Index]] · [[Stageshow - Craft de l'image fixe]] · [[Stageshow - Répétition et vérification]] · [[Stageshow - Démo produit animée avec curseur]] · [[Hallmark - Index]]

## 💎 À retenir
Un héros qui sort du cadre (10–40 % rogné, ≥ 2/3 de la largeur), une seule gouttière partout, des satellites à moitié dehors et de nature différente, rien de vrai coupé, aucun coin mort, et une version `compact` dessinée pour 358 px. En bento : moins d'UI qu'on croit, un seul héros, voisins contrastés, un `Stage` par tuile.
