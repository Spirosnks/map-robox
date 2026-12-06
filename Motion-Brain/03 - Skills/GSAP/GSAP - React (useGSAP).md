---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-react
licence: MIT
tags: [motion, gsap, react, nextjs, usegsap]
---
# GSAP — React (`useGSAP`)
> Utiliser GSAP dans React/Next.js sans fuites : hook `useGSAP()` du paquet `@gsap/react`, scope, `contextSafe` pour les handlers, exécution client uniquement.

## Quand l'utiliser
- Toute anim GSAP dans un composant React (y compris ScrollTrigger, SplitText, Flip).

## Règles clés
- `npm install gsap @gsap/react` ; `gsap.registerPlugin(useGSAP)` (c'est un plugin) une fois.
- `useGSAP(fn, { scope, dependencies, revertOnUpdate })` : remplace `useEffect/useLayoutEffect` ; tableau de dépendances **vide par défaut** ; tout ce qui est créé pendant `fn` est **reverté au démontage** (tweens, ScrollTriggers, SplitText…).
- `scope: containerRef` → les sélecteurs (`".box"`) ne cherchent que dans le composant. Pas de sélecteur sans scope.
- `revertOnUpdate: true` → revert + cleanup à chaque changement de dépendance.
- **contextSafe** : toute anim créée **après** l'exécution du hook (click, hover…) doit être enveloppée dans `contextSafe()` pour être nettoyée ; retirer soi-même les event listeners dans la fonction de cleanup retournée.
- Sans `@gsap/react` : `useEffect(() => { const ctx = gsap.context(() => {...}, ref); return () => ctx.revert(); }, [])`.
- SSR : aucun appel `gsap.*` / `ScrollTrigger.*` côté serveur ; `useGSAP` ne s'exécute que côté client.

## Patterns / Code
```jsx
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef(null);
  const { contextSafe } = useGSAP(() => {
    gsap.from(".item", { y: 20, autoAlpha: 0, stagger: 0.1 });
  }, { scope: root });

  const onEnter = contextSafe(() => gsap.to(".cta", { scale: 1.05, duration: 0.2 }));
  return <section ref={root}><button className="cta" onMouseEnter={onEnter}>Go</button>…</section>;
}
```
(complément) `useGSAP` renvoie `{ context, contextSafe }` ; c'est ce qui permet le pattern ci-dessus pour les handlers JSX. Dans Next.js App Router, le composant doit être `"use client"`.

## Pièges à éviter
- Sélecteurs sans scope (animent d'autres instances du composant).
- Animations créées dans des handlers sans `contextSafe` → survivent au démontage.
- Enregistrer les plugins dans le corps d'un composant qui re-rend.
- Oublier le cleanup avec `useEffect` + `gsap.context()`.
- (complément) En React 18 StrictMode dev, les effets tournent deux fois : sans revert, `from()` part d'un état déjà animé — `useGSAP` gère ce cas.

## Liens
[[GSAP]] · [[GSAP - Vue, Nuxt, Svelte]] · [[GSAP - ScrollTrigger]] · [[Motion - React (règles)]] · [[GSAP vs Motion vs CSS]]

## 💎 À retenir
`useGSAP(fn, { scope })` + `contextSafe` pour les handlers = zéro fuite. Pour de l'UI déclarative (états, exit, layout), Motion est souvent plus naturel en React ; GSAP brille pour les timelines et le scroll.
