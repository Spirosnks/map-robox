---
type: skill
source: iart-ai/kinetic-typography-skills
url: https://github.com/iart-ai/kinetic-typography-skills
licence: MIT
tags: [kinetic-typography, splittext, mask-reveal, blur-in, variable-font, textpath, remotion, framer-motion, a11y]
---
# iArt — Kinetic typography (`kinetic-typography`)

> Skill unique du pack : révélations de texte (masque, blur, clip-path, stagger par caractère), fontes variables, texte sur chemin, en CSS, GSAP SplitText, Motion et Remotion, avec un livrable HTML autonome « gelable » (`?t=N`).

## Quand l'utiliser
Entrées de titres et taglines, cartons-titres, lyric videos, sous-titres révélés, animation d'axes de fonte variable, texte sur courbe ou tracé.

## Règles clés
- **Typo statique d'abord** : interligne 1,1-1,2 (titres), 1,4-1,6 (texte) ; tracking display −1 à −3 % (`letter-spacing: -0.02em`).
- **Granularité** : ligne (calme, premium) · mot (énergique, taglines, lyrics) · caractère (ludique, chaînes courtes seulement).
- **4 révélations de base** : masque/clip (parent `overflow:hidden`, enfant `translateY(110%) → 0`, la plus robuste) · blur-in (`blur(12px) → 0` + opacité, coûteux, rester court) · wipe `clip-path: inset(0 100% 0 0) → inset(0)` · stagger de caractères.
- **Timing** : easeOutExpo `cubic-bezier(0.16, 1, 0.3, 1)` ; 400-600 ms par fragment ; stagger **lignes 60-100 ms, mots 40-70 ms, caractères 20-40 ms** ; total plafonné vers **~800 ms** (sinon réduire l'offset ou passer au mot/ligne).
- **Fonte variable** : animer `font-variation-settings` (wght, wdth, slnt, opsz, axes custom) et non `font-weight` ; vérifier que la fonte chargée est variable et sa plage, sinon la valeur est **silencieusement clampée**.
- **Accessibilité** : `aria-label` (texte complet) sur le conteneur, `aria-hidden="true"` sur les fragments ; `split.revert()` après coup ; reduced-motion = état final sans mouvement.
- **Livrable** : un `.html` autonome, **un seul pilote** (CSS @keyframes *ou* une timeline GSAP), split **après `document.fonts.ready`** (sinon mauvais retours à la ligne), harnais `?t=N`.

## Patterns / Code
GSAP SplitText (gratuit depuis 3.13) avec masques automatiques :
```js
gsap.registerPlugin(SplitText);
const s = new SplitText(".headline", { type: "lines", mask: "lines" });
gsap.from(s.lines, { yPercent: 100, duration: 0.8, ease: "expo.out", stagger: 0.1 });
```
Remotion, caractère par caractère (2 frames d'écart) :
```jsx
const p = spring({ frame: frame - i * 2, fps, config: { damping: 200, stiffness: 200, mass: 0.5 } });
const y = interpolate(p, [0, 1], [110, 0]);   // translateY(%) ; opacity = p
```
Gel CSS pour capture : `el.style.animationDelay = -t + "s"; el.style.animationPlayState = "paused"`.
Texte sur chemin : `<textPath href="#curve" startOffset="0%">` puis animer `startOffset` 0 → 100 %. Tracé de contour : texte vectorisé + `stroke-dashoffset`.

## Pièges à éviter
- Stagger par caractère sur un long texte → busy et trop long.
- Masque qui ne cache pas totalement la ligne de base ; descendantes rognées ; FOUC (police non chargée) ; frange de blur.
- Le commentaire de la skill « 2 frames par char ≈ 33 ms à 60 fps » : à 30 fps c'est 67 ms, hors de la fourchette 20-40 ms → utiliser 1 frame à 30 fps (complément).
- **Recoupements** : valeurs identiques à [[Kinetic typography]] et [[Easing]] ; le plafond « ~800 ms » contredit la règle « total < 500 ms » de LottieFiles (UI) — en vidéo, c'est la tenue de lecture ([[Timing et durées]]) qui prime. Le showcase GSAP d'iArt ([[iArt - Anatomie du showcase GSAP]]) utilise un stagger de 50 ms, plus lent que la fourchette « caractères » d'ici.

## Liens
[[Kinetic typography]] · [[Typographie animée]] · [[GSAP - SplitText et ScrambleText]] · [[Web - Révélation de titre avec SplitText]] · [[Remotion - Polices et texte]] · [[Motion (Framer Motion)]] · [[Accessibilité du mouvement]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Masque `translateY(110%) → 0` en easeOutExpo, 400-600 ms par fragment, 60-100 / 40-70 / 20-40 ms de stagger (ligne / mot / caractère), total ≤ ~800 ms ; splitter après `fonts.ready` et garder le texte lisible par les lecteurs d'écran.
