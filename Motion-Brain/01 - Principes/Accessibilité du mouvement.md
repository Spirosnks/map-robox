---
type: principe
source: multi (LottieFiles/motion-design-skill, amirmushichge/pixel-plays, mattypark/Motion-graphics-skill) + complément
url: https://github.com/LottieFiles/motion-design-skill
licence: notes originales
tags: [principe, accessibility, reduced-motion, vestibular, wcag, photosensitivity]
---
# Accessibilité du mouvement

> Le mouvement peut rendre malade (troubles vestibulaires), déclencher des crises (flashs), ou cacher l'information. Règles pour concevoir des animations inclusives, web et vidéo.

## Quand l'utiliser
Toute animation web/UI (obligatoire) ; toute vidéo avec flashs, zooms rapides ou texte.

## Règles clés
- **`prefers-reduced-motion`** : garder l'information, retirer le déplacement. Slide → fondu ; spring → ease-out simple ; parallax → statique ; autoplay → pause ; chorégraphie → un fondu ; ambiant → statique ; durée −50 % ou plus ; jamais de boucle auto (LottieFiles). Pixel-plays arrête le vent des plantes sous cette préférence.
- **Déclencheurs vestibulaires** : gros zooms, transitions plein écran, rotations > 100 px, parallax > 2 couches, changements de direction rapides.
- **Cognitif** : même interaction = même animation ; pause au-delà de 5 s ; aucune info critique portée par le seul mouvement (ni la seule couleur).
- **Flashs** (complément, WCAG 2.3.1) : pas plus de **3 flashs par seconde** ; éviter les grands flashs rouges saturés ; en vidéo intensité 5, espacer les flashs blancs.
- **Texte** : contraste ≥ 4,5:1, sous-titres synchronisés pour toute vidéo avec voix (mattypark : captions = VO, sans faute).
- Focus clavier : anneau visible, animation ≤ 150 ms, fonctionne aussi en reduced-motion.

## Patterns / Code
```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.from('.card', reduce
  ? { autoAlpha: 0, duration: 0.2 }
  : { y: 24, autoAlpha: 0, duration: 0.4, ease: 'power3.out', stagger: 0.06 });
```
GSAP (complément) : `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => { … })`.
Framer Motion (complément) : `<MotionConfig reducedMotion="user">`.

## Pièges à éviter
- Tout couper en reduced-motion (on perd le feedback) : garder des fondus courts.
- Parallax sur du texte.
- Shake d'écran répétés en UI.

## Liens
[[LottieFiles - Qualité, accessibilité et dépannage]] · [[Couleur et contraste]] · [[Motion (Framer Motion)]] · [[GSAP]] · [[Principes - index]]

## 💎 À retenir
Reduced-motion = mêmes informations, sans déplacement ; ≤ 3 flashs/s ; jamais d'info portée uniquement par le mouvement.
