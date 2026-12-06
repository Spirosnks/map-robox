---
type: workflow
source: greensock/gsap-skills
url: https://gsap.com/docs/v3/Plugins/SplitText/
licence: n/a
tags: [workflow, web, gsap, splittext, typographie]
---
# Web — Révélation de titre avec SplitText
> Trois variantes de reveal typographique (lignes masquées, mots, lettres) robustes aux polices, au resize et aux lecteurs d'écran.

## Quand l'utiliser
- Titres de hero, transitions de section, citations. Pas pour du texte courant long (lisibilité).

## Règles clés
| Variante | split | Valeurs (complément) |
|---|---|---|
| Lignes masquées (classique éditorial) | `type: "lines", mask: "lines"` | `yPercent: 100`, 0.8–0.9 s, stagger 0.08–0.12, `power4.out`/`expo.out` |
| Mots | `type: "words", mask: "words"` | `yPercent: 100` ou `y: 20 + autoAlpha`, 0.5–0.6 s, stagger 0.03–0.05 |
| Lettres | `type: "words,chars"` (ou `smartWrap`) | `autoAlpha 0`, `y: 10–20`, `rotation` léger, 0.4 s, stagger 0.02–0.03 |
- Toujours `autoSplit: true` + anim **retournée** par `onSplit`.
- `aria: "auto"` (défaut) garde le texte lisible par les lecteurs d'écran.
- Lettres : CSS `font-kerning: none` pour éviter le saut de kerning.

## Patterns / Code
```js
gsap.registerPlugin(SplitText, ScrollTrigger);
document.querySelectorAll("[data-reveal]").forEach((el) => {
  SplitText.create(el, {
    type: "lines", mask: "lines", autoSplit: true,
    onSplit: (self) => gsap.from(self.lines, {
      yPercent: 100, duration: 0.85, ease: "power4.out", stagger: 0.1,
      scrollTrigger: { trigger: el, start: "top 80%", once: true }
    })
  });
});
```
Variante ScrambleText pour un sous-titre techno : `gsap.to(".tag", { duration: 1, scrambleText: { text: "LIVE", chars: "upperCase", revealDelay: 0.3 } })`.

## Pièges à éviter
- Splitter avant `document.fonts.ready` sans `autoSplit`.
- `text-wrap: balance` sur le titre splitté.
- Trop d'unités animées (lettres sur un paragraphe) → coût et illisibilité.

## Liens
[[GSAP - SplitText et ScrambleText]] · [[Typographie animée]] · [[Web - Landing page animée au scroll]] · [[Easing]]

## 💎 À retenir
`lines + mask + autoSplit + onSplit(return tween)` : le reveal « éditorial » en 6 lignes, propre et accessible.
