---
type: source
source: lucasmarkes/hairline
url: https://github.com/lucasmarkes/hairline
licence: MIT (Copyright Lucas Marques) · les marques tierces montrées en exemple appartiennent à leurs propriétaires
tags: [source, svg, isometrique, interaction, pointer, empty-state, npm, skill]
---
# lucasmarkes/hairline

> **Hairline** v0.5.1 : package npm `@lucasmarkes/hairline` de 33 figures isométriques au trait qui répondent au pointeur (React + vanilla, zéro dépendance, ESM), et deux skills pour agents (`hairline-create`, `hairline-adopt`) qui en fabriquent de nouvelles sur le même moteur, livrées en un fichier HTML. Commit analysé : `034f4bf` (13 nov. 2026). Page d'origine de la liste : https://hairline.lucasmarkes.com/skills.

## Quand l'utiliser
Illustrations interactives sobres et empty states pour le web ; et, au-delà du package, **dix règles** très nettes pour toute micro-interaction SVG au survol.

## Règles clés
**Contenu**
| Partie | Fichiers |
|---|---|
| Skill de création | `skills/hairline-create/` : `SKILL.md`, `rules.md` (les dix règles), `concepts.md`, `look.md`, `source.md`, `examples/terrain.js`, `examples/riffle.js`, plus `kernel.js` (moteur figé, ≈ 28 ko), `bench.html` (page figée), `build.mjs`, `validate.mjs`, `look.mjs`, `read.mjs` |
| Skill d'adoption | `skills/hairline-adopt/SKILL.md` (délègue à `hairline-create`) |
| Package | `packages/hairline/src/` : `core/` (iso, motion, stage, styles), 33 figures, entrées `index.ts`, `react.tsx`, `mount.ts` |
| Site | `apps/site/` (Next.js) : docs, catalogue, pages `/skill/hairline-*.html` générées, `llms.txt` |
| Divers | `fixtures/` (Next, Vite vanilla), tests Playwright et Vitest, CHANGELOG |

- Installation des skills : `npx skills add lucasmarkes/hairline` ; du package : `npm i @lucasmarkes/hairline` ou registre shadcn.
- Valeurs motion : tween **700 ms** `cubic-bezier(.32,.72,0,1)` pour un choix discret ; ressort **k 100 · c 18 · m 1** pour une position continue ; stagger **30–60 ms × distance** ; fondu de trait **260 ms** ; viewBox 400 × 320 ; caméra 2:1.
- **Aucun script du dépôt n'a été exécuté** pour ce vault (lecture seule). `look.mjs` installerait `playwright-core` dans un cache utilisateur.

**Qualité : 4,5/5**
- ➕ Règles rares par leur précision (chaque règle a son « rejeté si »), boucle de vérification outillée (validateur + planche de 8 captures + 14 questions), sortie autonome sans dépendance, accessibilité et reduced motion prévues.
- ➖ Périmètre étroit (un style, un format 400 × 320, un geste) ; pas pensé pour la vidéo ; la doc de la skill parle encore des « six figures » alors que le package en a 33 ; exemples d'adoption basés sur des marques tierces.

## Patterns / Code
Notes tirées de ce dépôt (dossier `03 - Skills/Hairline/`) :
[[Hairline - Index]] · [[Hairline - Les dix règles]] · [[Hairline - hairline-create]] · [[Hairline - hairline-adopt]] · [[Hairline - Package (33 figures, options, thème)]]
Copie brute : `90 - Raw/lucasmarkes-hairline/` (les `.md` des deux skills, les deux exemples, `site-llms.md` = le `llms.txt` du site, `LICENSE`).

## Pièges à éviter
- Les logos des exemples `hairline-adopt` (Vercel, Linear, Resend, Firecrawl, Cursor, Notion…) sont des marques de tiers, présentées comme hommage sans affiliation : ne pas les réutiliser dans un livrable.
- Le moteur `kernel.js` porte une empreinte SHA-256 et ne doit pas être modifié.

## Liens
[[wheresryan22-anatomy]] (même famille, version dense) · [[emilkowalski-skills]] · [[Easing]] · [[Chorégraphie et stagger]] · [[Liens web à compléter]]

## 💎 À retenir
**À quoi ça sert pour nous** : un catalogue prêt à l'emploi d'empty states animés, et surtout une **doctrine de micro-interaction** (hit sur le repos, deux horloges, stagger par distance, un seul accent, repos composé). Note 4,5/5.
