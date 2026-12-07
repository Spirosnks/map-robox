---
type: skill
source: lucasmarkes/hairline
url: https://hairline.lucasmarkes.com/skills
licence: MIT
tags: [motion, svg, isometrique, interaction, pointer, empty-state, micro-interaction, index]
---
# Hairline - Index

> **Hairline** (Lucas Marques, v0.5.1) = un package npm de **33 figures isométriques en trait fin** qui répondent au pointeur (`@lucasmarkes/hairline`, React + vanilla, zéro dépendance) **et** deux skills pour agents qui fabriquent de nouvelles figures dans le même style, sur le même moteur : `hairline-create` (depuis une idée) et `hairline-adopt` (depuis un SVG existant). Sortie : **un seul fichier HTML** autonome.

## Quand l'utiliser
- Illustration interactive **légère** pour un site, une doc, un **empty state** (« aucun résultat », « rien ici »), une carte de fonctionnalité : un objet de bureau (tiroir, tamis, rack, clavier…) qui réagit au survol.
- Quand on veut du *motion* UI **sobre, monochrome, à un seul accent** — l'opposé de l'illustration colorée.
- Pas pour : une vidéo (c'est du SVG live, à filmer si besoin), un schéma technique dense (→ [[Anatomy - Index]], même famille de rendu mais beaucoup plus détaillée).

| Sujet | Note |
|---|---|
| Les dix règles (hit, stagger, reach, accent, rest, ordre de peinture, coût, deux horloges, arrondis, pas de mots) | [[Hairline - Les dix règles]] |
| Skill `hairline-create` : concept → build → check → hand-over → ajustements | [[Hairline - hairline-create]] |
| Skill `hairline-adopt` : partir d'un SVG (logo, icône) | [[Hairline - hairline-adopt]] |
| Le package : 33 figures, 5 options, thème, empty states | [[Hairline - Package (33 figures, options, thème)]] |

Source : [[lucasmarkes-hairline]]. Copie brute : `90 - Raw/lucasmarkes-hairline/`.

## Règles clés
- **Un objet, pas un diagramme** : un pipeline de déploiement n'est pas des boîtes et des flèches, c'est peut-être une **volée d'écluses**.
- **Une figure = une idée = un geste = une variable** pilotée par le pointeur ; un **slider d'intensité** (0 → 1) règle l'ampleur de la réponse.
- **Palette = un trait en quatre poids** (`hi`, `sil`, `mid`/défaut, `lo`) ; **aucune couleur, aucun remplissage, aucune ombre** : le seul surlignage est le passage d'un trait au trait brillant.
- **Deux horloges** : choix discret → tween **700 ms** sur `cubic-bezier(.32,.72,0,1)` ; position continue → **ressort k 100 · c 18 · m 1**.
- **Stagger par distance** : `delay = |i − a| × step`, step **30–60 ms**.
- **Le repos est la vignette** : la pose de repos doit être composée (dune, inclinaison, léger éclaté) et porter une marque brillante.
- Cadre fixe : viewBox **400 × 320**, caméra `Cam(45, 0.5, S)` (vue 2:1), figure centrée vers (200, 166), **≤ 200 lignes**, lisible à **240 px**.

## Patterns / Code
```sh
npx skills add lucasmarkes/hairline        # installe les deux skills
/hairline-create a rate limiter            # → hairline-<nom>.html
/hairline-adopt deploy.svg the pointer's height is the thrust
```

## Pièges à éviter
- Ajouter un label, un chiffre, une flèche dans le dessin (règle 10) ; ajouter une couleur ou une lueur (règle 04).
- Écrire son propre `requestAnimationFrame` / timer / animation CSS (règle 07).
- Tester le pointeur contre la pose affichée → boucle de scintillement (règle 01).
- Retoucher le moteur (`kernel.js`) ou la page (`bench.html`) : « la figure a tort, change la figure ».

## Liens
[[Anatomy - Index]] (même famille : isométrique, objet = explication) · [[Easing]] · [[Chorégraphie et stagger]] · [[Accessibilité du mouvement]] · [[Motion (Framer Motion)]] · [[Emil Kowalski - Index]] · [[Général - Boucle de revue par planches contact]]

## 💎 À retenir
Hairline est la version **minimaliste** de l'illustration-objet : 1 objet, 1 geste, 1 accent, 2 horloges (700 ms `(.32,.72,0,1)` / ressort 100·18·1), repos composé. Ses dix règles sont une excellente check-list pour **toute** micro-interaction SVG au survol, même hors du package.
