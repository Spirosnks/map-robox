---
type: skill
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills/blob/main/stageshow/references/craft.md
licence: MIT
tags: [craft, ui, typographie, espacement, icones, couleur, looks, tokens, annotations, backgrounds]
---
# Stageshow - Craft de l'image fixe

> Les règles du **still** : ce que doit valoir une frame arrêtée avant toute animation (le poster, la vignette, la version reduced motion). Retenue (3–7 vraies chaînes), typo 11–15 px, espacements au pixel, icônes d'un set (jamais à la main, jamais d'étincelle IA), couleurs, chrome fidèle, looks par tokens, fonds et annotations. Source : `references/craft.md`, `looks.md`, `backgrounds.md`, `annotations.md`.

## Quand l'utiliser
Pour construire ou juger n'importe quelle UI factice destinée à une vidéo, une démo ou un explainer. C'est aussi une excellente checklist de « faux produit crédible » pour [[Remotion]].

## Règles clés
### Retenue
- **Compter les vraies chaînes** : titre, chose agie, texte tapé, résultat → **3 à 7**. Le reste = `Bar` (placeholder). Mais un budget de mots n'est pas un budget d'éléments (un calendrier a besoin d'une semaine peuplée).
- **Les barres sont le remplissage, le sujet est en mots** : des barres là où l'œil se pose = inachevé. Là où l'histoire touche une liste : **2–3 vraies lignes**, au plus autant de barres.
- **Un seul nombre a le droit d'être grand.** Largeurs de placeholders variées (60, 45, 70, 52).
- Garder le **contenu signature** du domaine (pochettes, vignettes, avatars). Avatars nommés en couleur, disques gris = remplissage.
- **Dire une fois.** Pas de masthead pour un nom fictif ; le nom du produit seulement si le vrai produit l'afficherait là.
- **Simplifier avant de polir**, juger la **silhouette** à taille vignette avant les détails.

### Typographie
- Tailles réelles **11 à 15 px** de texte UI, mises à l'échelle par la scène ; jamais 7 px.
- `line-height` ≥ **1.3** pour le petit texte ; **une famille** (celle du produit ou la pile système) ; mono seulement pour code/identifiants/chiffres alignés.
- **Sentence case** ; hiérarchie par l'espace et **un** cran de graisse. Pas de vrais `h1`–`h6` dans une app factice (elle vit dans le plan d'une page hôte).

### Espacements (valeurs vérifiées par `film.mjs`)
| Règle | Valeur | Ligne de film |
|---|---|---|
| Mots / bord de fenêtre, carte, ligne survolée | **12 px** (alerte < 8) | `tight inset` |
| Padding de ligne | **12 px** (8 en liste dense) | `fat row` si 3× plus haute que ses mots |
| Titre au-dessus du sous-titre | **4–6 px** d'encre (lh 1.3 + 2 px) | `tight stack` / `loose stack` |
| Bouton sous un champ ou une ligne | **8–12 px** | `tight control` |
| Texte / boîte voisine | `gap` fixe **8–12 px**, jamais `space-between` | `touching` |
| Point, badge, anneau | **6 px** de dégagement, dans l'inset | `tight mark` |
| Bords presque tangents (1–3 px) | aligner exactement ou ≥ 8 px | `near-tangent` |
- Formes imbriquées : **rayon extérieur = rayon intérieur + padding**.
- Centrer un label sur ses lettres : `text-box: trim-both cap alphabetic`.
- Un montant centré centre **ses chiffres** ; le symbole monétaire pend à gauche (`right: 100%`).
- Un anneau de progression = **une piste + un arc**, bouts ronds.

### Icônes et logos
- **Les icônes viennent d'un set, jamais de la main** (le glyphe dessiné à la main est le premier signe d'une UI générée) : celui du produit, sinon kit `Icon filled` pour Apple, Material Symbols pour Android, sinon Phosphor, Iconoir, Radix, Tabler, Heroicons ; Lucide **délibérément, jamais par réflexe**.
- **Une famille, une graisse, une taille (14–16 px)** par scène ; à 14 px et moins, **pleines** ; une couleur opaque, pas de duotone.
- **Les emoji sont du contenu, jamais des icônes.**
- **Pas d'étincelle, de baguette ou d'étoile pour l'IA, et pas de violet comme couleur IA** : montrer ce que fait l'IA.
- **Pas de logo inventé** (une lettre dans un carré coloré = `invented mark`) : vraie marque (`BrandMark`) ou wordmark texte.
- Centrer un triangle play en le décalant vers sa pointe d'**un sixième** de sa largeur.

### Couleur et looks
- **Une famille de neutres, cinq encres et un accent** ; les couleurs de statut signifient un statut.
- Pas de bordure tonale redondante ; un dégradé ou un glow sert l'histoire ou disparaît.
- **Le héros n'est pas cerclé** pour le désigner (un anneau d'accent = un état de focus que personne n'a donné).
- Un bouton plein garde sa couleur au survol (un cran de sa propre couleur, jamais un gris).
- **Rien de translucide ne se chevauche** (`onion skin`).
- Vérifier **chaque look** : `theme` (light, dark, blueprint, glass), `palette` (accent, mono), `fidelity` (minimal, standard, realistic). Une passe claire ne prouve pas le sombre.
- **Looks = tokens CSS** : surfaces (`--ss-canvas`, `--ss-surface`…), texte (3 niveaux), accent, statut, `--ss-font`, rayons **6 / 8 / 10 / 12 / 999**, densité `--ss-control` **34** et `--ss-row` **26**. Depuis un codebase : lire ses tokens (CSS vars, config Tailwind), les mapper, écrire un fichier de look ; depuis un site public : lire les **styles calculés** d'un bouton, d'un champ, d'un menu, d'une carte (les valeurs, pas les assets).

### Chrome et appareils
- **Ne jamais dessiner le chrome d'une plateforme de mémoire** : ouvrir l'app réelle ou une capture.
- Barre de fenêtre fixe à **38 px** (64 px seulement pour une vraie toolbar icône + label).
- Messages sur iPhone garde ses conventions (bulles bleues envoyées, grises reçues, + et micro).
- Rien sous la Dynamic Island ; jamais rétrécir l'horloge iOS ; un téléphone est **allumé dès la première frame**.

### Fonds et annotations
- Choisir le fond pour ce qu'il fait : uni/teinté (UI dense), champ coloré ou motif (image clairsemée), dégradé (direction choisie), matière (papier, verre, métal), photo **licenciée**, sombre.
- **Leader** = trait fin à deux extrémités nettes : **1 px** (1,5 px à l'échelle hero), encre discrète, finit **4–6 px avant** l'objet sur un **point de 4 px**, droit ou avec un seul coude.
- Une relation = une couleur ; requête en trait plein, accusé de réception en pointillé ; les points qui défilent seulement **pendant** que des données circulent.

## Patterns / Code
```css
.look-acme .ss-stage {
  --ss-accent: #5b5bd6;
  --ss-font: "Inter", system-ui, sans-serif;
  --ss-radius-md: 6px;
  --ss-control: 32px;
}
.look-acme .ss-stage[data-theme="dark"] { --ss-surface: #18181b; }
```
Vérification d'un look : un still de la démo **à côté d'une capture du vrai produit, à la même échelle** ; accent, température des gris, rayons et typo doivent correspondre au premier coup d'œil.

## Pièges à éviter
- « Faute de photo licenciée, choisir une autre nature de tuile » : jamais de scène dessinée en SVG/CSS qui se fait passer pour une photo.
- Une carte de paiement garde son anatomie (puce ≈ 1/8 de la largeur, au tiers de la hauteur).
- Corriger un débordement en ajustant le contenu, pas en élargissant le conteneur.
- Lien entre craft et motion : un glyphe impair dans une boîte paire « saute » à la fin d'un mouvement (`half-pixel glyph`).

## Liens
[[Stageshow - Index]] · [[Stageshow - Cadrage et composition]] · [[Stageshow - Répétition et vérification]] · [[Emil - Skills UI hors motion]] · [[Hallmark - Index]]

## 💎 À retenir
Une frame arrêtée doit pouvoir être le poster : 3–7 vraies chaînes, du texte UI à 11–15 px, 12 px d'inset, 4–6 px entre titre et sous-titre, des icônes d'un seul set, une famille de neutres + un accent, et zéro marque inventée, emoji-icône ou étincelle IA.
