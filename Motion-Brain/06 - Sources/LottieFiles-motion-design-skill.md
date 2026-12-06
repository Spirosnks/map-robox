---
type: source
source: LottieFiles/motion-design-skill
url: https://github.com/LottieFiles/motion-design-skill
licence: MIT
tags: [source, motion-design, ui-motion, easing, lottie]
---
# LottieFiles / motion-design-skill

> Skill « philosophie d'abord » de LottieFiles : apprend à un agent à raisonner comme un directeur motion (émotion → personnalité → propriété → durée → easing) avant d'écrire du code. Agnostique de la techno (CSS, Framer Motion, GSAP, Lottie, springs).

## Fiche
- **URL** : https://github.com/LottieFiles/motion-design-skill (dernier commit vu : 2026-11-19)
- **Licence** : MIT (© 2025 LottieFiles)
- **Install** : `npx skills add LottieFiles/motion-design-skill`
- **Contenu** (≈ 68 Ko de Markdown, aucun code exécutable) :
  - `SKILL.md` : checklist en 8 étapes, 4 archétypes de personnalité, tables durées/easing, propriétés, patterns, règles qualité.
  - `director/` : 3 piliers, cadre de décision, 12 principes Disney adaptés UI, personnalités, émotion → mouvement (+ psychologie des couleurs), chorégraphie, structure narrative en 4 actes, adaptation au contexte (plateformes, a11y, perf).
  - `patterns/` : entrées/sorties, feedback d'état, ambiant/continu, multi-éléments.
  - `reference/` : tables timing/easing, choix de propriétés, checklist qualité, dépannage, export (handoff vers **Creator MCP** de LottieFiles pour MP4/GIF/WebM/dotLottie).

## Qualité : 4/5
- ✅ Extrêmement dense en valeurs chiffrées (ms, %, cubic-bezier, springs), très bien structuré, cohérent d'un fichier à l'autre.
- ✅ Couvre a11y (`prefers-reduced-motion`, déclencheurs vestibulaires) et perf (transform/opacity).
- ⚠️ Centré **UI/micro-interactions** : les durées (80-600 ms) sont trop courtes pour de la vidéo motion où il faut des temps de lecture.
- ⚠️ Quelques approximations : « Apple HIG (0.25, 0.1, 0.25, 1) » est en réalité le `ease` par défaut de CSS ; la table de springs confond le paramètre `damping` et le *damping ratio* (voir [[Easing]]).
- ⚠️ Règle « toujours 3 couches (primaire + secondaire + ambiant) » à prendre avec recul : contredit la sobriété des archétypes Premium/Corporate.
- Partie export = promotion de Creator MCP (service hébergé, compte requis).

## À quoi ça sert pour nous
- **Référence n°1 pour les tables de durées, d'easing et de stagger côté UI** → alimente [[Timing et durées]], [[Easing]], [[Chorégraphie et stagger]].
- Les 4 archétypes (Playful / Premium / Corporate / Energetic) donnent un vocabulaire de brief client rapide.
- La structure narrative en 4 actes (anticipation / action / réaction / résolution) est réutilisable même en vidéo.

## Notes dérivées
- [[LottieFiles Motion Design - index]]
- [[LottieFiles - Personnalités et cadre de décision]]
- [[LottieFiles - Timing, easing et springs]]
- [[LottieFiles - Chorégraphie et narration]]
- [[LottieFiles - Patterns UI]]
- [[LottieFiles - Qualité, accessibilité et dépannage]]

## 💎 À retenir
Meilleure source « tables de valeurs » du vault pour le motion **d'interface**. À combiner avec [[Claude Motion - Règles de motion design]] pour la vidéo, où tout est 2 à 3× plus long.
