---
type: skill
source: wheresryan22/anatomy
url: https://skills.wheresryan.sh/anatomy
licence: MIT
tags: [motion, svg, isometrique, illustration-technique, interaction, webgl, explainer, index]
---
# Anatomy - Index

> **Anatomy** (wheresryan22) : skill qui fait construire à un agent des **figures SVG isométriques interactives, très détaillées**, expliquant une idée technique sous la forme d'un **vrai objet physique** (banc d'essai, comparateur à cadran, meuble à tiroirs, serrure, moteur-fusée). Kit sans dépendance (Node 20.10+), sortie HTML autonome ou React/Next, shaders WebGL optionnels dans la même perspective, mode 3D bêta, export PDF A4.

## Quand l'utiliser
- Figure explicative pour une doc, un article, une landing : « comment marche un cache, un rate limiter, un ressort ».
- Illustration technique « premium » façon Linear, monochrome, avec lecture en direct (readout) et tour automatique.
- Vue éclatée interactive d'une machine.
- Pas pour : graphiques de données (ce n'est pas une lib de charts), personnages, cartes exactes ; une figure se construit en une longue session (voir [[Anatomy - Limites et mode 3D]]).

| Sujet | Note |
|---|---|
| La règle fondatrice, la table concept → objet, les anti-patterns | [[Anatomy - L'objet est l'explication]] |
| Le kit : caméra, solides, pièces, lathe, tube, couche WebGL | [[Anatomy - Kit iso (solides, lathe, tube, WebGL)]] |
| Ordre de peinture (painter's order) et ombrage en 4 tons, thèmes | [[Anatomy - Ordre de peinture et ombrage 4 tons]] |
| Mouvement : suivi exponentiel, ressorts, tour, éclaté, enveloppes | [[Anatomy - Mouvement et interaction]] |
| Audits : géométrie, fins de lignes, captures 4×, check-list | [[Anatomy - Audits et vérification]] |
| Les huit exemples livrés | [[Anatomy - Exemples]] |
| Les dix étapes, tailles Figure / Hero / Epic | [[Anatomy - Flux de travail]] |
| Limites, mode 3D bêta, impression A4, galerie | [[Anatomy - Limites et mode 3D]] |

Dérivé « film produit » : [[Anatomy Reveal - Index]]. Source : [[wheresryan22-anatomy]]. Copie brute : `90 - Raw/wheresryan22-anatomy/`.

## Règles clés
- **L'objet est l'explication** : ni boîtes, ni flèches, ni étiquettes ; une machine reconnaissable faite de **beaucoup de petites pièces précises** (≥ 40).
- **Vérité d'abord** : readout, mouvement et légende sortent du **même modèle** pur.
- **Solides opaques peints du fond vers l'avant**, ombrés en **4 tons** + dessus plus clair ; **un seul accent `lit`**.
- **Chaque ligne aboutit** sur une face, une autre ligne ou un point terminal.
- **Mouvement calme** : suivi exponentiel τ **0,1–0,3 s** ou vrais ressorts ; tour d'inactivité après **1,4 s**, reprise **3,6 s** après la dernière interaction.
- **Vérifier en critique** : zoom 4× sur chaque jonction, dans les deux thèmes, audit à zéro.

## Patterns / Code
```sh
npx skills add wheresryan22/anatomy -g
/anatomy explain how a token bucket rate limiter works, interactive
node examples/dial-indicator/build.mjs --light   # le plus petit exemple, ~300 lignes
```

## Pièges à éviter
- Plaques empilées abstraites, ou une grande dalle nue : les deux échecs classiques.
- Régler l'ordre de peinture « à l'œil » sur une figure dense (323 erreurs de profondeur sur le premier Raptor).
- Coller en thème clair un glow conçu pour le sombre (« fumée d'encre rouge »).

## Liens
[[Hairline - Index]] (même famille, version minimaliste au trait) · [[Anatomy Reveal - Index]] · [[Easing]] · [[Timing et durées]] · [[Accessibilité du mouvement]] · [[Composition et hiérarchie]] · [[Three.js]] · [[Général - Boucle de revue par planches contact]]

## 💎 À retenir
Anatomy est une **méthode d'illustration explicative** autant qu'un kit : inventer l'objet dont le mécanisme *est* le concept, le construire en pièces vraies, le faire bouger selon son vrai modèle, puis le prouver (audit géométrique + gros plans 4×). Hairline en est le cousin minimal ; Anatomy Reveal en tire un film produit.
