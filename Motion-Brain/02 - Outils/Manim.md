---
type: outil
source: ManimCommunity/manim
url: https://github.com/ManimCommunity/manim
licence: MIT
tags: [motion, manim, python, explainer, math, latex, typst, rendu-programmatique]
---
# Manim (Community Edition)

> Moteur d'animation **en Python** pour vidéos explicatives précises (style 3Blue1Brown) : formes, équations LaTeX/Typst, graphes, transformations entre objets. À utiliser quand l'animation doit être **exacte, reproductible et pilotée par du code**, pas quand elle doit être « organique ».

Version lue : **0.22.1** (Python ≥ 3.11) ; version testée : 0.22.1 de PyPI sous Python 3.13 (installation : [[Général - Environnement de test (installation)]]). Fork communautaire (ManimCE) de `3b1b/manim` : les deux ne sont **pas** compatibles, ne mélangez pas leurs docs.

## Quand l'utiliser
- Explainers maths / data / algo : équations qui se transforment, graphes, géométrie, schémas.
- Animations générées en masse (une scène paramétrée → N vidéos).
- Overlays avec alpha à composer ensuite dans [[After Effects]], [[Remotion]] ou [[FFmpeg]].
- **Pas** idéal pour : personnages, illustrations dessinées, UI web interactive (→ [[Lottie]], [[GSAP]], [[Motion (Framer Motion)]]).

## Règles clés

### Modèle mental
- Tout se passe dans `Scene.construct()`. `self.add()` affiche sans animer, `self.play(...)` anime, `self.wait(s)` tient.
- Unités : l'image fait **8 unités de haut** (`config.frame_height = 8`) et ≈14,22 de large en 16:9. Origine `ORIGIN` au centre ; `UP/DOWN/LEFT/RIGHT` = vecteurs unitaires.
- `Mobject` = objet affichable ; `VGroup` = groupe vectoriel (indexable, itérable).

### Valeurs par défaut (code source)
| Paramètre | Défaut |
|---|---|
| `run_time` d'une animation | **1,0 s** |
| `self.wait()` | **1,0 s** |
| `lag_ratio` (Animation) | 0 |
| `lag_ratio` de `LaggedStart` | **0,05** (`DEFAULT_LAGGED_START_LAG_RATIO`) ; `Succession` = 1 ; `AnimationGroup` = 0 |
| `rate_func` par défaut | `smooth` (sigmoïde, `inflection=10`) |

### Qualités de rendu (`-q`)
| Flag | Résolution | fps |
|---|---|---|
| `-ql` | 854×480 | 15 |
| `-qm` | 1280×720 | 30 |
| `-qh` | 1920×1080 | 60 |
| `-qp` | 2560×1440 | 60 |
| `-qk` | 3840×2160 | 60 |

Itérer en `-ql`, livrer en `-qh`/`-qk`. Forcer un fps : `--fps 30` (ou 24/25 pour coller à un montage).

### Rate functions = easing
Liste complète dans `manim/utils/rate_functions.py`.
- **Exportées directement** (non standard) : `linear`, `smooth`, `smoothstep`, `smootherstep`, `smoothererstep`, `rush_into`, `rush_from`, `slow_into`, `double_smooth`, `there_and_back`, `there_and_back_with_pause`, `running_start`, `not_quite_there`, `wiggle`, `squish_rate_func`, `lingering`, `exponential_decay`.
- **Standard easings.net** (non exportées → préfixer) : `rate_functions.ease_in_sine`, `ease_out_cubic`, `ease_in_out_quint`, `ease_out_expo`, `ease_out_back`, `ease_out_elastic`, `ease_out_bounce`, etc. (sine, quad, cubic, quart, quint, expo, circ, back, elastic, bounce × in/out/in_out).
- Correspondance pratique avec [[Easing]] :
  - entrée d'élément → `rate_functions.ease_out_cubic` / `ease_out_quint`
  - sortie → `rate_functions.ease_in_cubic`
  - déplacement à l'écran → `smooth` (défaut) ou `ease_in_out_cubic`
  - pulse / « regarde ici » → `there_and_back` (revient à 0 : idéal pour `Indicate`-like)
  - anticipation → `running_start` (recule avant de partir, `pull_factor=-0.5`)
  - overshoot → `rate_functions.ease_out_back`

### CLI essentielle
```bash
manim -pql scene.py MaScene          # preview rapide 480p15
manim -qh scene.py MaScene            # 1080p60
manim -sqh scene.py MaScene           # dernière frame seulement (PNG) = poster
manim -qh -t scene.py MaScene         # fond transparent → .mov (format auto)
manim -qh --format=webm -t scene.py S # webm avec alpha
manim -qh --format=png-sequence scene.py S   # séquence PNG numérotée
manim -qh --format=gif scene.py S
manim -qh -r 1080,1920 --fps 30 scene.py S   # vertical 9:16 (voir piège frame_width)
manim -a scene.py                     # toutes les scènes du fichier
manim -n 3,6 scene.py S               # seulement les animations 3 à 6
manim --save_sections scene.py S      # une vidéo par section + JSON (dossier sections/)
manim --dry_run scene.py S            # exécute la scène sans écrire de fichier (vérif rapide)
manim cache clear -ql scene.py S      # vider le cache (mêmes -q/-r/--fps que le rendu visé)
```
- **Fond** : pas d'option CLI en 0.22.1 — `-c` est `--config_file` (`manim -c WHITE …` → `FileNotFoundError`). Mettre `config.background_color = WHITE` en tête de fichier, ou `background_color = WHITE` dans la section `[CLI]` de `manim.cfg`.
- `--timeline-output` (vu dans le dépôt) **n'existe pas** dans la 0.22.1 publiée sur PyPI (`No such option`) : pour les durées, utiliser le JSON de `--save_sections`.
- Noms de sortie constatés : `media/videos/<fichier>/480p15/<Scene>.mp4|.mov|.webm`, GIF `<Scene>_ManimCE_v0.22.1.gif`, poster `-s` → `media/images/<fichier>/<Scene>_ManimCE_v0.22.1.png`, séquence → `media/images/<fichier>/<Scene>/0000.png…` (PNG RGBA).
- `-t` : le `.mov` est du **QuickTime Animation (`qtrle`, `argb`)**, pas du ProRes ; le `.webm` est du VP9 avec `alpha_mode=1`. Convertir avec [[FFmpeg]] si le monteur exige du ProRes 4444.
`--format` ∈ `auto | mp4 | mov | webm | gif | png | png-sequence | none`. `auto` = MP4 si opaque, **MOV si transparent**. MP4 + transparence est **refusé**.

Sorties : `media/videos/<fichier>/<hauteur>p<fps>/<Scene>.mp4`, images dans `media/images/…`.

## Patterns / Code

### Scène type explainer
```python
from manim import *

class Intro(Scene):
    def construct(self):
        title = Text("Loi de Pythagore", font_size=72)
        eq = MathTex(r"{{ a^2 }} + {{ b^2 }} = {{ c^2 }}", font_size=96)
        self.play(Write(title), run_time=1.2)
        self.play(title.animate.to_edge(UP).scale(0.6),
                  rate_func=rate_functions.ease_in_out_cubic)
        self.play(FadeIn(eq, shift=UP * 0.3),
                  rate_func=rate_functions.ease_out_cubic, run_time=0.6)
        self.play(eq.animate.set_color_by_tex("c^2", YELLOW))
        self.wait(0.5)
```

### Stagger (cascade)
```python
dots = VGroup(*[Dot() for _ in range(12)]).arrange(RIGHT, buff=0.3)
self.play(LaggedStart(*[GrowFromCenter(d) for d in dots], lag_ratio=0.1), run_time=1.5)
# ou directement sur un groupe :
self.play(dots.animate(lag_ratio=0.1, run_time=1.5).shift(DOWN))
```
`lag_ratio` = fraction de la durée d'une sous-animation avant de lancer la suivante (0 = simultané, 1 = l'une après l'autre). Fonctionne récursivement sur les sous-objets.

### Transformations d'équations
```python
a = MathTex(r"{{ x }}^2 = {{ 4 }}")
b = MathTex(r"{{ x }} = \pm {{ 2 }}")
self.play(TransformMatchingTex(a, b))
```
- `{{ … }}` isole des sous-chaînes ; `{{` doit être en début de chaîne ou précédé d'un espace (sinon `\frac{{{n}}}{k}` reste intact).
- `substrings_to_isolate="x"` pour colorer chaque `x`, puis `set_color_by_tex("x", YELLOW)` (match **exact**).
- Debug d'index : `self.add(index_labels(eq[0]))`.
- `MathTex` est compilé dans un environnement `align*` → `&` et `\\` pour aligner.

### Texte : trois moteurs
| Classe | Moteur | Usage |
|---|---|---|
| `Text`, `MarkupText`, `Paragraph` | Pango | titres, toute langue, polices système (`font=`, `weight=`, `slant=`, `t2c=`, `gradient=`) |
| `Tex`, `MathTex` | LaTeX (install TeX requise) | équations |
| `Typst`, `MathTypst` | Typst (`pip install "manim[typst]"`, pas de TeX) | équations sans LaTeX ; `eq.select("lhs")` |

### Valeur animée + updater (compteur, jauge)
```python
t = ValueTracker(0)
num = always_redraw(lambda: DecimalNumber(t.get_value(), num_decimal_places=0).to_edge(UP))
self.add(num)
self.play(t.animate.set_value(100), run_time=2, rate_func=rate_functions.ease_out_expo)
```
`DecimalNumber` (comme `Integer`) compose ses chiffres avec **LaTeX** par défaut → `FileNotFoundError: 'latex'` sans TeX installé. Sans LaTeX : `DecimalNumber(…, mob_class=Text)` ou `Text(f"{t.get_value():.0f}")` (les deux testés).

### Son, sous-titres, sections
```python
self.add_sound("click.wav", time_offset=0, gain=-6)          # mixé dans le rendu
self.add_sound("voix.wav", gain_to_background=-12)            # ducking de la musique déjà ajoutée
self.play(Create(c), subcaption="Un cercle", subcaption_duration=1)  # .srt généré
self.next_section("partie-2")    # découpe en fichiers avec --save_sections (pas de chapitres dans le MP4)
```
`self.time` (temps courant de scène) permet de caler une animation sur un timestamp audio : `self.wait(beat_t - self.time)` (voir [[Sync animation sur la musique (pipeline librosa)]]).

### Voix off
Plugin officiel `manim-voiceover` : `with self.voiceover(text="…") as tracker: self.play(…, run_time=tracker.duration)` — la durée d'animation suit la durée de l'audio (TTS ou micro).

## Pièges à éviter
- **`-l` n'est plus « low quality »** en 0.22 : c'est `--live-preview` (renderer OpenGL). Utiliser `-ql`. Beaucoup de tutos anciens écrivent `-pl`. (Vérifié : `manim -l` → `ValueError: CairoRenderer does not support live preview`.)
- **Sans LaTeX** : `MathTex`, `Tex`, mais aussi `DecimalNumber`, `Integer` et les graduations chiffrées des axes échouent. Solutions : `Text`, `mob_class=Text`, ou `MathTypst` (`pip install "manim[typst]"`, testé : `MathTypst("a^2 + b^2 = c^2")` se rend sans TeX).
- `.animate` interpole état initial → état final : `square.animate.rotate(PI)` **ne tourne pas** (états identiques) et les coins « rétrécissent » sur les rotations. Utiliser `Rotate(mob, angle=PI)`.
- `Transform(a, b)` garde `a` à l'écran (il prend la forme de `b`) ; `ReplacementTransform(a, b)` remplace `a` par `b`. Mélanger les deux = références perdues.
- Section sans animation = supprimée silencieusement → ajouter `self.wait()`.
- `-o nom` n'est pas un choix de format : `-o movie.mov --format=mp4` donne `movie.mov.mp4`.
- **Vertical 9:16** : `-r 1080,1920` ne change que les pixels ; `frame_width` reste à ≈14,22 unités. Vérifié au rendu : l'image n'est pas déformée mais **toute la scène est rétrécie** pour faire tenir 14,22 unités dans 1080 px (un cercle de rayon 1 fait 152 px de diamètre, le cadre 16:9 flotte au milieu avec d'énormes bandes vides). Correctif vérifié : `config.frame_width = 4.5` (= 8 × 9/16) en tête de fichier **en plus** de `-r 1080,1920`, ou tout dans `manim.cfg` : `[CLI]` `pixel_width = 1080`, `pixel_height = 1920`, `frame_rate = 30`, `frame_width = 4.5` (`frame_height` reste 8).
- `t2c` + ligatures (« fl », « fi ») décale les couleurs → `disable_ligatures=True` ou `MarkupText`.
- Polices `Text` : doivent être installées et connues de Pango (`manimpango.list_fonts()`).
- Le rendu est mis en cache par segment ; changer `--video-codec`/`--pixel-format` invalide le cache. Vider : `manim cache clear -ql scene.py Scene` — sans `-q`, la commande vise le dossier 1080p60 et répond « Removed 0 cached segment(s) ».
- 3b1b/manim (`manimgl`) ≠ ManimCE : imports, CLI et classes diffèrent.

## Liens
- Principes : [[Easing]], [[Timing et durées]], [[12 principes de l'animation]], [[Typographie animée]], [[Rythme et sync audio]]
- Outils : [[FFmpeg]] (post-traitement, alpha, 9:16), [[After Effects]], [[Remotion]], [[librosa]], [[WhisperX]]
- Workflows : [[Pipeline - Explainer mathématique avec Manim]], [[Pipeline - Export final multi-formats avec FFmpeg]], [[Pipeline - Audio vers vidéo synchronisée]]
- Source : [[ManimCommunity-manim]]

## 💎 À retenir
- Itérer `manim -pql`, livrer `-qh` (1080p60) ; `-t` donne du **MOV avec alpha** (jamais MP4).
- Défauts : `run_time=1 s`, `rate_func=smooth`. Pour un motion « pro », remplacez par `rate_functions.ease_out_cubic` (entrées) et `ease_in_cubic` (sorties), et raccourcissez à 0,4–0,8 s.
- `{{ }}` + `TransformMatchingTex` = la signature Manim pour faire évoluer une équation.
- `self.add_sound` + `self.time` suffisent pour caler des animations sur des beats/mots détectés ailleurs.
- En 0.22 : `-l` = live preview, `--format=gif|webm|mov|png-sequence` choisit l'artefact, `--save_sections` exporte un JSON (nom, durée, nb de frames par section). Pas de `--timeline-output` ni d'option CLI de fond dans la 0.22.1 PyPI.

> ⚠️ Testé le 2026-12-07 : Manim Community 0.22.1 (PyPI), Python 3.13, pycairo 1.29.2, manimpango 0.7.1, **sans LaTeX** — rendus `-ql` (854×480, 15 fps confirmé), `-s`, `-t` (MOV `qtrle`/`argb`), `--format=webm -t` (VP9 alpha), `--format=png-sequence`, `--format=gif`, `--format=mp4 -t` (refusé comme annoncé), `-r 1080,1920 --fps 30`, `-a`, `-n 3,6`, `-o` (`movie.mov.mp4` confirmé), `--save_sections`, `--dry_run`, `cache clear` ; scène type, stagger, `ValueTracker`, `add_sound`, `subcaption` (.srt généré), `next_section`, `Rotate`, rate functions (exports directs vs `rate_functions.`), `frame_height` 8 / `frame_width` 14,22, `DEFAULT_LAGGED_START_LAG_RATIO` 0,05, `MathTypst`. Corrigé : `-c WHITE` (c'est `--config_file`), `--timeline-output` (absent de la 0.22.1 PyPI), `DecimalNumber` qui exige LaTeX, piège 9:16 précisé et vérifié, `cache clear` avec `-q`, pas de chapitres MP4. **Non testé** (pas de LaTeX) : `MathTex`, `Tex`, `TransformMatchingTex`, `set_color_by_tex`, `index_labels` ; non testés aussi : `-p` (pas d'afficheur), `-qh`/`-qk`, `gain_to_background`, `manim-voiceover`, renderer OpenGL.
