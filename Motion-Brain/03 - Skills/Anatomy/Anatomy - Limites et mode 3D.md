---
type: skill
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy#limits
licence: MIT
tags: [motion, limites, 3d, impression, pdf, galerie, isometrique, performance]
---
# Anatomy - Limites et mode 3D

> Ce qu'Anatomy **ne fait pas**, ses prérequis, et ses trois à-côtés : le **mode 3D bêta** (pièces qui tournent vraiment), l'**impression A4** et la **galerie communautaire**.

## Quand l'utiliser
- Avant de promettre une figure : vérifier que le sujet a un mécanisme, que l'environnement a Node et Chrome, et que le temps est là.

## Règles clés

### Limites déclarées (README)
- **Ce n'est pas une bibliothèque de graphiques** : pas d'axes, de séries ni de tracés de données. Les nombres apparaissent en readout live et dans les vraies tailles des pièces.
- **Elle dessine machines, instruments, outils et meubles.** Pas de personnes, pas de cartes exactes. Une idée sans mécanisme sortira plus faible.
- **Lente exprès** : une figure prend une longue session (liste de pièces, géométrie, audit, gros plans). Le build du Raptor prend quelques minutes ; un audit d'orbite 3D complet **15 à 20 minutes pour 30 pièces**.
- **Les shaders exigent WebGL** ; sans lui le SVG se lit encore, et sous reduced motion toute figure s'immobilise.

### Prérequis
| Besoin | Pour |
|---|---|
| Claude Code (écrite pour lui) ; charge aussi dans OpenCode, Codex, Antigravity, MiniMax Code | tout |
| **Node.js 20.10+**, modules natifs seulement | builds, kit, vérifications |
| **Chrome ou Chromium** (`CHROME_PATH` sinon) | `capture.mjs`, `drive.mjs`, `lines.mjs`, `turn-check.mjs` |
| React 18+ | sortie React seulement |

### Mode 3D (bêta)
À utiliser quand **une pièce qui bouge en profondeur est l'idée** : un cadran qui tourne, des doigts qui fléchissent, un morceau qui se détache. Le reste de la figure reste de l'art statique.
- Chaque frame, des primitives **convexes** du kit sont re-projetées et ré-ombrées ; une rotation de θ = le dessin du kit à l'azimut `a − θ`.
- L'ordre vient de **plans séparateurs** ; l'audit d'orbite prouve l'absence de cycle à tout angle.
- Tubes vifs : cintrage **R ≥ 2r / sin²(e − θmax)** (8r à plat, 21r sur une charnière de ±12°).
- Matériaux qui remappent la rampe de tons : or, chrome, acier, gunmetal, caoutchouc, laiton, cuivre.
- Drag : suivi exponentiel **τ = 0,12 s**, capture du pointeur après ≈ 1,5° de mouvement.
- Performance mesurée : petite figure à **60 fps** ; main dense de 380 pièces ≈ **20 fps** à 1440 px et **13–15 fps** sur profil téléphone (390 px, CPU ×4), sur machine très chargée. Demi-cadence au-dessus de 14 ms par frame.
- Limites connues : pièces convexes uniquement, pas de découpe automatique (un cycle = échec d'audit), faces plates en fondu sur ≈ 8° de rotation, budget téléphone visé 30 fps.
- Statut : prouvé sur son exemple et une figure de test, **pas encore sur une figure de production**. Tourner un sujet à la fois.

### Impression A4 (`scripts/print.mjs`, version GitHub récente)
Fige des poses de la page claire en SVG vectoriel (couches WebGL en PNG 2×) et imprime un PDF A4 ou US Letter :
| Format | Pages | Contenu |
|---|---|---|
| `poster` (défaut) | 1 | nom en grand, question, chiffres clés, figure à repères numérotés, une ligne par pièce |
| `drawing` | 1 | cartouche, figure, nomenclature, spécification, encart, bande d'étapes |
| `detailed` | 2 | figure + gros plans ronds, puis chaque étape en grand avec 2–3 phrases |

Une feuille est un module `sheet.mjs` à côté de l'exemple ; chaque nombre et phrase vient du modèle de la figure. Uniquement **sur demande** d'un imprimable.

### Galerie communautaire (`scripts/publish.mjs`)
Dépôt `wheresryan22/anatomy-community`, figures HTML pures (pas React). **Seulement si l'utilisateur le demande, jamais sans son oui explicite** : `--dry-run` d'abord, relire le plan, puis `--yes`. Licence MIT ou CC-BY-4.0. La galerie rejette : appels réseau, `eval`, iframes, cookies, lecture de variables d'environnement, builds non reproductibles, figures qui bougent encore sous reduced motion.

## Patterns / Code
```sh
node scripts/print.mjs examples/raptor-engine/sheet.mjs --format all --png   # trois PDF A4
node examples/turning-dial/build.mjs --audit                                 # "turn audit passed"
node scripts/turn-check.mjs --fidelity --order --pops --lines --perf         # contrôles navigateur 3D
```

## Pièges à éviter
- Demander une figure pour un sujet sans mécanisme (une valeur d'entreprise, une personne).
- Lancer le mode 3D « parce que c'est plus beau » : seulement si la profondeur est l'idée.
- Publier dans la galerie sans accord : c'est une pull request publique sous le nom GitHub de l'utilisateur.
- La copie brute du vault vient de l'archive du site (sans `references/print.md` à l'origine) ; le dépôt GitHub est plus récent (impression, Antigravity, MiniMax).

## Liens
[[Anatomy - Index]] · [[Anatomy - Flux de travail]] · [[Anatomy - Audits et vérification]] · [[Anatomy - Exemples]] · [[Three.js]] · [[React Three Fiber]] (pour de la vraie 3D temps réel, préférer ces outils) · [[Accessibilité du mouvement]]

## 💎 À retenir
- Anatomy = **machines et instruments**, pas des charts ni des personnages ; lente par construction.
- 3D : bêta, convexe uniquement, un sujet à la fois, 15–20 min d'audit pour 30 pièces.
- Bonus : PDF A4 en trois formats et galerie communautaire, tous deux **sur demande explicite**.
