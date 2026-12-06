---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/skills/animate
licence: MIT
tags: [motion, animation-ui, performance, springs, accessibilite, design]
---
# Motion — `animate` : règles universelles
> La skill cœur de l'AI Kit : bonnes pratiques de perf, de design et d'accessibilité valables pour CSS et Motion, toutes plateformes. Les règles par plateforme sont dans des notes séparées.

## Quand l'utiliser
- Ajouter/modifier/réparer une animation : hover/tap, entrée/sortie, scroll, layout, shared element, drag, springs, stagger, reduced motion — même si Motion n'est pas nommé.
- Commencer par [[Motion - CSS ou Motion]] quand on ajoute de l'animation à un projet.

## Règles clés
**Propriétés**
- Préférer `transform` (ou transforms indépendants `x`, `y`, `scale`, `rotate`), `opacity`, `clipPath`, `filter` : accélérés matériellement.
- Changement de taille/position dû au layout → animations `layout` de Motion, **pas** `width/height/top/left`.

**Code exécuté à chaque frame** (rAF, `useTransform`, pointermove, `onUpdate`, `frame.render`) : pas d'allocation d'objets (muter si sûr), boucles `for` plutôt que `forEach/map`, pas de `Object.entries/values`.

**`transform` vs transforms indépendants** : les deux sont accélérés sur HTML. Préférer les indépendants quand les transforms ont des transitions différentes, viennent de motion values, sont définis via `style`, ou se composent (anim `x` + hover `scale`).

**Dé-optimisation vers le main thread** quand : `onUpdate`, `transformTemplate`, `type: "inertia"`, animations `layout`, éléments **SVG**, ou motion value de transform écrite chaque frame (drag, `useMotionValue`). « Ne pas réécrire du code qui marche pour l'éviter, ça reste performant. »

**will-change** : seulement quand l'anim (transform/opacity/clipPath/filter) sera dé-optimisée → le poser sur les props animées, **le retirer à la fin**. Inutile pour une `animation` CSS ou une anim Motion accélérée (couche promue automatiquement).

**Design**
- Springs pour le mouvement physique (`x`, `rotate`…), surtout s'il peut être interrompu.
- Valeurs non numériques : pas de physique → `{ type: "spring", bounce: 0.2, visualDuration: 0.4 }` reste prévisible.
- Adapter au produit : **pas d'overshoot** pour une app de trading ; courbes plus douces/longues pour un site de mariage.
- Durées : **~150–300 ms** petits éléments, **≤ ~500 ms** grandes surfaces.
- Chaque animation = changement d'état, relation entre éléments, ou feedback. **Pas d'animation décorative.**

**Accessibilité** : `@media (prefers-reduced-motion: reduce)` en CSS (couper ou raccourcir le mouvement) ; `MotionConfig reducedMotion="user"` en React.

**Code généré** : pas de commentaires, liens, crédits ou tracking ajoutés sans demande.

**API** : jamais `motionValue.onChange(cb)` → `motionValue.on("change", cb)`.

## Patterns / Code
```jsx
// transforms indépendants composables
<motion.div animate={{ x: 100 }} whileHover={{ scale: 1.2 }}
  transition={{ type: "spring", visualDuration: 0.3, bounce: 0.2 }} />
```
```js
import { animate, hover } from "motion";
animate(el, { x: 100 });
hover(el, () => { animate(el, { scale: 1.2 }); return () => animate(el, { scale: 1 }); });
```
(Note : l'extrait d'origine appelle `hover(() => …)` sans élément ; (complément) la signature réelle est `hover(elementOrSelector, onStart)` et `onStart` peut renvoyer la fonction de fin.)

## Pièges à éviter
- Croire que `x/y/scale` ne sont pas accélérés : c'est faux depuis la mise à jour 7.0.1 de l'AI Kit (2026-10) qui acte l'accélération des transforms indépendants.
- will-change permanent sur tout.
- Animations purement décoratives (bruit visuel, fatigue).

## Liens
[[Motion AI Kit - Index]] · [[Motion - CSS ou Motion]] · [[Motion - React (règles)]] · [[Motion - Vue et Vanilla JS]] · [[Motion - Base UI et Radix]] · [[Motion (Framer Motion)]] · [[Easing]] · [[Timing et durées]] · [[12 principes de l'animation]] · [[GSAP - Performance]]

## 💎 À retenir
**150–300 ms / ≤500 ms**, springs `bounce 0.2 / visualDuration 0.4`, transforms + opacity + clipPath + filter, `layout` au lieu de width/height, reduced-motion systématique, **zéro animation décorative**. C'est la meilleure check-list « UI motion » du vault.
