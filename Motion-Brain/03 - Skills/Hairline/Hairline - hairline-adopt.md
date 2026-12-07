---
type: skill
source: lucasmarkes/hairline
url: https://hairline.lucasmarkes.com/skills
licence: MIT
tags: [motion, svg, isometrique, logo, interaction, pointer, skill, agent]
---
# Hairline - hairline-adopt

> Skill pour agent (`/hairline-adopt <fichier.svg> [ce que fait le pointeur]`) : part d'un SVG existant (icône, logo, illustration) et **reconstruit** son objet en figure Hairline isométrique qui répond au pointeur. Elle n'anime jamais le SVG et ne le décalque jamais : le dessin donne l'**identité**, la figure est refaite en solides avec ses proportions.

## Quand l'utiliser
- Donner vie à un logo ou une icône existante sans perdre sa reconnaissance.
- Empty state « de marque » : la marque devient l'objet (une fusée qui décolle pour « aucun déploiement »).

## Règles clés
- **Entrée** : un seul `.svg` (plusieurs → une figure à la fois, demander lequel d'abord) ; le geste est optionnel.
- **Délégation** : la skill invoque `/hairline-create` avec le chemin du fichier et les mots de la personne sur le geste. L'étape 0 de [[Hairline - hairline-create]] lit le dessin et **fige l'objet et ses pièces** ; les concepts ne diffèrent plus que par le geste (ou, si le geste est donné, par la forme et le read-out).
- **Lecture** (`read.mjs`) : écrit `hairline-<nom>-source.png` (le SVG tel qu'il apparaît) et `hairline-<nom>-source.txt` (la fiche : viewBox, titre, ids, boîte de l'encre, une ligne par forme peinte avec sa boîte, son centre, sa peinture et sa relation aux formes voisines).
- **Cinq questions avant tout concept** (`source.md`) :
  1. **Quel est l'objet ?** Un mot, d'après l'image, *avant* de lire la fiche. Si image et fiche divergent, **l'image gagne** (les ids sont ce que l'auteur a tapé, l'image ce qu'il a dessiné).
  2. **Quelles pièces en font cet objet ?** Deux ou trois, en pointant les lignes de la fiche (`#1 le corps, #3 et #4 les ailerons, #5 la flamme`).
  3. **Quelles proportions doivent survivre ?** Le ratio de la boîte d'encre et les 2–3 relations qui pèsent le plus (ailerons à la base, chacun large d'un tiers du corps). Ce sont les nombres qui vont dans `rings` et `prism`.
  4. **Qu'est-ce qui est décoration ?** Ombres, lueurs, doubles contours : dehors. Ce que le SVG disait en couleur, la figure le dit avec **une** marque brillante.
  5. **Que répond l'objet ?** Ce qu'une main ferait avec lui ; piocher dans les « six réponses éprouvées ».
- **Ce que la fiche ne peut pas dire** : la **profondeur** (le SVG est plat : décider ce qui est debout et ce qui est couché), **quelle pièce répond** (préférer le concept où la pièce qui répond est aussi celle qui trahit l'objet), **à qui c'est**.
- **Vérification** : `look.mjs --source <fichier.svg>` ajoute une rangée à la planche, le dessin d'origine à côté de la pose de repos, à la même taille (question 14 : quelqu'un qui connaît le dessin nomme la figure sans qu'on le lui dise).
- **À dire** : en proposant les concepts, d'abord une ligne sur *ce qu'on a lu* et les pièces gardées. Si la personne corrige, relire à sa façon avant de construire.

## Patterns / Code
```sh
/hairline-adopt deploy.svg the pointer's height is the thrust; raised high enough, the rocket lifts off
/hairline-adopt linear.svg the stripes are lanes: point up across them, and the issues move lane to lane until they are done
```
Exemples publiés (pages autonomes sous `https://hairline.lucasmarkes.com/skill/`) : `hairline-deploy-liftoff.html`, `hairline-firecrawl-reader.html`, `hairline-resend-belt.html`, `hairline-linear-cycle.html`, `hairline-cursor-tab.html`. Chacune a demandé « quelques tours de changements » après la première ligne.

## Pièges à éviter
- **Décalquer un path** ou copier les coordonnées du SVG : on construit un solide avec les proportions de la fiche.
- Garder une pièce décorative : deux ou trois pièces font l'objet.
- **Estampiller la marque sur une boîte** pour dire à qui elle est : construire la marque comme objet, ou la laisser dehors.
- **Marques de tiers** : la page montre la marque d'une autre entreprise ; c'est à elle (ou à son ayant droit) de décider de la publier. Les exemples du site sont présentés comme un hommage, sans affiliation. Pour un livrable client, n'adopter que des marques dont on a les droits.
- Sans navigateur : la fiche est réduite et il n'y a pas d'image ; dire explicitement que la source n'a **pas été vue dans un navigateur**.

## Liens
[[Hairline - Index]] · [[Hairline - hairline-create]] · [[Hairline - Les dix règles]] · [[Hairline - Package (33 figures, options, thème)]] · [[Composition et hiérarchie]] · [[lucasmarkes-hairline]]

## 💎 À retenir
- **Identité, pas tracés** : on garde 2–3 pièces et leurs proportions, on reconstruit tout le reste.
- L'image prime sur les métadonnées du fichier.
- Un logo qui « reste juste là » est une icône : il lui faut un geste (il atterrit, s'assemble, s'ouvre).
