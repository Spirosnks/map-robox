---
type: skill
source: Nutlope/hallmark
url: https://github.com/Nutlope/hallmark/tree/main/skills/hallmark/references/themes
licence: MIT
tags: [hallmark, themes, design-tokens, oklch, posture, genre, motion-character, landing-page]
---
# Hallmark - Thèmes (50) par famille

> Hallmark distribue (« deal ») 3 thèmes parmi un catalogue de **50 matériaux**. Un thème est **un matériau, pas un plan** : papier, encre, polices, filets, rayons, profondeur, texture, contrôles, **motion** et voix. Il ne dit jamais ce que la page contient. Chaque thème a une section `## Motion` qui décide **combien bouge** : la majorité choisit « l'état seulement ». Source : `references/themes/*.md` et `index.json`.

## Quand l'utiliser
Choisir une direction visuelle et un **caractère de motion** cohérent pour une landing page ou une démo web ; s'inspirer de la façon dont chaque matériau justifie (ou refuse) le mouvement. Utile aussi pour donner un « look » à un explainer [[Remotion]] qui doit ressembler à un site.

## Règles clés
- **Genre** (choisi en silence d'après le prompt) : *AI tool, génératif, musique, vidéo, voix, dark* → **atmospheric** ; *SaaS, API, dev tool, infra, B2B* → **modern-minimal** ; *playful, fun, kids, jeux, communauté* → **playful** ; sinon **editorial** (le défaut). Une fois le thème distribué, **son genre l'emporte**.
- **Postures** (part de couleur) : **restrained** (accent < 5 % du viewport, un signal), **committed** (une couleur porte 30–60 % de la surface), **full-palette** (3–4 rôles nommés : field, signal, seal, ink), **drenched** (la surface est la couleur). Répartition : committed 21, restrained 18, full-palette 8, drenched 3.
- **En-tête de thème** : `paper` (bande light > 85 % L, mid 30–85, dark < 30, puis L et teinte), `display` (classe + police), `accent` (bande + teinte), `posture`, `keywords` (10–25 mots qui routent le prompt).
- **Hiérarchie** : là où un thème et une forme/un genre/le craft divergent sur matériau, contrôles ou **motion**, **le thème gagne** ; le Floor et les mots de l'utilisateur battent les deux.
- Tokens partagés (scaffold `theme.mjs`) : `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-in: cubic-bezier(0.7, 0, 0.84, 0)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`, `--dur-micro: 120ms`, `--dur-short: 220ms`, `--dur-long: 420ms` (détail dans [[Hallmark - Motion et microinteractions]]).

### Editorial (20)
| Thème | Posture | Papier | Display | Accent | Motion (résumé) |
|---|---|---|---|---|---|
| Almanac | restrained | mid L84 | Hanken Grotesk | magenta | état seul : ligne teintée au survol, soulignement qui s'épaissit ; aucun reveal ni count-up |
| Atelier | restrained | light 94.5 | Sentient | cool | fondu après les fonts ; bandes qui se déroulent une fois (`--ease-out`, `--dur-long`) ; « air » qui dérive, en pause hors écran |
| Broadside | committed | light 92 | Six Caps | warm | imprimé donc immobile ; une ligne ajustée une fois au chargement des fonts |
| Brutal | committed | light 97.5 | Libre Franklin | jaune | rien ne glisse : l'état bascule **en une frame** (inversion encre/papier) |
| Carnival | full-palette | light 92 | Big Shoulders Display | jaune | survol = couleur seulement ; press = offset à 1px ; seule boucle : marquee à **8 s/cycle ou plus lent** |
| Editorial | restrained | light 97 | Bricolage Grotesque | vert | soulignement vert qui pousse (`--dur-short`) ; rien au scroll |
| Formwork | restrained | mid L74 | Oswald | warm | « le béton ne bouge pas » ; press `--dur-micro` |
| Garden | committed | light 95.8 | Vollkorn | vert | état seul, `--dur-short` ; ni reveal, ni stagger, ni parallax |
| Grid | full-palette | light 97.5 | Radio Canada Big | cool | lettre/lien qui vire au rouge ; valeur affiche qui change sur place |
| Hedgerow | drenched | dark L24 | Prata | vert | immobile ; primaire qui s'éclaircit, filet chartreuse |
| Ink | restrained | light 99.5 | Epilogue | teal | filtre qui s'applique en tapant ; soulignement teal `--dur-micro` |
| Loom | committed | light 95 | Libre Caslon Display | cool | soulignement indigo, primaire vers `--color-accent-2` |
| Manifesto | committed | dark L13 | Anton | warm | **un clip reveal** : le titre hero se dévoile vers le haut (`clip-path: inset()`, jamais un fondu doux) sur `--dur-long` |
| Newsprint | restrained | light 94 | Zilla Slab | warm | soulignement qui s'épaissit ; rien qui tape ou défile tout seul |
| Riso | committed | light 97 | Cabinet Grotesk | rose | **un reveal** : le tambour rose se pose dans son décalage une fois au chargement |
| Solstice | restrained | light 94 | Yeseva One | warm | onglet qui change son panneau, ligne éclairée au survol |
| Specimen | restrained | light 96.5 | Bodoni Moda | cool | un échantillon prend la taille/graisse donnée ; rien à l'arrivée |
| Sport | restrained | light 98 | Saira Condensed | volt | données live changées sur place, **jamais en comptant** |
| Studio | restrained | light 97.2 | Hedvig Letters Serif | warm | guides qui se tracent une fois ; un système qui tourne toutes les quelques secondes **s'arrête au moindre choix** |
| Vellum | committed | light 94 | Grenze Gotisch | cool | immobile ; soulignement pigment, lavis de ligne `--dur-micro` |

### Modern-minimal (12)
| Thème | Posture | Papier | Display | Accent | Motion (résumé) |
|---|---|---|---|---|---|
| Blueprint | drenched | mid L35 | Chakra Petch | neutre | statique ; une cote peut se tracer une fois (`scaleX` depuis son trait, `--dur-long`) |
| Cobalt | restrained | light 98.5 | Familjen Grotesk | cool | un champ qui tourne à **30 fps** avec une loupe au pointeur, en pause hors écran ; connecteurs tracés une fois |
| Console | restrained | dark L17 | Host Grotesk | ambre | une valeur change quand sa source change (`--dur-short`) ; un graphique peut se tracer une fois |
| Coral | restrained | light 97 | General Sans | warm | une fois en vue : le « job » se joue sur le bureau en **~6 s**, puis immobile |
| Dose | committed | light 97.6 | Schibsted Grotesk | vert | lumière qui dérive sur **90 s** ; une fois en vue : couvercle, étiquette, tampon, onde |
| Dusk | committed | dark L17.5 | Wix Madefor Display | cool | photo hero qui dérive de **6 % en 48 s** ; lignes qui montent une fois en stagger ; barres qui poussent depuis leur pied |
| Furrow | committed | light 96 | Red Hat Display | warm | une fois en vue : épingles dans l'ordre chronologique, tracé de route, carte, loupe |
| Rim | committed | dark L9 | Switzer | warm | état `--dur-short` ; une heure live qui tique une fois par minute |
| Terrazzo | restrained | light 96 | Syne | warm | immobile ; une ligne filtrée part **sans animation** |
| Ultraviolet | committed | light 95 | Outfit | cool | rapide et sec ; au plus un settle au chargement depuis un état déjà visible |
| Vantage | restrained | dark L13.5 | Geologica | lime | nuage qui tourne (un tour en **2 min**), balayage toutes les **6–8 s** en ease-in-out, tilt de quelques degrés au pointeur |
| Wayfind | committed | light 95.5 | Chivo Mono | cool | raide comme un tableau des départs : couleur en `steps(1)` ; un point clignote **une fois** à la mise à jour |

### Playful (9)
| Thème | Posture | Papier | Display | Accent | Motion (résumé) |
|---|---|---|---|---|---|
| Arcade | full-palette | dark L14 | Silkscreen + Bungee | ember | physique de press `--dur-micro` ; ligne-curseur en `steps(1)`, sans fondu |
| Halftone | committed | light 96.2 | Ultra | warm | un bouton fonce d'un cran ; « l'écran ne bouge jamais » |
| Hum | full-palette | light 97 | Chillax | jaune | **posture spring déclarée** : `--ease-spring` sur le contrôle primaire seulement, le reste en `--ease-snap`, jamais `scale()` |
| Overprint | full-palette | light 91.5 | Anybody | cool | « la presse ne tweene pas » : le survol passe teal → orange **d'un coup** |
| Paste-up | committed | mid L73 | League Gothic | jaune | physique du papier : bouton qui tombe de **1 px** au survol, **4 px** au press |
| Piste | committed | light 98.5 | Barlow Condensed | cool | immobile ; un cran de teinte au survol |
| Squeeze | drenched | mid L41 | Gabarito | warm | press de 1 px, tuile choisie cerclée ; rien qui ne se presse ne réagit |
| Sticker | full-palette | light 95.7 | Bowlby One SC | magenta | le survol soulève de **2 px et tourne d'un degré** ; le press écrase sur l'ombre |
| Werkstatt | full-palette | mid L84 | Jost | cool | statique comme un prospectus imprimé |

### Atmospheric (9)
| Thème | Posture | Papier | Display | Accent | Motion (résumé) |
|---|---|---|---|---|---|
| Bloom | committed | light 97 | Ranade | warm | une fois en vue : l'entrée se dessine (~3 s), notes, tête de lecture, pistes |
| Darkroom | restrained | dark L12.5 | Sofia Sans Extra Condensed | ambre | immobile comme un tirage ; une photo peut « monter » une fois comme dans le bac |
| Kiln | full-palette | dark L13 | Boska | warm | lent et thermique : couleurs sur `--dur-long` ; rien ne pulse ni ne brille |
| Lumen | restrained | dark L12.5 | Instrument Serif | warm | un reveal : le soulignement du verbe se trace une fois ; réponse streamée tapée une fois |
| Midnight | committed | dark L14 | Mona Sans | cool | un settle : texte hero de **0.6 à 1** d'opacité sur `--dur-long`, une fois |
| Refract | restrained | light 98.2 | Funnel Display | cool | eau à « vitesse de piscine » (~12 s par motif), bande de lumière en 60 s ; panneaux +2 px au survol |
| Ribbon | committed | light 98.5 | Instrument Sans | teal | lent et respirant, `--dur-long` en `--ease-in-out` ; un canvas ambiant et une boucle CSS au plus |
| Spore | committed | dark L15 | Young Serif | warm | état en une frame ; rien ne révèle, ne pousse, ne boucle |
| Terminal | committed | dark L12.5 | Martian Mono | vert | image en glyphes résolue rangée par rangée depuis du bruit (~1,5 s), une fois ; session qui se tape une fois en vue |

## Patterns / Code
Exemple de tokens de thème (Dusk, extrait) :
```css
:root {
  --color-paper: oklch(17.5% 0.014 268); --color-paper-2: oklch(21% 0.016 268);
  --color-ink: oklch(96% 0.006 75); --color-accent: oklch(77% 0.10 274);
  --color-accent-2: oklch(83% 0.095 62);
  --glass: oklch(22% 0.018 268 / 0.58); --glass-blur: 22px;
  --shadow-card: 0 1px 0 oklch(100% 0 0 / 0.06) inset, 0 40px 80px -32px oklch(8% 0.02 268 / 0.7);
  --font-display: "Wix Madefor Display", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 18px; --radius-inner: 10px; --tracking-display: -0.022em;
}
```
Dusk a aussi trois « cadrans » (heure de la photo, signaux, surface produit) : deux pages Dusk d'une même session doivent différer sur deux.

Hum (seul thème avec ressort) : `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` sur `.btn--primary` uniquement, `--ease-snap: cubic-bezier(0.22, 1, 0.36, 1)` ailleurs.

## Pièges à éviter
- Les durées longues des thèmes ambiants (48 s, 90 s, 2 min) ne sont **pas** des transitions d'UI : ce sont des boucles ambiantes, en pause hors écran, immobiles en reduced motion, et soumises à la règle « une boucle > 5 s porte un contrôle de pause ».
- Lecture du tableau : environ **la moitié des thèmes refuse tout reveal** ; « Most pages have too much motion, not too little ».
- Le résumé de motion ci-dessus est condensé à partir de la section `## Motion` de chaque fichier ; seuls les fichiers Dusk et Hum ont été lus en entier (les autres via leur section Motion et l'index).

## Liens
[[Hallmark - Index]] · [[Hallmark - Motion et microinteractions]] · [[Hallmark - Macrostructures (21) et genres]] · [[Hallmark - Landing page avec motion maîtrisé]] · [[Easing]]

## 💎 À retenir
Le thème décide combien ça bouge, et la réponse la plus fréquente est « l'état seulement » (soulignement, cran de couleur, press de 1 px). Les rares reveals sont uniques et justifiés par le matériau (clip-wipe de Manifesto, tambour de Riso, settle 0.6→1 de Midnight) ; le seul ressort du catalogue (Hum) est limité au bouton primaire.
