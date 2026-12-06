---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-frameworks
licence: MIT
tags: [motion, gsap, vue, nuxt, svelte, lifecycle]
---
# GSAP — Vue, Nuxt, Svelte (et autres frameworks)
> Les mêmes 3 principes partout : créer après le montage, scoper les sélecteurs au composant, tout reverter au démontage via `gsap.context()`.

## Quand l'utiliser
- GSAP dans Vue 3, Nuxt 4, Svelte/SvelteKit, Astro… (React → [[GSAP - React (useGSAP)]]).

## Règles clés
| Cycle de vie | Action |
|---|---|
| Monté (`onMounted`, `onMount`) | créer tweens + ScrollTriggers **dans** `gsap.context(fn, rootEl)` |
| Démonté (`onUnmounted`, retour de `onMount`) | `ctx.revert()` |
- Les ScrollTriggers créés dans le contexte sont revertés avec lui.
- Après mise à jour du DOM (Vue `nextTick`, Svelte `tick`, données async) → `ScrollTrigger.refresh()`.
- Plugins enregistrés une fois au niveau app (ex. `main.js`).
- Nuxt : un composable `useGSAP()` qui enregistre les plugins courants et **lazy-load** les rares (`await import("gsap/SplitText")` puis `registerPlugin`) pour alléger le bundle initial.

## Patterns / Code
```vue
<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { gsap } from "gsap";
const root = ref(null); let ctx;
onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from(".item", { autoAlpha: 0, y: 20, stagger: 0.1 });
  }, root.value);
});
onUnmounted(() => ctx?.revert());
</script>
<template><div ref="root"><div class="item">A</div><div class="item">B</div></div></template>
```
```svelte
<script>
  import { onMount } from "svelte"; import { gsap } from "gsap";
  let container;
  onMount(() => { const ctx = gsap.context(() => gsap.from(".item", { autoAlpha: 0 }), container); return () => ctx.revert(); });
</script>
<div bind:this={container}>…</div>
```

## Pièges à éviter
- Créer des anims dans `setup` avant que le DOM existe.
- Sélecteurs globaux sans scope.
- **Erreur dans la source** : le composable Nuxt d'exemple déclare deux fois `type Plugins` (erreur TypeScript « Duplicate identifier ») — garder seulement `type Plugins = keyof PluginMap`.
- (complément) Vue `<Transition>` / Svelte `transition:` gèrent déjà enter/leave : pour une sortie GSAP en Vue, utiliser les hooks JS `@leave="(el, done) => gsap.to(el, { autoAlpha: 0, onComplete: done })"`.

## Liens
[[GSAP]] · [[GSAP - React (useGSAP)]] · [[GSAP - ScrollTrigger]] · [[Motion - Vue et Vanilla JS]]

## 💎 À retenir
`gsap.context(fn, root)` à l'entrée, `ctx.revert()` à la sortie : ce couple est universel. Lazy-load SplitText/MorphSVG si une seule route s'en sert.
