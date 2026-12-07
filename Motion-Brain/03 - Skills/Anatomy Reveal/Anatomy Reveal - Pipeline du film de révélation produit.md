---
type: skill
source: annnguyentt/anatomy-reveal-skill
url: https://github.com/annnguyentt/anatomy-reveal-skill/blob/main/references/shots.md
licence: MIT
tags: [motion, video, product-reveal, timeline, easing, motion-blur, ffmpeg, imagemagick, puppeteer, formats]
---
# Anatomy Reveal - Pipeline du film de révélation produit

> Le film d'Anatomy Reveal : **10 s en 9:16 par défaut**, un seul plan-séquence qui répète **dérive, whip, tenue**, puis l'objet s'éclate et se recompose. 30 fps, flou de mouvement adaptatif par sous-frames, fond papier blanc chaud. Tout est une **fonction pure du temps** : n'importe quelle image se rend seule.

## Quand l'utiliser
- Découper et minuter un film de révélation produit (même hors de cette skill : la structure de plans se transpose telle quelle).
- Mettre en place un rendu image par image d'une page HTML avec vrai motion blur.

## Règles clés

### Formats
| `--ratio` | Sortie | Usage |
|---|---|---|
| `9:16` (défaut) | 1080 × 1920 | Reels, TikTok, Shorts |
| `4:5` | 1080 × 1350 | fil Instagram |
| `1:1` | 1080 × 1080 | carré |
| `16:9` | 1920 × 1080 | web, YouTube |

**30 fps**, durée **10 s** par défaut, `--duration` de **3 à 60 s**. Whips ≈ **0,24 s** avec fort flou, tenues **0,6–1 s**, seule immobilité : la dernière seconde.

### Les plans (gabarit : machine à expresso, base 10 s)
| t (s) | Plan | Ce qu'il montre |
|---|---|---|
| 0,00–1,62 | **Tumble in** | Objet vu de dos, un peu au-dessus, roulé d'environ −30°. Il tourne d'environ 180° en lacet vers un trois-quarts face pendant que le roulis se redresse ; ≈ 60 % de la largeur. Départ lent, plus rapide au milieu, stabilisation |
| 1,62–1,72 | Respiration | Minuscule dérive |
| 1,72–1,96 | **Whip 1** | Vers le détail le plus riche, à 4–8× |
| 1,96–2,76 | **Macro slide** | Glissement lent sur ce détail |
| 2,76–3,00 | **Whip 2** | Vers un second détail (jauge, commande, plaque) |
| 3,00–4,00 | **Tenue** | Détail en grand, léger roulis, poussée lente ; quelque chose y bouge (l'aiguille monte) |
| 4,00–4,24 | **Whip 3** | Vers une commande sur une autre face |
| 4,24–4,92 | **Tenue** | La commande tourne |
| 4,92–5,16 | **Whip 4** | Vers la fonction |
| 5,16–6,40 | **Feature** | Quelque chose de réel se produit et revient (le porte-filtre se déverrouille, tombe, se reverrouille) |
| 6,40–6,85 | **Pull out** | Retour à l'objet entier, trois-quarts plongeant |
| 6,93–7,33 | **Explode** | Éclatement rapide (ease-out), 0,4 s |
| 7,33–8,25 | **Tenue** | Éclaté, en dérive : lacet lent de 10–15° et léger dézoom |
| 8,25–8,90 | **Implode** | Recomposition en tournant vers le spectateur |
| 8,90–10,00 | **Hero** | Face, léger trois-quarts, ≈ 75 % de la largeur ; poussée lente qui s'amortit jusqu'à l'arrêt |

Adapter les détails et la fonction à l'objet ; **garder le rythme**.

### Eases (l'ease est celui *vers* la clé)
| Nom | Formule (`motion/timeline.mjs`) | Usage |
|---|---|---|
| `whip` | quintique in-out : `x < .5 ? 16x⁵ : 1 − (−2x + 2)⁵ / 2` | changements de sujet |
| `io` | cubique in-out : `x < .5 ? 4x³ : 1 − (−2x + 2)³ / 2` | pull-outs, implosion |
| `o` | cubique out : `1 − (1 − x)³` | éclatement, stabilisation |
| `si`, `so` | entrée / sortie douces (`so` = `1 − (1 − x)²`) | début et fin du tumble |
| `lin` | linéaire | tenues qui dérivent |

Ici le **linéaire est voulu** pour les dérives lentes : une tenue qui s'amortirait s'arrêterait, or rien ne doit être immobile avant la fin. (À rapprocher de l'interdit du linéaire dans [[Hairline - Les dix règles]], qui vise les réponses au pointeur, pas les travellings.)

### Canaux de la timeline
`KEYS` = liste de `{ t, …canaux, ease }`. Chaque canal garde ses propres clés ; une clé qui omet un canal le laisse à ses voisines.
| Canal | Sens |
|---|---|
| `yaw` | degrés autour de la verticale écran ; 0 = l'avant fait face. Garder **continu** : écrire 464 plutôt que 104 si le chemin court passe par 360 |
| `pitch` | degrés autour de l'horizontale ; positif = vu de dessus |
| `roll` | degrés autour de l'axe de vue |
| `zoom` | 1 = cadrage de la scène ; interpolé en **espace log** ; macros **5–8** |
| `focus` | nom d'ancre (ou point local) sur lequel centrer ; interpolé en espace objet, donc un gros plan reste sur son sujet pendant que l'objet tourne |
| `panX`, `panY` | décalage écran à zoom 1 (divisé par le zoom) |
| `apart` | 0…1, via `explodeValues()` (smoothstep en stagger) |
| canaux de fonction | déclarés dans `object/film.mjs` (`FEATURE_DEFAULTS`) |
| `glow` | `[x, y, r]` de la lumière douce sur le papier, en fractions du cadre |

### Durée et ratio
- **Retiming** (`--duration`) : les clés sont écrites sur la base 10 s ; les segments qui arrivent sur une clé `whip` **gardent leur durée** ; tous les autres s'étirent ou se compriment du même facteur (plancher 0,35). Un film plus long respire au lieu de passer au ralenti.
- En dessous d'environ **3 s** les tenues deviennent illisibles. Au-dessus d'environ **12 s** un seul tour d'objet paraît lent : **ajouter des plans** (second passage macro, tenue en coupe, seconde fonction, tenue éclatée plus longue avec orbite lente).
- **Ratio** : clés écrites une fois pour 9:16. Les plans larges (zoom < ~2,6) dézooment de `min(1, largeur / 540, hauteur / 760)` ; les macros (zoom > ~4,6) gardent leur zoom ; mélange entre les deux (`fitZoom`). Vérifier chaque ratio livré par des images fixes avant de rendre.

### Motion blur et encodage
- `speed(t)` mesure de combien de **pixels de sortie** l'image bouge en une frame (coins de la boîte englobante, ancres, sous-ensembles qui glissent, course de la fonction).
- `render.mjs blur` donne à chaque frame `ceil(speed / step)` sous-frames, au plus `most`, réparties sur tout l'intervalle : **obturateur à 360°**. Défauts : `--step 4 --most 40` → un whip reçoit jusqu'à **40 sous-frames**, une tenue **1**.
- `encode.mjs` moyenne les sous-frames de chaque frame avec ImageMagick (`-evaluate-sequence mean`) puis encode en H.264.
- Coût : environ **2 minutes par seconde de film**. Lancer en arrière-plan, ne rien faire d'autre avec le navigateur.

### Scripts
| Script | Rôle |
|---|---|
| `scripts/new-project.mjs <dir>` | copie `template/`, `npm install` (`puppeteer-core`), construit l'exemple (preuve que la chaîne marche) |
| `motion/build.mjs --duration N --ratio R [--no-plate]` | écrit la page du film `motion/motion.html` : `frame(t)`, `pose(state)`, `speed(t)` |
| `motion/render.mjs poses '<json>' <dir>` | cadres candidats pour choisir un angle |
| `motion/render.mjs stills <t,t,…> <dir>` | images fixes aux instants donnés (contrôle du minutage) |
| `motion/render.mjs blur <dir> [--step 4] [--most 40]` | rendu des sous-frames |
| `motion/scan.mjs` | contrôle d'ordre image par image : chaque frame doit être propre |
| `motion/encode.mjs <src> <out.mp4>` | moyenne + encodage |
| `object/scan-apart.mjs <yaw> <pitch>` | balayage de l'éclatement depuis une vue |

### Dépendances
Node.js **20+** · Chrome, Chromium ou Edge (`CHROME_PATH` sinon) · **ffmpeg** · **ImageMagick 7** (`magick`) · `puppeteer-core` ^23 (installé par le scaffold).

## Patterns / Code
Extrait réel des clés du gabarit (whip vers la jauge, puis tenue où l'aiguille monte) :
```js
{ t: 2.76, yaw: -30, pitch: 26, roll: -6, zoom: 4.9, focus: "hopper", panX: 8, panY: -10, grind: 60, ease: "lin" },
{ t: 3.0,  yaw: -16, pitch: 6,  roll: 3,  zoom: 6.6, focus: "gauge", panX: 0, panY: 4, pressure: 0,   ease: "whip", glow: [0.5, 0.5, 0.6] },
{ t: 4.0,  yaw: -22, pitch: 8,  roll: 5,  zoom: 7.4, focus: "gauge", panX: 0, panY: 0, pressure: 132, ease: "lin" },
// éclaté : 0,4 s en ease-out, tenue en dérive, recomposition en in-out
{ t: 6.93, apart: 0, ease: "lin" },
{ t: 7.33, yaw: -58, pitch: 24, roll: -2, zoom: 1.4,  apart: 1, panY: -40, ease: "o" },
{ t: 8.25, yaw: -74, pitch: 22, roll: -3, zoom: 1.35, apart: 1, panY: -40, ease: "lin" },
{ t: 8.9,  yaw: -22, pitch: 10, roll: 0,  zoom: 2.03, apart: 0, panY: 0, ease: "io" },
{ t: 10,   yaw: -26, pitch: 8,  roll: 0,  zoom: 2.15, panY: 0, ease: "o" },
```
Chaîne de rendu :
```sh
node motion/render.mjs poses '[{"yaw":-52,"pitch":30,"zoom":4.4,"focus":"hopper"}]' out/p   # choisir l'angle
node motion/render.mjs stills 0,1.2,2.3,3.5,4.6,5.6,7.9,10 out/s                          # vérifier le minutage
node motion/scan.mjs                                                                        # chaque frame propre
node motion/render.mjs blur out/blur --step 4 --most 40
node motion/encode.mjs out/blur out/film.mp4
ffmpeg -i out/film.mp4 -vsync 0 out/check/f_%03d.png                                        # contrôler le MP4 lui-même
```
Ce que fait l'encodage (lu dans `motion/encode.mjs`) :
```sh
magick b_0057_00.png b_0057_01.png … -evaluate-sequence mean avg/f_0057.png   # par frame
ffmpeg -y -framerate 30 -start_number 0 -i avg/f_%04d.png \
  -vf format=yuv420p -c:v libx264 -preset slow -crf 15 -movflags +faststart out/film.mp4
```
Sous-frames nommées `b_<frame sur 4 chiffres>_<sous-frame sur 2 chiffres>.png` ; instant de la sous-frame j de la frame n : `(n + j / subs) / 30`.

## Pièges à éviter
- **Un canal qui bouge pour la première fois en milieu de film a besoin d'une valeur à t = 0**, sinon sa première valeur tient depuis le début.
- Lacet non continu (104 au lieu de 464) : l'objet fait le tour dans le mauvais sens.
- Étirer un film au-delà de 12 s sans ajouter de plans.
- Livrer sans regarder le MP4 : extraire des frames, faire une planche contact d'une douzaine, **regarder**.
- `-vsync 0` est déprécié dans les FFmpeg récents au profit de `-fps_mode passthrough`. (complément)
- CRF 15 + preset slow = fichier lourd, de qualité master ; ré-encoder pour la diffusion si besoin, voir [[Pipeline - Export final multi-formats avec FFmpeg]]. (complément)
- Le film est **muet** : proposer de le caler sur une piste fournie.

## Liens
[[Anatomy Reveal - Index]] · [[Anatomy Reveal - Construire l'objet (pièces, éclaté, look)]] · [[FFmpeg]] · [[Easing]] · [[Timing et durées]] · [[Transitions]] · [[Général - Rendu déterministe image par image]] · [[Général - Boucle de revue par planches contact]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Rythme et sync audio]] · [[SFX - Placement des bruitages sur une animation]] · [[Blender - Turntable produit avec le camera path planner]]

## 💎 À retenir
- Structure 10 s : **tumble 1,6 s → 4 × (whip 0,24 s + tenue 0,7–1,2 s) → pull-out → éclaté 0,4 s → tenue 0,9 s → implosion 0,65 s → hero 1,1 s**.
- Whip = **quintique in-out sur 0,24 s** avec flou fort ; tenues en **linéaire** ; éclaté en cubique out.
- Flou **adaptatif** : sous-frames = `ceil(pixels parcourus / 4)`, max 40, moyennées ; jamais un blend fixe.
- En retiming, **les whips ne s'étirent pas** ; au-delà de 12 s on ajoute des plans.
- Encodage : `libx264 -preset slow -crf 15 -pix_fmt yuv420p +faststart`, 30 fps.
