---
type: source
source: benjitaylor/skills
url: https://github.com/benjitaylor/skills
licence: MIT (code Stageshow) · icônes d'apps de assets/app-icons.ts exclues (propriété de leurs éditeurs) · marques de kit/brands sous SVGL (MIT), payment-icons (Apache 2.0), Cryptocurrency Icons (CC0) et assets officiels · 2 photos CC0
tags: [source, demo-produit, ui-animee, curseur, cadrage, react, bento, stageshow]
---
# benjitaylor/skills

> Dépôt de Benji Taylor contenant **une** skill, **Stageshow** : faire des fausses UI produit qui ressemblent au vrai produit (stills, cartes de feature, démos au curseur, grilles bento) en React, avec des règles de composition et de motion, un kit, 71 exemples et des outils qui **filment** le résultat pour que l'agent vérifie son travail. Commit analysé : `299140f` (4 nov. 2026).

## Quand l'utiliser
Référence pour : démos produit animées en boucle, cadrage d'une UI dans un plan (crop, satellites, gouttière), craft d'une fausse UI crédible, et méthode de QA par planches-contact.

## Règles clés
**Contenu**
| Partie | Fichiers |
|---|---|
| Skill | `stageshow/SKILL.md` (152 l.) |
| Références | `framing.md`, `bento.md`, `craft.md`, `motion.md`, `choreography.md`, `teaching.md`, `annotations.md`, `backgrounds.md`, `looks.md`, `brands.md`, `products.md`, `kit.md`, `rehearse.md`, `verify.md`, `review.md` (~1 440 l.) |
| Kit | `kit/` (Stage, Act, cursors, window, phone, ios, messages, motion/, parts/, controls/, `ease.ts`, CSS en `@layer stageshow`) |
| Exemples | `examples/` (71 scènes : hero-demo, form-error, dynamic-island, bento, device-pair…), `teaching/` (paires défaut/correction), `playground/` |
| Outils | `scripts/film.mjs`, `jumps.mjs`, `layout.mjs`, `class-clash.mjs` (Playwright ; **non exécutés** pour ce vault) |
- Installation : `npx skills add benjitaylor/skills --skill stageshow`. Le kit n'a pas de dépendance ; les scripts de film demandent `playwright-core`.
- Licence : MIT pour la source ; `NOTICE.md` précise que les icônes d'apps (`assets/app-icons.ts`) **ne sont pas** sous MIT et que noms/marques restent à leurs propriétaires. Aucune police tierce embarquée.

**Qualité : 4/5**
- ➕ Règles d'une précision rare (pixels, ms, pourcentages de crop), lien explicite entre règle et détecteur (`film.mjs`), courbes mesurées sur de vrais films de lancement, méthode de revue fraîche excellente, exemples nombreux.
- ➖ Très dense et parfois redondant entre fichiers ; petite incohérence de courbes (`motion.md` voyage `0.45,0,0.1,1` vs `house` `0.65,0,0.1,1` dans `ease.ts`) ; fortement lié à React et au kit ; outils de vérification dépendants de Chrome headless.

## Patterns / Code
Notes tirées de ce dépôt (dossier `03 - Skills/Stageshow/`) :
[[Stageshow - Index]] · [[Stageshow - Story, boucles et rythme]] · [[Stageshow - Texte, apparitions, curseur et drags]] · [[Stageshow - Cadrage et composition]] · [[Stageshow - Craft de l'image fixe]] · [[Stageshow - Kit React (Stage, Act, pièces de motion)]] · [[Stageshow - Répétition et vérification]]
Workflow : [[Stageshow - Démo produit animée avec curseur]]
Copie brute : `90 - Raw/benjitaylor-skills-stageshow/`.

## Pièges à éviter
- Ne pas réutiliser les icônes d'apps ni les marques du kit dans une production sans vérifier leurs conditions propres.
- Les durées narratives (0,8–1 s, 1,4–2,7 s) sont pour une démo **regardée** ; le feedback UI reste aux valeurs produit.

## Liens
[[Remotion]] · [[After Effects]] · [[emilkowalski-skills]] · [[Nutlope-hallmark]] · [[Général - Boucle de revue par planches contact]]

## 💎 À retenir
**À quoi ça sert pour nous** : la meilleure source du vault pour **mettre une UI en scène** (cadrage, poster, boucle causée, continuité d'objet, curseur) et pour la **vérifier** image par image ; ses règles se transposent directement aux explainers [[Remotion]]. Note 4/5.
