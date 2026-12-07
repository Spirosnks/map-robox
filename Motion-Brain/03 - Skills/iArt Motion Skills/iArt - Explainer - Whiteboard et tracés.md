---
type: skill
source: iart-ai/explainer-video-skills
url: https://github.com/iart-ai/explainer-video-skills
licence: MIT
tags: [explainer, whiteboard, draw-on, svg, stroke-dashoffset, handwriting, voix-off, gsap, remotion]
---
# iArt — Whiteboard et tracés (`whiteboard-animation`)

> Le style VideoScribe / Doodly : une main dessine illustrations et écriture sur un tableau, trait par trait, pendant que la voix explique. Tout repose sur des chemins SVG qui se tracent et une main dont la pointe colle au bout du trait.

## Quand l'utiliser
Explainer « scribe », croquis ou logo dessiné en direct, écriture manuscrite synchronisée à une voix off, illustration fixe transformée en révélation guidée.

## Règles clés
- **Mécanique** : `stroke-dasharray = stroke-dashoffset = longueur`, puis offset → 0. Avec `pathLength="1"`, une seule valeur 0 → 1 pilote n'importe quel trait.
- **Easing linéaire** (ou très léger ease-out en toute fin) : une main régulière. `ease-in-out` sur un long trait fait accélérer puis freiner le feutre.
- **La main suit la pointe** : à chaque frame, `path.getPointAtLength(len × k)` avec le même `k` que le dashoffset, et on décale l'image de la main de l'offset de sa **pointe** (`NIB`, ex. `{x: 6, y: 4}`), mesuré une fois puis réutilisé. Équivalent GSAP : `alignOrigin: [0.1, 0.05]`.
- **Lever la main** entre deux traits (fondu 120 ms, saut ~250 ms vers le départ suivant) : elle ne glisse jamais sur du tableau vide.
- **Un seul dessin à la fois** : l'œil et la main ne suivent qu'une pointe. Un dessin = un temps de la voix off.
- Art dessinable = **traits ouverts, un `<path>` par levée de stylo, dans l'ordre du document** = ordre du dessin (haut → bas, gauche → droite ; structure, puis détails, puis ombrage). Une forme pleine n'a pas de trait : tracer son contour puis faire apparaître le remplissage (fondu 0,4 s ou `clip-path` 0,5 s).
- Un tracé automatique de bitmap donne des formes pleines composées : redessiner les lignes médianes ou extraire un centerline.
- **Écriture** : police manuscrite (Caveat, Patrick Hand, Shadows Into Light, Architects Daughter) ; soit glyphes convertis en traits dessinés dans l'ordre, soit le « faux » rapide : texte vivant masqué par un rectangle qui se déplie de gauche à droite, la main chevauchant le bord. Cadence **150-250 ms par lettre**.
- **Rythme** : durée du tracé ≈ `mots de la phrase / 2,3` ; un libellé nommé par la voix finit de s'écrire au moment où le mot est prononcé ; tenue **0,4-1,0 s** après chaque élément, main hors champ. Traits principaux ~1,0-1,2 s, traits de liaison ~0,5-0,8 s.
- **Effacement** entre sections, toujours dans le même sens : volet `clip-path: inset(0 0 0 100%)` en 0,6 s, tracé inversé (main à reculons, 0,8 s), ou fondu puis redessin.
- Reduced motion : tableau terminé (tous les offsets à 0, main masquée).

## Patterns / Code
```js
const NIB = { x: 6, y: 4 };
function drawOn(path, hand, dur = 1200) {
  const len = path.getTotalLength(), t0 = performance.now();
  path.style.strokeDasharray = len;
  (function frame(now) {
    const k = Math.min(1, (now - t0) / dur);
    path.style.strokeDashoffset = len * (1 - k);
    const p = path.getPointAtLength(len * k);
    hand.setAttribute("transform", `translate(${p.x - NIB.x} ${p.y - NIB.y})`);
    if (k < 1) requestAnimationFrame(frame);
  })(t0);
}
```
Variante GSAP, main et trait partant ensemble :
```js
const tl = gsap.timeline({ defaults: { ease: "none" } });
tl.from("#stroke1", { drawSVG: 0, duration: 1.2 })
  .to("#hand", { motionPath: { path: "#stroke1", align: "#stroke1", alignOrigin: [0.1, 0.05] }, duration: 1.2 }, "<")
  .from(".word path", { drawSVG: 0, duration: 0.25, stagger: 0.06 }, "+=0.3");
```
Storyboard de tableau : `BEAT / VO / DRAW (durées) / HOLD / WIPE`.

## Pièges à éviter
- Pointe mal calibrée : la main flotte à côté du trait. Calibrer sur un chemin test avec des captures à plusieurs `t` ; re-mesurer après un miroir `scaleX(-1)`.
- La main doit être le dernier élément du SVG (au-dessus de tout), avec une ombre douce retirée pendant les tenues.
- Main immobile sur un tableau terminé pendant que la voix continue : la sortir ou lancer le temps suivant.
- **Port Remotion fragile dans la source** : l'exemple calcule la pointe avec `useEffect` + `setState` sur un `ref`, donc avec un rendu de retard, ce qui contredit la règle du pack « tout dériver de la frame ». Préférer `@remotion/paths` (`getLength`, `getPointAtLength`, `evolvePath`), qui calcule en pur JS dans le rendu (complément ; voir [[Remotion - Animations, interpolate et spring]]).
- La skill date DrawSVG gratuit de « GSAP 3.12 » : c'est 3.13 (voir [[iArt - Web - GSAP, ScrollTrigger et Lenis]]).
- **Recoupement** : même mécanique de tracé que [[iArt - Web - SVG et Lottie]], [[GSAP - SVG (DrawSVG, MorphSVG, MotionPath)]] et [[Scrolltide - Tracé dessiné et reel latéral]] ; l'apport propre est la main synchronisée, l'ordre de dessin et le calage sur la voix.

## Liens
[[iArt - Explainer - Script, storyboard et diagrammes]] · [[Rythme et sync audio]] · [[Pipeline - Audio vers vidéo synchronisée]] · [[Remotion]] · [[GSAP]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Traits ouverts dans l'ordre du dessin, easing linéaire, pointe de la main posée sur `getPointAtLength(len × k)`, main levée entre les traits, un dessin par phrase et une tenue de 0,4 à 1 s avant le suivant.
