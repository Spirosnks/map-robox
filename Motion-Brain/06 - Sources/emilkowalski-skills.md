---
type: source
source: emilkowalski/skills
url: https://github.com/emilkowalski/skills
licence: MIT
tags: [source, ui, animation, design-engineering, css, motion, springs, gestures, apple, react-native]
---
# emilkowalski/skills

> 21 skills d'Emil Kowalski (ex-Vercel, Linear ; auteur de Sonner et Vaul) pour designers et ingénieurs UI : quand animer, comment (easing, durées, springs, origine), gestes et sheets, performance, audit/retrait du motion, Apple Fluid Interfaces, Expo/React Native, plus des skills UI hors motion. Commit analysé : `f2a50de` (2 déc. 2026).

## Quand l'utiliser
La **référence n° 1 du vault pour le motion d'interface utilisée** (app, dashboard, composants) : valeurs chiffrées, recettes CSS/Motion, et surtout le jugement « faut-il animer ? ».

## Règles clés
**Contenu**
| Groupe | Skills |
|---|---|
| Philosophie | `emil-design-eng`, `ask-emil`, `learn-taste` |
| Construire | `animate` (SKILL + RECIPES), `choreograph`, `gestures`, `animation-vocabulary`, `prototype` |
| Auditer | `review-animations`, `improve-animations` (+ AUDIT), `find-animation-opportunities`, `remove-animations`, `animation-performance` |
| Plateformes | `apple-design`, `animate-expo`, `mobile-native`, `write-swift` |
| UI hors motion | `ask-sonner`, `break-ui`, `fix-layout-shift`, `pick-ui-library` |
| Antisèches | `ui-cheatsheet.md`, `performance-cheatsheet.md` |
- Installation : `npx skills@latest add emilkowalski/skills` (ou plugin Claude Code).
- Valeurs clés : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` ; press 100–160 ms, tooltip 125–200, dropdown 150–250, modale/drawer 200–500, UI < 300 ms ; spring Motion `{ duration: 0.5, bounce: 0.2 }` ; dismiss à 0,11 px/ms.

**Qualité : 5/5**
- ➕ Densité exceptionnelle de valeurs justifiées, recettes courtes et correctes, table de fréquence d'usage, grilles de gravité d'audit, cohérence d'ensemble, prise en compte de l'accessibilité et de la perf (Motion ≥ 14.2, blur < 20 px, variables CSS héritées).
- ➖ Petites contradictions internes (seuil de vitesse 0,11 px/ms vs 500 px/s selon la skill) ; orienté web/React (Base UI, Motion) ; certaines skills (Swift, Expo) plus minces.

## Patterns / Code
Notes tirées de ce dépôt (dossier `03 - Skills/Emil Kowalski/`) :
[[Emil Kowalski - Index]] · [[Emil - Philosophie design engineering]] · [[Emil - Easing, durées et springs (référentiel)]] · [[Emil - Construire une animation (animate)]] · [[Emil - Chorégraphie (choreograph)]] · [[Emil - Gestes, drag et sheets (gestures)]] · [[Emil - Apple Design et Fluid Interfaces]] · [[Emil - Performance des animations]] · [[Emil - Revoir, auditer, ajouter, retirer du motion]] · [[Emil - Animations Expo et React Native (animate-expo)]] · [[Emil - Vocabulaire de l'animation]] · [[Emil - Skills UI hors motion]]
Workflows : [[UI - Ajouter une animation d'interface pas à pas]] · [[UI - Auditer et assainir le motion d'une app]] · Outil : [[CSS Animations et View Transitions]]
Copie brute : `90 - Raw/emilkowalski-skills/`.

## Pièges à éviter
- Ses durées sont pour de l'UI **utilisée** ; pour une démo regardée ou une vidéo, elles sont trop courtes (voir [[Stageshow - Story, boucles et rythme]]).
- Désaccord avec Hallmark sur `ease-in` en sortie et sur le délai des tooltips.

## Liens
[[Motion (Framer Motion)]] · [[Easing]] · [[Timing et durées]] · [[benjitaylor-skills]] · [[Nutlope-hallmark]]

## 💎 À retenir
**À quoi ça sert pour nous** : le référentiel le plus fiable pour animer une interface (et pour décider de ne pas l'animer), avec des valeurs prêtes à tokeniser et des grilles d'audit. Note 5/5.
