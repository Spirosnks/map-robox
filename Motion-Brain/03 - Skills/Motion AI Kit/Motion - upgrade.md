---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/upgrade
licence: MIT
tags: [motion, migration, framer-motion, gsap]
---
# Motion — `upgrade` (framer-motion → motion, versions, GSAP → Motion)
> Migrer vers Motion ou entre versions en suivant le guide officiel **dans l'ordre**, à partir de la version installée.

## Quand l'utiliser
- « Upgrade Motion », « migrer depuis framer-motion », « passer à Motion 12/13 », « remplacer GSAP par Motion ».

## Règles clés
1. **Lire la version installée** dans `package.json` (`motion`, `framer-motion`, `motion-v`) : les guides sont écrits version après version.
2. `search-motion-docs` pour `upgrade` : React → `react/react-upgrade-guide` (section `## Framer Motion` + historique), vanilla → `js/upgrade-guide`, depuis GSAP → `migrate from gsap`.
3. **Lire toute la page et la suivre dans l'ordre — ne pas résumer** (un résumé réordonne et casse la migration).
4. Remplacer les imports `framer-motion` par `motion/react` et **désinstaller** `framer-motion` : jamais les deux installés.
- Rappel v12 → v13 (React) : seule rupture = plus de détection auto de `@emotion/is-prop-valid` (voir [[Motion - React (règles)]]).

## Patterns / Code
```bash
npm uninstall framer-motion && npm install motion
# puis : from "framer-motion"  →  from "motion/react"
```

## Pièges à éviter
- Résumer le guide au lieu de le dérouler.
- Laisser `framer-motion` et `motion` coexister (deux runtimes, `MotionConfig`/`AnimatePresence` qui ne se voient pas — (complément)).
- (complément) Migrer GSAP → Motion n'est pas toujours souhaitable : timelines longues, SVG morph, SplitText, ScrollTrigger pin n'ont pas d'équivalent 1:1. Voir [[GSAP vs Motion vs CSS]].

## Liens
[[Motion - docs (Codex)]] · [[Motion (Framer Motion)]] · [[GSAP vs Motion vs CSS]]

## 💎 À retenir
Version installée → guide officiel complet, dans l'ordre → `framer-motion` désinstallé.
