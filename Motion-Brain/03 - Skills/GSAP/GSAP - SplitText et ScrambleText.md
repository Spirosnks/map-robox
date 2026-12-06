---
type: skill
source: greensock/gsap-skills
url: https://github.com/greensock/gsap-skills/tree/main/skills/gsap-plugins
licence: MIT
tags: [motion, gsap, texte, splittext, typographie]
---
# GSAP — SplitText et ScrambleText
> Découper un texte en lignes/mots/caractères pour l'animer unité par unité (SplitText), ou le faire « brouiller » façon glitch (ScrambleText). La base de la typographie animée web.

## Quand l'utiliser
- Révélations de titres ligne par ligne avec masque, cascades de lettres, kinetic typography.
- ScrambleText : transitions de texte « décodage », compteurs, UI techno.

## Règles clés
API : `SplitText.create(target, vars)` → instance avec `.chars`, `.words`, `.lines`, `.masks` ; `.revert()` restaure le HTML.
| Option | Valeurs / rôle |
|---|---|
| `type` | `"chars,words,lines"` (défaut) — **ne splitter que ce qu'on anime** |
| `mask` | `"lines" \| "words" \| "chars"` : wrapper en `overflow: clip` pour les reveals (un seul type) |
| `autoSplit` + `onSplit(self)` (3.13+) | re-split au chargement des polices / changement de largeur ; **créer l'anim dans `onSplit` et la `return`** pour cleanup + synchro de progression |
| `aria` | `"auto"` (défaut : `aria-label` sur le parent, `aria-hidden` sur les morceaux) · `"hidden"` · `"none"` |
| `charsClass/wordsClass/linesClass` | `"line++"` → `line1`, `line2`… |
| `propIndex` | ajoute `--word: 1`, `--char: 2`… (stagger en CSS) |
| `smartWrap` | chars seuls sans couper les mots (`nowrap` par mot) |
| `tag` | `"div"` (défaut) ; `"span"` = inline, transforms parfois ignorés |
| `deepSlice` (défaut true), `ignore`, `wordDelimiter`, `prepareText`, `reduceWhiteSpace`, `onRevert` | cas avancés (langues sans espaces, hashtags…) |

ScrambleText : `scrambleText: { text: "New message", chars: "01", revealDelay: 0.5 }` (+ options vues dans les types du dépôt GSAP : `chars: "upperCase"` (défaut) `| "lowerCase" | "upperAndLowerCase" | "<jeu perso>"`, `speed`, `delimiter`, `tweenLength`, `rightToLeft`, `newClass`/`oldClass`).

## Patterns / Code
```js
gsap.registerPlugin(SplitText);
SplitText.create(".hero-title", {
  type: "lines",
  mask: "lines",
  autoSplit: true,
  onSplit(self) {
    return gsap.from(self.lines, { yPercent: 100, duration: 0.8, ease: "power4.out", stagger: 0.08 });
  }
});
```
(complément) Valeurs de goût courantes pour un reveal de titre : 0.6–0.9 s par ligne, stagger 0.06–0.1 s (lignes) / 0.02–0.04 s (chars), ease `power3/power4.out` ou `expo.out`.

## Pièges à éviter
- Splitter **avant** le chargement des polices → lignes fausses. Utiliser `autoSplit` ou `document.fonts.ready.then(...)`.
- Avec `autoSplit`, une anim créée hors `onSplit` cible des nœuds supprimés.
- Kerning qui « saute » en chars : CSS `font-kerning: none; text-rendering: optimizeSpeed;`.
- `text-wrap: balance` perturbe le split.
- Pas de support du `<text>` SVG.
- chars seuls sans words/lines → coupures en plein mot (sauf `smartWrap: true`).

## Liens
[[GSAP]] · [[Typographie animée]] · [[GSAP - Plugins (scroll, UI, physique, dev)]] · [[GSAP - Core (tweens, eases, stagger)]] · [[Web - Révélation de titre avec SplitText]] · [[Easing]]

## 💎 À retenir
`type: "lines", mask: "lines", autoSplit: true` + anim **retournée par `onSplit`** = reveal de titre robuste (polices, resize, accessibilité gérées). Ne splitter que le niveau animé.
