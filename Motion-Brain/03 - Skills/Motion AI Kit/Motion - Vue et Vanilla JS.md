---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/animate
licence: MIT
tags: [motion, vue, motion-v, vanilla, javascript]
---
# Motion — Vue (`motion-v`) et Vanilla JS (`motion`)
> Règles des fichiers `vue.md` et `motion.md` de la skill `animate` : imports, motion values, les 3 syntaxes d'`animate()`, nommage des easings.

## Quand l'utiliser
- Projet Vue/Nuxt avec Motion, ou site sans framework (HTML/TS, Webflow custom code, Astro islands).

## Règles clés
**Vue**
- Importer **uniquement** depuis `motion-v` : `import { motion, useMotionValue } from 'motion-v'`.
- Ne pas lire une MotionValue dans le template → `watch` ou callbacks ; `ref`/`reactive` pour l'état ; `:style` pour les styles dynamiques.
- Composer `useTransform/useSpring/useMotionValue/useVelocity` ; `willChange` > `translateZ(0)`.
- Animer la source avec `animate()`, pas de prop `transition` sur des valeurs pilotées par `:style`.
- `motion.div`, `motion.li`… ; sorties/layout : `v-if`/`v-show` dans `AnimatePresence`.

**Vanilla**
- Importer depuis `motion` (jamais `framer-motion`).
- 3 syntaxes d'`animate` : `animate(motionValue, cible, options)` · `animate(origine, cible, { onUpdate })` (valeur brute) · `animate(élément|objet, valeurs, options)`.
- Sur une motion value : ne pas stocker l'animation en cours, `value.stop()` ; une nouvelle anim annule la précédente.
- **Easings en camelCase** : `easeOut`, `easeInOut`, `circOut` — pas `ease-out`.

## Patterns / Code
```js
import { animate, stagger, inView, scroll } from "motion";

inView(".card", (el) => {
  animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, ease: "easeOut" });
});
animate("li", { opacity: 1, x: 0 }, { delay: stagger(0.05) });
scroll(animate(".progress", { scaleX: [0, 1] }));
```
(complément) `inView`, `scroll`, `stagger`, `hover`, `press` sont les helpers vanilla mentionnés dans [[Motion - CSS ou Motion]] ; signatures à vérifier via la skill `docs`.

## Pièges à éviter
- Écrire `"ease-in-out"` (syntaxe CSS) dans Motion.
- Importer `framer-motion` ou `motion` dans un projet Vue (c'est `motion-v`).

## Liens
[[Motion (Framer Motion)]] · [[Motion - animate (règles universelles)]] · [[Motion - React (règles)]] · [[GSAP - Vue, Nuxt, Svelte]] · [[Motion - docs (Codex)]]

## 💎 À retenir
Vue = `motion-v`, vanilla = `motion`, easings en camelCase, et `animate()` accepte motion value, valeur brute ou élément.
