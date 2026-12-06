---
type: skill
source: iart-ai/motion-skills
url: https://github.com/iart-ai/motion-skills
licence: MIT
tags: [gsap, kinetic-typography, transitions, sizzle, timeline]
---
# iArt — Anatomie du showcase GSAP

> Décorticage du `showcase.html` (sizzle de 9 s, 6 scènes) : une bonne étude de cas de **kinetic typography en GSAP pur** avec transitions par bandes, stores, flash et shake.

## Quand l'utiliser
Comme modèle de timeline GSAP dense pour un reel titre/promo.

## Règles clés (valeurs relevées dans le code)
- **Timeline unique en pause** : `gsap.timeline({ defaults: { ease: 'power4.out' }, paused: true })`, barre de progression `scaleX 0 → 1` en `ease: 'none'` sur 9 s.
- **Ambiant** : 3 blobs flous (blur 70 px, opacité 0,26-0,4) en `yoyo` infini, `sine.inOut`, périodes **9 / 11 / 8 s** (jamais synchronisées) ; grain SVG `feTurbulence` en overlay à 7 %.
- **Entrées de caractères** : `yPercent: 120, rotateX: -90, opacity: 0`, `stagger.each 0.05`, `duration 0.7`, `back.out(1.6)` ; variantes `from: 'random'`, `'center'`, `'end'`, `'edges'`.
- **Sorties** : `power3.in`, plus courtes (0,3-0,5 s), stagger 0,02-0,03 depuis `'edges'`.
- **Respiration du titre** : `letterSpacing` qui s'ouvre à 0,02 em après l'entrée (0,6 s).
- **Transitions** : bandes qui montent (`yPercent -135`, 0,6 s, stagger 0,08, `power3.inOut`) ; stores (`scaleY 0 → 1` 0,26 s `power2.in` puis `1 → 0` 0,32 s `power2.out`, stagger 0,05) ; whip (`x: -100`, `blur(8px)`, 0,16 s in puis 0,34 s out) ; flash blanc à 30 % pendant 0,06 s puis 0,3 s de retour.
- **Impact** : micro-shake de la scène `x: 6`, 0,05 s, `yoyo`, `repeat: 4` ; rebond de lettres `y: -7`, 0,08 s, `repeat: 3`.
- **Finale logo** : cadre à coins (crop marks) + ligne de base en dégradé ambre qui s'étire (`scaleX`, 0,55 s `power3.inOut`), point de la marque `back.out(3)` puis pulsation `sine.inOut`, légère poussée `scale 1.03` sur 1 s.
- Palette : fond `#08070b`, encre `#f5f2ec`, accents ambre `#ffb347`, rouge, cyan, violet, rose ; polices Anton, Archivo Black, Fraunces, Space Grotesk, Inter (kicker en capitales, tracking 0,45 em).

## Patterns / Code
```js
const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, paused: true });
tl.set('#s1', { autoAlpha: 1 }, 0)
  .from(chars('#s1 .mega'), { yPercent: 120, rotateX: -90, opacity: 0,
        stagger: { each: 0.05, from: 'start' }, duration: 0.7, ease: 'back.out(1.6)' }, 0.2)
  .to(chars('#s1 .mega'), { yPercent: -110, opacity: 0,
        stagger: { each: 0.025, from: 'edges' }, duration: 0.5, ease: 'power3.in' }, 1.3);
tl.to('#stage', { x: -100, filter: 'blur(8px)', duration: 0.16, ease: 'power2.in' }, 5.0)
  .to('#stage', { x: 0, filter: 'blur(0px)', duration: 0.34, ease: 'power3.out' }, 5.16);
```

## Pièges à éviter
- Densité très élevée (≈ 1,5 s par scène) : adaptée à un sizzle muet, pas à un message à lire (voir temps de lecture dans [[Timing et durées]]).
- `filter: blur` animé coûte cher en temps réel : ok en capture frame par frame.

## Liens
[[GSAP]] · [[Kinetic typography]] · [[Transitions]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Entrée `back.out` + stagger depuis un point, sortie `power3.in` deux fois plus courte depuis les bords ; transitions « graphiques » (bandes, stores, whip-blur, flash) de 0,2-0,6 s.
