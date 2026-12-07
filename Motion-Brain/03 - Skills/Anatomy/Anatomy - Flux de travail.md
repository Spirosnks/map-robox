---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy/blob/main/SKILL.md
licence: MIT
tags: [motion, workflow, illustration-technique, isometrique, explainer, methode]
---
# Anatomy - Flux de travail

> Les **dix étapes** d'une figure Anatomy, dans l'ordre. Écrire le concept et la liste de pièces **avant toute géométrie** : l'essentiel de la qualité se décide là.

## Quand l'utiliser
- Pour conduire (ou cadrer avec un client) la production d'une figure explicative interactive.
- Comme trame générique « vérité → objet → pièces → géométrie → mouvement → preuve ».

## Règles clés

### 1. Dimensionner avant de commencer
| Taille | Contenu | Durée annoncée | Conduite |
|---|---|---|---|
| **Figure** | un mécanisme, **40–80 pièces**, SVG + au plus une couche WebGL | 30–90 min | construire sans demander |
| **Hero** | objet dense, plusieurs couches WebGL ou un sujet 3D, **80–150 pièces** | 2–4 h | le dire, puis construire |
| **Epic** | véhicule, bâtiment ou usine entiers, ou 3D sur plusieurs sujets | ≥ 6 h | **ne pas démarrer** : donner l'estimation, proposer une version Hero, lister ce que la version complète ajouterait |

Quelle que soit la taille : une **page qui s'ouvre dans le navigateur dans la première heure**, puis approfondir. Prévenir quand une étape dépasse deux fois sa part.

> Contradiction entre versions : le `SKILL.md` copié dans le vault annonce 30–90 min pour une Figure ; le CHANGELOG du dépôt (section *Unreleased*) indique qu'une Figure **n'annonce plus de durée** à l'utilisateur, l'estimation étant souvent bien plus longue que le build réel.

### 2. La vérité d'abord
Rassembler les vrais nombres et comportements (tailles, quantités, seuils, courbes). Écrire le modèle en petit module pur et tout piloter depuis lui.

### 3. Inventer l'objet
Machine, outil, instrument ou meuble dont le mécanisme correspond **un à un** au concept. Dire en une phrase ce qui bouge et ce que ça signifie. Voir [[Anatomy - L'objet est l'explication]].

### 4. Liste de pièces
≥ 40 pièces groupées : base, structure, mécanisme, commandes, sujet.

### 5. Planifier le monde
Unités monde ≈ 1 px ; plans en rectangles arrondis `{x, y, w, d, r}` et cercles ; caméra azimut 45° (35–60°), élévation 30° ; `fitProjection(...)`.

### 6. Construire la géométrie une fois
Précalculer chaque path statique dans un module de géométrie. Les pièces mobiles sont construites une fois au repos et déplacées par `translateAlong` ; seules les pièces dont la **forme** change sont reconstruites par frame.

### 7. Peindre du fond vers l'avant, du bas vers le haut
`depthOf`, coupe des pièces enveloppantes ; dès qu'il y a tuyaux, câbles et pièces rondes : `A.recorder` → `A.settle` → `A.auditOrExit`. Voir [[Anatomy - Ordre de peinture et ombrage 4 tons]].

### 8. Encadrer
La carte : `Fig n`, titre, indice, readout live ; légende et texte vrai dessous.

### 9. Rendre vivant
Suivi exponentiel ou vrais ressorts, tour d'inactivité, pointeur et clavier, arrêt hors écran, immobile sous reduced motion. Voir [[Anatomy - Mouvement et interaction]].

### 10. Vérifier en critique
Captures bureau / 390 px / survol / mouvement ; audit à zéro ; fins de lignes à zéro ; gros plans 4× de chaque jonction dans les deux thèmes ; planches ralenties pour les shaders. Voir [[Anatomy - Audits et vérification]].

### Choisir la sortie
- **HTML autonome, SVG statique, article, site non React** : script Node de build (`solidSvg`, `lineSvg`, `dotsSvg`, `wireSvg`, `faceTextSvg` → `figureSvg` → `plateHtml` → `pageHtml({ script: kitScript() + live })`). SVG seul : `figureSvg({ standalone: "dark" | "light" })`.
- **React / Next.js** : copier `kit/` dans le projet, géométrie en `.ts` purs, art statique en composant serveur, un composant `"use client"` qui bouge les choses.

## Patterns / Code
Déroulé du banc d'essai (`walkthrough.md`) : vérité (`rig.ts`) → objet (« un banc d'essai ») → 53 solides listés par groupe → caméra azimut 57°, viewBox 600 × 340, pad 34 → `geometry.ts` (statique) + `pose.ts` (par frame) → ordre de peinture en 17 couches → boucle unique, tour, clavier, aria → carte « Fig 6 · Press and pull ».

```sh
/anatomy explain how a token bucket rate limiter works, interactive
```

## Pièges à éviter
- Commencer par la géométrie.
- Démarrer un Epic sans l'accord explicite de la personne.
- Reporter la vérification à la fin d'une longue session : avoir une page ouvrable dès la première heure.
- Des mots dans le dessin : tout va dans la carte, la légende ou le texte dessous.

## Liens
[[Anatomy - Index]] · [[Anatomy - Exemples]] · [[Anatomy - Kit iso (solides, lathe, tube, WebGL)]] · [[Hairline - hairline-create]] (même logique en 5 étapes, version légère) · [[Général - Brief à rendu motion design]] · [[Général - Boucle de revue par planches contact]]

## 💎 À retenir
- Ordre immuable : **dimensionner → vérité → objet → pièces → monde → géométrie → peinture → carte → mouvement → preuve**.
- Annoncer la taille (Figure / Hero / Epic) et refuser de lancer un Epic sans feu vert.
- Une page qui s'ouvre dans la première heure, puis on densifie.
