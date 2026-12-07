---
type: skill
source: iart-ai/web-animation-skills
url: https://github.com/iart-ai/web-animation-skills
licence: MIT
tags: [web, performance, compositor, flip, will-change, reduced-motion, wcag, a11y, css]
---
# iArt — Performance 60 fps et accessibilité (`60fps-animation`, `accessible-animation`)

> Les deux skills « hygiène » du pack web : n'animer que ce que le compositeur sait faire (transform, opacity, FLIP), et traiter `prefers-reduced-motion` comme une **dégradation par paliers**, pas comme un interrupteur.

## Quand l'utiliser
- Une animation saccade, un hover ou un scroll « pèse », on anime une taille, une position ou une ombre, ou on veut animer `height: auto`.
- Audit d'accessibilité (mal des transports, WCAG 2.3.3 / 2.2.2), ou intégration de GSAP / Motion / Lenis dans un produit accessible.

## Règles clés
### Coût par propriété (pipeline layout → paint → composite)
| Propriété | Étape déclenchée | Remplacer par |
|---|---|---|
| `transform`, `opacity` | composite seul | (libre) |
| `width` / `height` | layout + paint | `scaleX/scaleY` ou **FLIP** |
| `top/left/margin/padding/border-width` | layout + paint | `translate()` |
| `box-shadow` | paint (grande zone floue) | ombre peinte une fois sur `::after`, on anime son `opacity` |
| `filter: blur()` | paint lourd | fondu croisé de deux calques |
| `background-position` | paint | `translate()` d'un calque enfant |
| `color`, `background-color` | paint | acceptable avec modération |
| `clip-path` | paint | modéré, moins cher que `filter` |

- **FLIP** (First, Last, Invert, Play) : mesurer avant, muter le DOM, mesurer après, appliquer le transform inverse, l'animer vers l'identité. Pour N éléments : **toutes les lectures avant toute écriture**.
- **`height: auto`** : `interpolate-size: allow-keywords` (ou `calc-size(auto, size)`, Chrome 129+) ; repli universel `grid-template-rows: 0fr → 1fr` avec enfant `overflow: hidden; min-height: 0` (280-300 ms, `cubic-bezier(0.2,0,0,1)`).
- **Layout thrashing** : ne jamais alterner lecture (`offsetWidth`, `getBoundingClientRect`, `scrollTop`, `getComputedStyle`) et écriture dans une boucle.
- **`will-change`** : juste avant l'animation (ex. `pointerenter`), retiré à `transitionend` (`will-change: auto`) ; jamais en masse. `translateZ(0)` fait pareil mais se retire mal.
- **Preuve** : DevTools → Performance, aucune barre violette « Layout » ni verte « Paint » par frame ; Rendering → *Paint flashing* ne clignote pas.

### Reduced motion en trois paliers
| Palier | Quoi | Sous `reduce` |
|---|---|---|
| 1 — retirer | parallaxe, grands slides, zoom/scale de grandes zones, rotation 3D, carrousels et marquees auto, smooth-scroll (Lenis/Locomotive), scènes épinglées, motion path | supprimé (`transform: none`, `animation: none`, ne pas instancier Lenis) |
| 2 — adoucir | petites entrées avec déplacement (pop-in, slide-up) | fondu d'opacité **≤ 200 ms** (ex. slide 600 ms → cross-fade 150 ms) |
| 3 — garder | fondus, transitions de couleur, focus ring, loaders, mouvement essentiel au sens | conservé (raccourcir si > 300 ms) |

- WCAG : **2.3.3** (AAA, animation déclenchée par interaction désactivable), technique **C39** (`prefers-reduced-motion`), **2.2.2** (niveau A : tout mouvement auto > 5 s doit avoir un bouton pause, même sans reduced-motion).
- Motif le plus sûr pour les effets lourds : opt-in via `@media (prefers-reduced-motion: no-preference)`.

## Patterns / Code
Filet global (noter `0.01ms`, pas `0s`, pour que `transitionend` / `animationend` se déclenchent encore) :
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;   /* stoppe les boucles infinies */
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
GSAP, avec nettoyage automatique au changement de réglage :
```js
const mm = gsap.matchMedia();
mm.add({ motionOK: "(prefers-reduced-motion: no-preference)",
         motionReduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  const { motionOK } = ctx.conditions;
  motionOK ? gsap.from(".hero", { y: 80, opacity: 0, duration: 1 })
           : gsap.from(".hero", { opacity: 0, duration: 0.15 });
});
```
FLIP d'une liste réordonnée (Web Animations API, sur le compositeur) :
```js
const firsts = new Map(items.map(el => [el, el.getBoundingClientRect()])); // lectures
mutate();
items.forEach(el => {
  const f = firsts.get(el), l = el.getBoundingClientRect();
  el.animate([{ transform: `translate(${f.left - l.left}px, ${f.top - l.top}px)` },
              { transform: "none" }], { duration: 300, easing: "cubic-bezier(0.2,0,0,1)" });
});
```
Motion : `<MotionConfig reducedMotion="user">` à la racine retire transforms et layout, garde l'opacité. Lenis : `destroy()` quand `reduce` s'active, recréer sinon (écouter l'événement `change` de `matchMedia`).

## Pièges à éviter
- `scaleX/scaleY` étire le texte et les enfants → FLIP si le contenu doit rester net.
- Les pourcentages de `transform` sont relatifs à l'élément, pas au parent (≠ `left: %`).
- Le reset global seul supprime aussi le palier 3 : toujours ajouter des overrides intentionnels.
- Aucune media query ne coupe le JS, le canvas ou WebGL : il faut `matchMedia` + écoute de `change` (l'utilisateur bascule le réglage sans recharger).
- SSR : initialiser à « motion » et resynchroniser dans `useEffect` (sinon mismatch d'hydratation).
- **Erreurs relevées dans la source** : `references/patterns.md` ne déclare que `motionReduce` puis déstructure `motionOK` (toujours `undefined` → branche réduite en permanence) ; il faut déclarer les deux conditions comme ci-dessus. Le SKILL 60fps emploie `0.001ms` là où les autres skills du pack disent `0.01ms`. La skill décrit l'astuce grid `0fr → 1fr` comme « assez compositor-friendly » : elle déclenche bien du layout à chaque frame, c'est seulement un compromis acceptable pour un accordéon (complément).

## Liens
- Recoupe et confirme [[Accessibilité du mouvement]], [[Emil - Performance des animations]], [[GSAP - Performance]] et [[Motion - performance-audit (MotionScore)]] ; la classification en trois paliers est plus opérationnelle que le simple « couper tout » et s'accorde avec [[LottieFiles - Qualité, accessibilité et dépannage]].
- Workflows : [[UI - Auditer et assainir le motion d'une app]], [[iArt - Auditer le reduced-motion par paliers]].
- Outils : [[CSS Animations et View Transitions]], [[GSAP]], [[Motion (Framer Motion)]], [[Lenis]].
- Pack : [[iArt - Web - GSAP, ScrollTrigger et Lenis]] · [[iArt - Web - Micro-interactions et transitions de page]] · [[iArt Motion Skills - index]].

## 💎 À retenir
Transform + opacity, FLIP pour les changements de layout, ombre sur pseudo-élément, `will-change` au dernier moment. Pour l'accessibilité : trier chaque animation en palier 1 (retirer), 2 (fondu ≤ 200 ms) ou 3 (garder), `0.01ms` plutôt que `0s`, et un bouton pause pour tout ce qui tourne plus de 5 s.
