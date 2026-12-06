---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/explainer-high-energy
licence: MIT
tags: [motion, explainer, hype, teaser, typo-cinetique, beat-sync, transitions, html]
---
# Explainer high-energy (promo hype)

> Promo de 12–20 s (15 s par défaut = **8 mesures à 128 BPM**) qui frappe comme un showreel : un changement tous les demi-temps, mais jamais l'impression de cuts aléatoires, parce qu'**une forme porte l'œil à travers chaque transition** (une étincelle devient une ligne, la ligne inonde l'écran, un point final se détache et devient la balle de la scène suivante).

## Quand l'utiliser
- Teaser de lancement, hype reel, sting, promo « showreel » d'un produit ou d'une marque.
- Format court réseaux sociaux où l'énergie prime sur l'explication.

## Règles clés
**Grille** : 6–8 scènes de **1.5–3 s** sur une grille **120–140 BPM**. Gros changements sur les temps, typo sur les croches (1/8) ou doubles croches (1/16). Impacts : ressort légèrement dépassant **ζ ≈ 0.6–0.7**, puis stabilisation.

**Types de scènes** (en choisir, « 6 fortes valent mieux que 8 faibles », une idée par scène) :
1. **Spark open** (sombre) : canvas quasi noir + grille légère ; une marque accent pulse, s'étire en ligne horizontale avec un label mono (`product / launch — 2026`), oscille une fois, puis **s'étend verticalement en aplat plein écran** = fond de la scène suivante.
2. **Brand slam** : nom en grotesque heavy, capitales, énorme, lettres révélées par masques sur des 1/16 consécutifs ; kicker mono au-dessus (`INTRODUCING — 2026`), ligne serif italique dessous (2–4 mots). Morph de graisse thin → black possible. Le point ou le point d'un i **se détache et grossit** en forme de la scène suivante.
3. **Triplet cinétique** : la proposition de valeur en 3 mots/phrases, **2 temps chacun** (3 pour un mot manuscrit), chacun avec son traitement et son fond, swap sec sur le temps : sombre sur crème ; accent sur noir avec le mot répété en contour remplissant le cadre ; blanc sur bleu électrique dans des coins de viseur avec `1920 × 1080` ; mot manuscrit qui se dessine. Entrée en blur/slide rapide, atterrissage avec léger dépassement.
4. **Visuel signature** (le « comment ils ont fait ça ») : champ de cubes 3D ondulant depuis le centre (projection perspective maison sur canvas, couleur par hauteur), flux de particules qui se condense en anneau puis explose, ou blob liquide qui morphe. Cubes = briques, particules = data/IA, liquide = flexibilité. Caméra qui s'incline/orbite lentement.
5. **Micro-moment produit** : carte UI flottante inclinée en 3D, deux cartes fantômes derrière ; curseur → toggle → bouton → barre de progression accent avec % → bouton `Done ✓` → toast en haut à droite.
6. **Preuve** (chiffres réels seulement) : gros compteur qui tourne (chiffres floutés en rotation), donut, barres décalées dont une accent, ligne + tooltip. Sinon : liste de capacités réelles qui slamment.
7. **Pont liquide/morph** : la forme s'effondre en point → onde en anneau sur sombre → devient le point du logo.
8. **End card** (tenue **2 s**) : logo/nom + point accent, tagline serif italique, ligne mono trackée tapée lettre à lettre (URL réelle), filet fin.

**Transitions = objets, pas cuts** : aplat, wipe par barre qui grandit, point qui devient fond, mot qui traverse la caméra. Cut sec autorisé seulement sur un temps fort, **2 fois max**.

**HUD sur chaque scène** : coins de viseur fins, `SCENE 02 / 07` en haut à droite, label catégorie mono en bas à gauche (`KINETIC TYPE`, `PRODUCT`, `DATA`), timecode en bas à droite avec point rouge ; **12–14 px à 1080p, ~50 % d'opacité**.

**Texture** : vignette radiale douce sur tout fond plat, grain très léger (quelques tuiles de grain seedées pré-générées et cyclées), vrai motion blur.

**Typo** : grotesque heavy pour les slams (Inter Tight 900 ou Archivo Black), serif italique pour la ligne humaine (Instrument Serif italic), mono pour HUD (JetBrains Mono ou Geist Mono).

**Palette par défaut** : encre `#0B0B10`, accent `#FF4F1A`, crème `#EDEBE4`, bleu électrique `#2F47FF`, blanc. Couleur principale de marque → accent ; secondaire → bleu (marque monochrome : une teinte foncée de sa couleur). **Max 3 couleurs par scène** hors noir et blanc.

**Son** : 128 BPM ; kick sur chaque temps, clap sur 2 et 4, sub-bass qui suit les fondamentales des scènes, riser filtré vers le brand slam et l'end card, impact (boom grave + burst de bruit) sur chaque aplat, blips tonaux courts par mot tapé, whoosh (sweep de bruit passe-bande) sur chaque transition portée, ring-out doux sur l'end card. Musique sous les hits.

## Patterns / Code
```js
// grille de beat : tout se place en temps musicaux
const BPM = 128, B = 60 / BPM;            // 0.469 s par temps
const at = (bar, beat = 0, sub = 0) => (bar * 4 + beat + sub / 4) * B; // sub en 1/16
// révélation de lettres sur des 1/16 consécutifs
letters.forEach((el, i) => { const k = spring(t - at(1, 0, i), 22, 0.65); el.style.clipPath = `inset(${(1 - k) * 100}% 0 0 0)`; });
```
Final : `node render.mjs demo.html demo.mp4 60 8 8` (8 sous-frames : plus de blur, plus lent).

## Pièges à éviter
- **Bannis** : look « template stock », glows partout, emoji, plus de 3 couleurs par scène, texte illisible d'un coup d'œil, scène sans mouvement.
- Pas plus de deux cuts secs, et seulement sur un downbeat.
- Le triplet reste lisible : 2 temps par mot minimum (≈ 0.94 s à 128 BPM), 3 pour le manuscrit.
- Son synthétisé dans la page : voir la contradiction signalée dans [[Barty-Bart Motion Graphics - Index]].

## Liens
[[Explainer - Du brief au MP4]] · [[Rythme et sync audio]] · [[Typographie animée]] · [[Easing]] · [[12 principes de l'animation]] (squash, overshoot, follow-through) · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[GSAP]] · [[Three.js]] (alternative pour le visuel signature 3D)

## 💎 À retenir
Le secret anti-« diaporama » : **la forme porteuse** — chaque scène hérite d'un objet de la précédente (aplat, point, barre, mot). Ajoutez une grille BPM stricte (temps pour les scènes, 1/16 pour la typo), un HUD de viseur à 50 %, et un seul moment « comment ils ont fait ça ».
