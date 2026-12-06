---
type: skill
source: scrolltide/ai-studio-skill
url: https://github.com/scrolltide/ai-studio-skill/blob/main/skills/scrolltide-ai-studio/house-style.md
licence: MIT
tags: [web, design-system, easing, durees, typographie, couleur, scroll, accessibilite]
---
# Scrolltide - House style mesuré

> Les valeurs par défaut du look et du mouvement Scrolltide, **mesurées** (et non inventées) le 23 nov. 2026 sur le source des 317 builds publiés (155 templates, 124 composants, 24 sections, 14 écrans UI). Idée directrice : **un moment de scroll, des médias réels, un fond calme**. Un build de départ prime sur ce fichier quand il fixe une valeur exprès.

## Quand l'utiliser
Avant de changer le look d'un build, pour construire une page from scratch, ou comme grille de critique (« les 3 pires écarts »).

## Règles clés
**Fond (ground)**
- Sombre = **encre, pas noir** : 38 des 61 builds sombres teintent leur quasi-noir à froid (`#04050a`, `#05070c`, `#07080b`, `#03060a`), 5 seulement utilisent `#000000`.
- Clair = **papier, pas blanc** : 47 des 57 builds clairs en pierre chaude (`#e9e1d3`, `#efe9df`, `#f2eee6`, `#ebe8e1`), 1 seul `#ffffff`.
- Sombre/clair quasi à égalité (61/57) → choisir selon la marque.
- **Apron** : la fin d'un stage épinglé porte un bloc plein de la couleur de la section suivante → pas de couture.
- Fond posé sur `html` et `body` dans la première règle CSS (pas de flash).

**Accent** (règle maison) : **une teinte par page**, sur de petites pièces actives (eyebrow, point de statut, barre de progression, le mot surligné, focus ring). Cartes en graphite (sombre) ou pierre (clair) avec léger reflet intérieur. Jamais un glow coloré par carte ; jamais un dégradé violet→bleu comme visuel.

**Typographie**
| Rôle | Choix | Part |
|---|---|---|
| Texte & UI | Inter | 68 % des builds |
| Display à caractère | Satoshi, Michroma, Bodoni Moda, Playfair Display, Archivo, Fraunces, Anton | selon marque |
| Le mot serif | Instrument Serif italic | 17 % |
| Readouts, labels | JetBrains Mono, Geist Mono, IBM Plex Mono, Martian Mono | 13 %+ |
- 1–2 familles dans 70 % des builds (3 = display + texte + mono).
- **Le mot serif** : dans un titre sans, *un seul* mot en serif italique.
- Tailles fluides : titres de section `clamp(…, 5vw, 64px)` ; heros `clamp(…, 6vw, 80px)` à `clamp(…, 8vw, 104px)`.
- Wordmark bord à bord : **mesuré**, pas en `vw`.
- Interlettrage : corps/UI `-0.01em` ; display `-0.02em` à `-0.04em` ; labels mono capitales `+0.08em`, `+0.14em`, `+0.16em`, `+0.2em`.
- Interlignage : display `1` ; display énorme `0.9–0.95` ; corps `1.5–1.6`.
- Nombres qui changent : `font-variant-numeric: tabular-nums`.

**Formes** : actions en **pills `999px`** (rayon le plus utilisé) ; **cartes à 28px** ; pièces techniques nettes **2–6px** (tags, HUD, stills, chips) ; rayon intérieur = rayon extérieur − gap (ou carré).

**Mouvement minuté** (entrées, hovers, états)
| Usage | Courbe | Fréquence |
|---|---|---|
| Entrées, reveals | `cubic-bezier(0.16, 1, 0.3, 1)` | la plus utilisée (52 builds) |
| Entrées plus douces | `cubic-bezier(0.22, 1, 0.36, 1)` | 44 |
| Pops, toggles, checks | `cubic-bezier(0.34, 1.56, 0.64, 1)` | dépassement type ressort (27) |
| Swaps de cartes/étapes | `cubic-bezier(0.2, 0.7, 0.1, 1)` | stabilisation rapide (27) |
| Sheets, changements d'état | `cubic-bezier(0.65, 0, 0.35, 1)` | in-out symétrique (13) |
Durées : **200 ms** hovers ; **250–400 ms** états UI ; **600–800 ms** entrées ; **1.2–1.6 s** gros reveals et sorties de preloader.

**Mouvement scrollé** : pas minuté du tout — **arithmétique sur la progression**, chaque beat = une plage de progression easée en `easeOutCubic` ou `smoothstep`. Jamais de transition CSS sur une propriété écrite par le scroll.

**Scroll**
- **Une boucle rAF** pour la page (63 % des builds ont la leur) ; Lenis `lerp: 0.09`. ScrollTrigger : 1 % ; `useScroll` de Motion : 2 %.
- Longueurs : film complet le plus souvent **600vh** (50 builds) ; beat épinglé unique **200–450vh** (SELENE : hero 440, trajectoire 380, reel 340). Hauteurs en **`svh`**.
- **Frames plutôt que vidéo** pour scrubber : 62 builds en séquence canvas contre 13 en `<video>`.
- Speed-ramper les films longs (courbe monotone). **Un seul élément lourd par viewport.**

**Médias** : télécharger, jamais hotlinker ; deux coupes de tout ce qui remplit l'écran (`d` paysage, `m` portrait) ; calques découpés dans **un seul rendu** ; **WebP** pour frames et calques ; **H.264 MP4 + VP9 WebM** + poster pour les boucles ; images générées OK (le dire si la marque est réelle).

**Mots** : tout dans un fichier de contenu (`src/content.ts`) ; nombres avec unités (« 384,400 km », « 481 frames ») ; readouts vivants (horloge de mission, élévation, heure locale, compte à rebours) en mono petit, tracké, opacité réduite ; boutons qui disent ce qui se passe.

**Toujours** : `prefers-reduced-motion` respecté (75 % des builds ; obligatoire pour tout nouveau travail) — pas de smooth scroll, mappings conservés sans lissage, boucles ambiantes stoppées, état final des entrées affiché ; effets pointeur coupés sous `(hover: none)` ; reveals visibles sans JS (classe `js` sur `<html>`) ; **pas de scroll horizontal à 390, 768, 1280, 1920** ; vrai `<title>`, alt, `aria-hidden` sur le décoratif, focus visible.

**Jamais** : glows arc-en-ciel sur cartes, glassmorphism empilé, blobs comme visuel ; deux libs de scroll ou une lib d'anim sur une boucle maison ; stage qui scroll-jacke ; boîtes grises à la place des médias ; photo stock + voile sombre.

## Patterns / Code
```css
:root { --ground: #05070c; --accent: #4ad7c8; --ease-out: cubic-bezier(0.16, 1, 0.3, 1); }
html, body { background: var(--ground); overflow-x: clip; }
.btn { border-radius: 999px; transition: transform 200ms var(--ease-out); }
.card { border-radius: 28px; }
.label { font-family: 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.14em; }
h1 { font-size: clamp(2.5rem, 6vw, 80px); line-height: 1; letter-spacing: -0.03em; }
```
(Valeurs de l'exemple tirées des plages ci-dessus ; l'accent est arbitraire.)

## Pièges à éviter
- **Contradictions repérées** : « jamais une lib d'animation » alors qu'Aurora, Monsoon et Glacier utilisent framer-motion et Visor Motion (ce sont des heros sans scroll-driven : la règle vise les pages pilotées par le scroll). « Jamais de hotlink » alors que les design notes de Visor gardent volontairement des avatars Unsplash hotlinkés. Les pourcentages de typo portent sur les builds qui chargent des web fonts, pas sur les 317.
- Ne pas appliquer ces moyennes contre un choix explicite du build de départ.
- (complément) Les noms de courbes : `0.16,1,0.3,1` ≈ easeOutExpo, `0.22,1,0.36,1` ≈ easeOutQuint, `0.34,1.56,0.64,1` ≈ easeOutBack, `0.65,0,0.35,1` ≈ easeInOutCubic.

## Liens
[[Easing]] · [[Timing et durées]] · [[Typographie animée]] · [[Scrolltide - Moteur de scroll]] · [[Scrolltide - Typo, reveals et video hero]] · [[Scrolltide AI Studio - Index]]

## 💎 À retenir
Chiffres à graver : **encre teintée / papier chaud** (jamais #000/#fff), **un accent**, Inter + un mot en Instrument Serif italique, **pills 999px, cartes 28px, technique 2–6px**, entrée `cubic-bezier(0.16,1,0.3,1)` en **600–800 ms**, hover 200 ms, film **600svh**, beat 200–450svh, frames > vidéo, **un seul élément lourd par viewport**.
