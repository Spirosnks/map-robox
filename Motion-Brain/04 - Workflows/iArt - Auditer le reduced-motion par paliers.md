---
type: workflow
source: iart-ai/web-animation-skills (accessible-animation, 60fps-animation)
url: https://github.com/iart-ai/web-animation-skills
licence: MIT
tags: [workflow, a11y, reduced-motion, wcag, web, gsap, lenis, audit]
---
# iArt - Auditer le reduced-motion par paliers
> Passer un site ou une app en revue, animation par animation, et décider pour chacune : **retirer**, **adoucir** ou **garder** sous `prefers-reduced-motion`. Détail des règles : [[iArt - Web - Performance 60 fps et accessibilité]].

## Quand l'utiliser
Avant une mise en production, après l'ajout de GSAP / Motion / Lenis, ou lors d'un audit WCAG (2.3.3, 2.2.2).

## Règles clés
- Reduced motion n'est pas un interrupteur : c'est un tri en trois paliers.
- Toute animation automatique de plus de 5 s a un bouton pause, réglage système ou non (WCAG 2.2.2).
- Aucune media query ne coupe le JS, le canvas ou WebGL : il faut `matchMedia` + écoute de `change`.

## Patterns / Code
1. **Inventorier** : lister chaque animation (CSS, JS, canvas, vidéo en autoplay, smooth-scroll) avec son déclencheur et sa durée.
2. **Classer** :
   - Palier 1, retirer : parallaxe, grands déplacements, zoom de grandes zones, rotation 3D, carrousels et marquees automatiques, smooth-scroll, sections épinglées, motion path.
   - Palier 2, adoucir : petites entrées avec déplacement → fondu d'opacité **≤ 200 ms**.
   - Palier 3, garder : fondus, transitions de couleur, focus, loaders, mouvement porteur de sens (raccourcir si > 300 ms).
3. **Poser le filet global** (`animation-duration` et `transition-duration` à `0.01ms`, `iteration-count: 1`, `scroll-behavior: auto`), puis **réécrire à la main** les overrides du palier 3, que le filet supprime aussi.
4. **Brancher le JS** : `gsap.matchMedia()` avec deux conditions déclarées (`motionOK`, `motionReduce`) ; `<MotionConfig reducedMotion="user">` ; ne pas instancier [[Lenis]] sous `reduce`, le détruire si le réglage change en cours de session.
5. **Ajouter les contrôles** : bouton pause pour tout ce qui tourne plus de 5 s ; repli opaque sous `prefers-reduced-transparency` pour les panneaux de verre ([[iArt - Web - Glassmorphism et ASCII]]).
6. **Vérifier** : DevTools → Rendering → *Emulate CSS media feature prefers-reduced-motion* ; parcourir chaque page ; basculer le réglage **sans recharger** ; contrôler que les événements `transitionend` se déclenchent encore.
7. **Consigner** le tableau animation → palier → traitement dans la documentation du projet.

## Pièges à éviter
- `0s` au lieu de `0.01ms` : les callbacks de fin ne partent plus.
- Ne déclarer que `motionReduce` et lire `motionOK` (erreur présente dans la source) : la branche réduite s'applique à tout le monde.
- SSR : initialiser à « motion », resynchroniser dans `useEffect`.

## Liens
[[Accessibilité du mouvement]] · [[UI - Auditer et assainir le motion d'une app]] · [[GSAP]] · [[Motion (Framer Motion)]] · [[iArt - Web - GSAP, ScrollTrigger et Lenis]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Inventaire, tri en trois paliers, filet CSS à `0.01ms` plus overrides voulus, branchement `matchMedia` côté JS, bouton pause au-delà de 5 s, test en basculant le réglage à chaud.
