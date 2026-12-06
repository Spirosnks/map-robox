---
type: source
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark
licence: MIT (code et skill) · photos référencées (Wikimedia Commons, non incluses) sous leurs propres licences (CC0, domaine public, CC BY, CC BY-SA)
tags: [source, landing-page, design, anti-slop, motion, tokens, scroll-driven, linter]
---
# Nutlope/hallmark

> **Hallmark** v2.0.0 (« Powered by Together AI ») : skill de design pour que les pages web générées par un assistant aient l'air faites et non générées. Un Floor de 16 règles, 50 thèmes (matériaux), 21 macrostructures, 4 genres, un linter `sloplint` (statique + rendu à 8 largeurs) et des revues en contexte neuf. Commit analysé : `04977e1` (11 nov. 2026).

## Quand l'utiliser
Pour concevoir une landing page et surtout pour **doser le motion web** : tokens, reveal unique, scroll-driven CSS, microinteractions accessibles, gates lintables.

## Règles clés
**Contenu**
| Partie | Fichiers |
|---|---|
| Skill | `skills/hallmark/SKILL.md` (154 l.) |
| Références | `craft.md`, `microinteractions.md`, `scroll-choreography.md`, `gates.md` (243 l.), `patterns.md`, `layout.md`, `anatomy.md`, `imagery.md`, `flow.md`, `direction.md`, `dark-mode.md`, `data-viz.md`, `texture.md`, `redesign.md`… |
| Catalogues | `references/themes/` (50 thèmes `.md` + `.jpg` + `index.json`), `references/macrostructures/` (21), `references/genres/` (4) |
| Outils | `scripts/theme.mjs` (deal, draw, scaffold, photos, log), `sloplint.mjs`, `capture.mjs`, `photos.json` (755 photos Wikimedia référencées) |
| Autres | `site/` (vitrine des thèmes), `eval/` (banc d'évaluation multi-modèles), `docs/` |
- Installation documentée via `npx skills add` (Node ≥ 18 ; `puppeteer-core` + Chrome pour le rendu). **Aucun script exécuté** pour ce vault.
- Valeurs motion : `--ease-out (0.16,1,0.3,1)`, `--ease-in (0.7,0,0.84,0)`, `--ease-in-out (0.65,0,0.35,1)` ; 120 / 220 / 420 ms ; sorties à 60–75 % ; un reveal par page ; 3 primitives max ; un pattern de scroll max.

**Qualité : 4/5**
- ➕ Normatif et vérifiable (chaque règle a un numéro de gate et une correction), excellente discipline d'accessibilité (reduced motion, contenu sans JS, focus, WCAG 2.2.2), code scroll-driven correct et prudent (`@supports`, fallback), honnêteté sur le contenu (jamais de métrique inventée).
- ➖ Le motion n'est qu'une petite partie (la skill vise toute la page) ; système très lourd (deal, draw, stamp, log) ; vocabulaire maison (Floor/Reflex/Finish, postures) ; désaccords avec Emil (ease-in en sortie, délai de tooltip).

## Patterns / Code
Notes tirées de ce dépôt (dossier `03 - Skills/Hallmark/`) :
[[Hallmark - Index]] · [[Hallmark - Motion et microinteractions]] · [[Hallmark - Scroll choreography]] · [[Hallmark - Thèmes (50) par famille]] · [[Hallmark - Macrostructures (21) et genres]]
Workflow : [[Hallmark - Landing page avec motion maîtrisé]] · Outil : [[CSS Animations et View Transitions]]
Copie brute : `90 - Raw/Nutlope-hallmark/`.

## Pièges à éviter
- Les photos ne sont pas dans le dépôt : chacune garde sa licence Wikimedia et doit être créditée (CC BY / BY-SA imposent l'attribution, BY-SA le partage à l'identique).
- Ne pas confondre « thème » (matériau) et « macrostructure » (forme de page).

## Liens
[[emilkowalski-skills]] · [[benjitaylor-skills]] · [[Web - Landing page animée au scroll]] · [[Easing]] · [[Timing et durées]]

## 💎 À retenir
**À quoi ça sert pour nous** : la voix de la **retenue** pour le motion de landing page, avec des tokens et des interdits lintables, et les 4 patterns CSS scroll-driven les plus propres du vault. Note 4/5.
