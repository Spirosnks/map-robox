---
type: skill
source: lucasmarkes/hairline
url: https://hairline.lucasmarkes.com/docs
licence: MIT
tags: [motion, svg, isometrique, react, vanilla, npm, empty-state, theme, accessibilite]
---
# Hairline - Package (33 figures, options, thème)

> `@lucasmarkes/hairline` (v0.5.1) : **33 figures isométriques au trait** qui répondent au pointeur. SVG, **zéro dépendance**, ESM uniquement. Une fonction par figure (vanilla) et un composant par figure (React). Toutes prennent les **mêmes cinq options**.

## Quand l'utiliser
- Empty states (160 à 240 px, au-dessus d'un titre et d'une action), cartes de fonctionnalité, illustrations de doc.
- Quand une figure du catalogue dit déjà l'idée : inutile de générer la sienne avec [[Hairline - hairline-create]].

## Règles clés

### Installation et usage
```sh
npm i @lucasmarkes/hairline
npx shadcn@latest add https://hairline.lucasmarkes.com/r/hairline.json   # registre shadcn
```
- **React** : `import { Terrain } from "@lucasmarkes/hairline/react"`. Chaque composant rend un `<div>`, accepte les options et tout attribut de `<div>`, transmet sa ref. L'entrée est un module client : utilisable depuis un Server Component sans écrire `"use client"`.
- **Vanilla** : `terrain(element, options)` dessine dans l'élément et renvoie `{ update(options), destroy() }`. Dans `update`, une clé à `undefined` revient à son défaut, une clé absente reste telle quelle.
- **Sans bundler** : `import { terrain } from "https://esm.sh/@lucasmarkes/hairline"`.
- Une figure remplit la largeur de son élément au ratio **5:4**.

### Les cinq options
| Option | Type / défaut | Effet |
|---|---|---|
| `intensity` | number, **0.5** | Force de la réponse, 0 (subtil) → 1 (fort). Bornée à 0…1 ; non-nombre = 0.5 |
| `theme` | `"auto"` \| `"light"` \| `"dark"`, **auto** | auto suit la page : ancêtre `.dark` ou `data-theme="dark"`, puis `color-scheme` |
| `label` | string | Nom accessible (en React, `aria-label` fait pareil) |
| `onRead` | `(text) => void` | La légende (read-out) à chaque changement ; appelée une fois au montage avec la légende de repos |
| `play` | boolean, **false** | Joue la réponse en boucle jusqu'à l'arrivée du pointeur ou du focus, reprend après. Sous `prefers-reduced-motion` la figure reste au repos |

### Thème : six custom properties
| Propriété | Clair | Rôle |
|---|---|---|
| `--hairline-plate` | `#ffffff` | Remplissage de chaque plaque. Il **cache** ce qui est derrière : doit être la couleur du fond sur lequel la figure est posée |
| `--hairline-hi` | `#232327` | Trait de ce qui est allumé |
| `--hairline-edge` | `#a4a4ac` | Silhouettes, points à mi-force |
| `--hairline-mid` | `#c3c3c9` | Tous les autres traits |
| `--hairline-lo` | `#e0e0e4` | Ce qui recule : guides, points éteints |
| `--hairline-stroke` | `0.9` | Épaisseur du trait, en px CSS **quelle que soit la taille** |

### Accessibilité
Une figure est une image avec une description remplaçable par `label`. Riffle est un groupe focusable (flèches du clavier + région live). Sous reduced motion, Phosphor et Slow se figent, et toute figure répond encore au pointeur.

### Catalogue : ce que règle `intensity` (valeurs à 0 / 0.5 / 1)
| Figure | Objet et geste | Nombre piloté |
|---|---|---|
| Riffle | 8 cartes ; celle sous le pointeur se lève, les voisines suivent | stagger 0 / 40 / 90 ms |
| Terrain | 81 piliers ; ils montent autour du pointeur, repos en dune | rayon 1,5 / 3 / 5 cellules |
| Exploded | fenêtre en 4 couches ; x ouvre l'écart, y choisit | écart 12 / 28 / 40 u |
| Phosphor | matrice 7 × 7 ; le pointeur peint, les points s'éteignent | rémanence 150 / 520 / 1500 ms |
| Slow | caisses sur un tapis ; le survol ralentit l'horloge | cadence 0,6× / 0,2× / 0,05× |
| Turntable | plateau qu'on lance ; se cale au quart de tour | inertie 200 / 650 / 1500 ms |
| Keyboard | 60 touches ; enfoncement autour du pointeur | rayon 1 / 2 / 3,5 touches |
| Elevator | 4 étages ; la hauteur du pointeur choisit l'étage | raideur 40 / 100 / 220 |
| Phone | téléphone en couches (verre, carte, batterie, coque) | écart 16 / 28 / 40 u |
| Laptop | la hauteur du pointeur règle l'écran, sur ressort | ouverture 100 / 125 / 150° |
| Terminal | historique en lignes ; la ligne survolée se lève | étalement 1 / 2 / 3,5 lignes |
| Cabinet | rack de 12 lames ; les plus proches sortent | portée 1,5 / 3 / 5 lames |
| Branches | graphe de commits ; l'historique se lève après le commit | portée 1 / 3 / 6 commits |
| Vault | porte de coffre ; crans tous les dix, les pênes se retirent | inertie 250 / 600 / 1500 ms |
| Lockers | 12 casiers ; celui survolé s'ouvre | ouverture 55 / 90 / 120° |
| Padlock | l'anse se lève à l'approche | rotation 45 / 90 / 100° |
| Patch | 24 ports ; le câble survolé se lève | rayon 1 / 2,5 / 5 ports |
| Dish | parabole sur cardan ; elle vise le pointeur | portée 30 / 50 / 70° |
| Router | les antennes penchent vers le pointeur | étalement 0,5 / 1,5 / 3 antennes |
| Loupe | loupe sur feuille réglée vide | grossissement 1,3× / 1,8× / 2,6× |
| Sieve | 3 tamis vides ; celui choisi se dégage | écart 6 / 14 / 24 u |
| Rail | portant de 7 cintres nus qui se balancent | rayon 1 / 2 / 3,5 cintres |
| Plug | la prise monte vers le mur, s'arrête avant, retombe | traction 0,35 / 0,6 / 0,9 |
| Query | point d'interrogation en barre pliée + bille | rotation 20 / 40 / 55° |
| Drawer | 3 tiroirs ; celui choisi sort, vide | tirage 12 / 22 / 34 u |
| Basket | panier en fil qui bascule, fond nu | inclinaison 8 / 16 / 28° |
| Plot | graphique à barres dont les barres sont à zéro | levée 3 / 6 / 12 u |
| Hub | hub + 8 tuiles ; la tuile survolée monte, son lien devient plein | montée 10 / 16 / 24 u |
| Relay | le chemin vers la feuille s'allume saut par saut | délai 40 / 120 / 220 ms par saut |
| Settle | 12 tuiles de travers qui se rangent en arbre | portée 90 / 120 / 150 u |
| Format | 10 lignes de travers ; le formateur les remet droites | désordre 9 / 12 / 14° |
| Rebuild | arbre de paquets ; les dépendants montent après | montée 8 / 14 / 20 u |
| Stack | pile d'appels de 5 frames | levée 22 / 34 / 46 u |

(u = unités de viewBox. Entre les trois points, la valeur suit deux segments de droite.)

Les figures pensées **empty state** : Loupe, Sieve, Rail, Plug, Query, Drawer, Basket, Plot (chacune montre un outil qui ne contient rien).

## Patterns / Code
```tsx
import { Sieve } from "@lucasmarkes/hairline/react";

export function NoResults({ onClear }: { onClear: () => void }) {
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 12, padding: 48 }}>
      <Sieve style={{ width: 200 }} label="An empty sieve" />
      <h2>No results match these filters</h2>
      <button onClick={onClear}>Clear filters</button>
    </div>
  );
}
```
```ts
import { terrain } from "@lucasmarkes/hairline";
const figure = terrain(document.getElementById("figure")!, { play: true });
figure.update({ intensity: 0.8 });
figure.destroy();
```
```css
/* Figure posée sur une carte grise : la plaque doit prendre la couleur de la carte */
.card { background: #f4f4f5; --hairline-plate: #f4f4f5; --hairline-hi: #0f62fe; }
```
(Le dernier bloc est un exemple d'usage des variables documentées ; la valeur d'accent est un choix libre. (complément))

## Pièges à éviter
- **`--hairline-plate` différent du fond réel** : les plaques « cachent » avec leur remplissage, la figure apparaît en aplats décalés.
- Compter sur l'interaction dans un empty state : la plupart des gens n'y amènent jamais le pointeur ; **la pose de repos est l'image**.
- Pour une **vidéo** : ce sont des SVG live pilotés par le pointeur. Utiliser `play: true` (ou `?play=1` sur une page générée) et filmer la page, par exemple avec le [[Moteur HTML seek(t) (Playwright + FFmpeg)]] ; le rendu n'est pas déterministe image par image (boucle rAF + ressorts). (complément)
- ESM uniquement : pas de `require`.

## Liens
[[Hairline - Index]] · [[Hairline - Les dix règles]] · [[Hairline - hairline-create]] · [[Hairline - hairline-adopt]] · [[Accessibilité du mouvement]] · [[Motion (Framer Motion)]] · [[CSS Animations et View Transitions]] · [[lucasmarkes-hairline]]

## 💎 À retenir
- 33 figures, **5 options identiques** (`intensity`, `theme`, `label`, `onRead`, `play`), 6 variables CSS.
- `intensity` ne règle qu'**un seul nombre** par figure (rayon, stagger, écart, inertie…) : c'est la leçon de design à reprendre.
- Empty state : 160–240 px, repos composé, un titre, une action.
