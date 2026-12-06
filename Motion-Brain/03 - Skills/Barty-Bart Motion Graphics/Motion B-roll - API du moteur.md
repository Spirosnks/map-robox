---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/blob/main/skills/motion-broll/reference/engine-api.md
licence: MIT
tags: [motion, b-roll, api, ressorts, morph, curseur, html, javascript]
---
# Motion B-roll - API du moteur

> Référence de `engine/motion.js` (`window.M`) et du format « fragment de clip » de [[Motion B-roll]] : un fichier HTML minimal décrit les **états d'une forme unique** et leurs calques ; `build.py` l'enveloppe (moteur, polices Geist en base64, curseur SVG) en une page autonome où `seek(t)` dessine la frame.

## Quand l'utiliser
Avant d'écrire le premier clip motion-broll, ou pour réutiliser ces primitives (ressorts sommés, swap de contenu flouté, trajectoire de curseur « humaine ») dans n'importe quel moteur frame = f(t).

## Règles clés
**Coordonnées** : pixels *monde* ; la forme est centrée en (0,0) sauf si `geom` la déplace (`g.cx`, `g.cy`). Caméra : `écran = center + cam × (monde − focus)`. Le curseur garde une taille constante à l'écran.
**`cam` par état** pour que l'état remplisse le cadre : **1.2–1.6** pour des cartes, **1.8–2.2** pour des pills.

**Presets de ressorts `[ω, ζ]`**
| Preset | Valeur | Usage |
|---|---|---|
| `M.MORPH` | `[15, 0.84]` | morph de la forme (défaut) |
| `M.FAST` | `[27, 0.86]` | bord avant d'un indicateur, items sous un surlignage |
| `M.SLOW` | `[12.5, 0.9]` | bord arrière |
| `M.SOFT` | `[10, 0.95]` | doux |
| `M.CAM` | `[7.5, 1]` | caméra (critique, aucun dépassement) |
| `M.INSTANT` | `[∞, 1]` | resets invisibles |
Couleur de fond de forme : `M.ctrack` sur `[20, 1]`. Pop d'intro : `S(t − intro, 13, 0.78)`, échelle `0.55 → 1`, opacité sur 0.12 s.

**`M.vis(t, tin, tout, {din, lin, lout, blur})`** — swap de contenu : défauts `din 0.07` (attente avant entrée), `lin 0.26` (durée d'entrée), `lout 0.12` (sortie rapide), `blur 12 px`. Échelle d'entrée `0.94 → 1`, de sortie `1 → 0.97`. Easing `eo` = easeOutCubic. Sous `o < 0.002` l'élément passe en `display:none`.

**Clic de curseur** (`M.presses`) : enfoncement 70 ms avant le clic (`[45, 1]`), relâche 35 ms après (`[22, 0.72]`), échelle curseur `1 − 0.13·press`, forme `1 − 0.035·press`.
**`M.path`** : keyframes `[t, x, y]`, easing `eio` (smootherstep quintique), arc humain = décalage perpendiculaire `sin(πu)·0.06`.

## Patterns / Code
Squelette de fragment :
```html
<title>04 Master prompt</title>
<style>/* CSS du clip */</style>
<div data-slot="world"><!-- éléments à côté de la forme (cible de drop) --></div><!--/world-->
<div data-slot="shape">
  <div class="L" id="Lnotes">…</div>
  <div class="L" id="Ldoc">…</div>
</div><!--/shape-->
<script>
M.scene({
  W:1920, H:1080, T:10, bg:'#E9E7E2',           // bg:null = transparent → .mov
  center:[960,540], intro:0.15,
  SH:{ notes:{w:780,h:560,r:36,bg:'#FFFFFF',cam:1.3},
       doc:{w:600,h:720,r:28,bg:'#FFFFFF',cam:1.2} },
  start:'notes', SEQ:[[5.1,'doc']],              // [temps local, état] — sur le mot
  layers:[ {el:'Lnotes', tin:0.15, tout:5.1, anchor:'t'},
           {el:'Ldoc', tin:5.1, tout:null, anchor:'t', update:(t,g)=>{/* frappe… */}} ],
  cursor:{size:44, clicks:[2.3], drags:[[6.9,7.8]], keys:[[0,760,460],[1.2,760,460],[1.9,330,250]]},
});
</script>
```
Valeur à cibles multiples (le cœur du moteur) :
```js
// somme d'un ressort par changement ; period>0 + boucle fermée = continuité t=period ≡ t=0
const w = M.track(780, [[2.0, 420, M.FAST], [5.1, 600]]);   // largeur en px
const c = M.ctrack('#FFFFFF', [[5.1, '#0B0B0B']]);          // → 'rgb(...)'
```
| Pattern | Comment | Exemple |
|---|---|---|
| Pill → carte → contrôle | états SH + calques tin/tout | 01 |
| Indicateur liquide | deux `M.track` pour bords gauche/droit : bord qui avance en `FAST`, bord qui suit en `SLOW` | 01, 02 |
| Frappe | `PROMPT.slice(0, n)` + caret | 02 |
| Lignes/barres sur des mots | `M.vis(t, tMot, …)` par ligne + largeur/hauteur en ressort | 02, 04, 05 |
| Manipulation directe | tant que le curseur tient, valeur = position ; au relâché, ressort depuis là | 03 |
| Drag & drop | `geom` met `g.cx/cy` sur le curseur ; cible dans le slot `world` ; `g.fx` déplace le focus caméra | 04 |
| Panneau transparent | `bg:null`, `center` dans la zone vide, formes claires | 02 |

Icônes `M.IC` (grille 24, épaisseur normalisée `sw·24/size`) : arrow, check, x, plus, folder, terminal, file, pencil, coin, clock, chip, sparkle, castle, search ; en ajouter depuis Lucide (ISC).

## Pièges à éviter
- Ancrage des calques : `'c'` centre (défaut), `'t'` haut-centre (le contenu suit le bord haut quand la forme grandit), `'l'` gauche-centre.
- `g.r` est plafonné à `min(r, h/2, w/2)` : un rayon énorme donne une pill, pas une erreur.
- `M.crossTimes` échantillonne à 1 ms entre t0 et t1 : ne pas l'appeler dans `seek`, le calculer une fois.
- La preview navigateur boucle sur `T + 0.8 s` ; le rendu, lui, s'arrête à `T`.

## Liens
[[Motion B-roll]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Easing]] · [[Timing et durées]] · [[Motion (Framer Motion)]] (ressorts équivalents côté React UI)

## 💎 À retenir
`M.track` = **une valeur = somme de ressorts analytiques, un par changement de cible** : pas d'état, rendu dans n'importe quel ordre, et l'effet « liquide » vient gratuitement en mettant les deux bords d'un indicateur sur des ressorts différents (FAST 27/0.86 devant, SLOW 12.5/0.9 derrière). Caméra critique `[7.5, 1]`, morph `[15, 0.84]`.
