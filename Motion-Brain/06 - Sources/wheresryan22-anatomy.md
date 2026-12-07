---
type: source
source: wheresryan22/anatomy
url: https://github.com/wheresryan22/anatomy
licence: MIT (Copyright 2026 Ryan)
tags: [source, svg, isometrique, illustration-technique, webgl, explainer, skill, audit]
---
# wheresryan22/anatomy

> **Anatomy** : skill qui fait construire des figures SVG isométriques interactives et très détaillées expliquant une idée technique par un vrai objet physique, avec un kit sans dépendance (caméra, solides, lathe, tubes, audit géométrique, couche WebGL, mode 3D bêta), huit exemples complets et des scripts de vérification en Chrome headless. Commit GitHub analysé : `1482e84` (18 oct. 2026). Page d'origine de la liste : https://skills.wheresryan.sh/anatomy.

## Quand l'utiliser
Figures explicatives haut de gamme pour docs, articles, landings ; vues éclatées interactives ; et comme **méthode** (l'objet est l'explication, vérité d'abord, preuve par audit) transposable à toute illustration ou scène d'explainer.

## Règles clés
**Contenu**
| Partie | Fichiers |
|---|---|
| Skill | `SKILL.md` (≈ 33 ko) |
| Références | `craft.md` (50 ko), `kit.md` (68 ko), `webgl.md` (61 ko), `3d.md` (45 ko), `verify.md` (44 ko), `motion.md` (23 ko), `print.md`, `walkthrough.md`, `publish.md`, `react.md` |
| Kit | `kit/iso-kit.ts` et `.mjs`, `iso.css`, `lathe.mjs`, `tube.mjs`, `audit.mjs` (93 ko), `gl.mjs`, `turn*.mjs`, `react/draw.tsx`, `react/live.tsx` |
| Exemples | `dial-indicator`, `desk-computer`, `arcade-cabinet`, `raptor-engine`, `ripple-tank`, `test-rig`, `spot-plate`, `turning-dial` (sources, pages HTML construites, PDF A4) |
| Scripts | `capture.mjs`, `drive.mjs`, `lines.mjs`, `print.mjs`, `publish.mjs`, `turn-check.mjs`, nombreux tests `*.test.mjs` |
| Autres | `evals/`, `agents/openai.yaml`, CHANGELOG, CONTRIBUTING, SECURITY |

- Installation : `npx skills add wheresryan22/anatomy -g`. Node **20.10+**, modules natifs seulement ; Chrome ou Chromium pour les vérifications ; React 18+ pour la sortie React.
- Valeurs motion : suivi exponentiel **τ 0,1–0,3 s**, `dt` borné à 1/30 s, tour après **1,4 s** et reprise après **3,6 s**, éclaté à **1 ressort par sous-ensemble (64 / 14,2) + stagger 35 ms**, enveloppes `burst` (attaque 40–120 ms) et `settle`, courbe `cubic-bezier(.32,.72,0,1)`, trait **0,6 px**.
- **Aucun script du dépôt n'a été exécuté** pour ce vault.

**Deux versions lues** : la copie brute du vault vient de l'archive distribuée par le site (`SKILL.md` de 31 ko, sans impression) ; le dépôt GitHub est plus récent (impression A4 `print.mjs` et `references/print.md`, support Antigravity et MiniMax Code, et une Figure qui n'annonce plus de durée). `references/print.md` a été ajouté à la copie brute depuis GitHub.

**Qualité : 5/5**
- ➕ Documentation exceptionnelle où chaque règle est rattachée au défaut réel qui l'a enseignée ; kit complet et autonome ; audit géométrique qui **prouve** l'absence d'interpénétration et l'ordre de profondeur, y compris pendant l'éclatement et ses inversions ; accessibilité traitée à fond ; thème clair et sombre.
- ➖ Très long à lire et à exécuter (une figure = une longue session) ; domaine limité aux machines et instruments ; mode 3D en bêta ; sortie interactive, pas vidéo (voir la skill dérivée).

## Patterns / Code
Notes tirées de ce dépôt (dossier `03 - Skills/Anatomy/`) :
[[Anatomy - Index]] · [[Anatomy - L'objet est l'explication]] · [[Anatomy - Kit iso (solides, lathe, tube, WebGL)]] · [[Anatomy - Ordre de peinture et ombrage 4 tons]] · [[Anatomy - Mouvement et interaction]] · [[Anatomy - Audits et vérification]] · [[Anatomy - Exemples]] · [[Anatomy - Flux de travail]] · [[Anatomy - Limites et mode 3D]]
Copie brute : `90 - Raw/wheresryan22-anatomy/` (`SKILL.md`, `README.md`, `references/*.md`, `LICENSE`).

## Pièges à éviter
- `scripts/publish.mjs` ouvre une pull request publique sur la galerie communautaire : uniquement sur demande explicite.
- Les scripts de vérification lancent un Chrome headless avec WebGL logiciel : à prévoir dans un environnement restreint.

## Liens
[[annnguyentt-anatomy-reveal-skill]] (réutilise ce kit pour un film produit) · [[lucasmarkes-hairline]] · [[mrdoob-three.js]] · [[Liens web à compléter]]

## 💎 À retenir
**À quoi ça sert pour nous** : la référence du vault pour l'**illustration technique explicative** et pour une QA d'animation sérieuse (planches ralenties 20×, inversions à mi-course, zoom 4× dans les deux thèmes). Note 5/5.
