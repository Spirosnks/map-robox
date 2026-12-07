---
type: skill
source: iart-ai/manim-skills
url: https://github.com/iart-ai/manim-skills
licence: MIT
tags: [manim, python, math, latex, mathtex, valuetracker, 3d, explainer]
---
# iArt — Manim, animation mathématique (`manim`)

> Aide-mémoire Manim Community : scènes, mobjects, animations, équations LaTeX, graphes et updaters, 3D et caméra mobile, avec une boucle de vérification par image fixe (`-s`, `-n a,b`) avant tout encodage.

## Quand l'utiliser
Équation qui s'écrit et se transforme terme à terme, fonction tracée avec un point qui la parcourt, preuve géométrique, surface 3D. **Pas** pour du motion d'interface, de la vidéo marketing ou des graphiques métier depuis un CSV ([[Remotion]] ou web).

## Règles clés
- Installation : `pip install manim` (Python 3.9+, ffmpeg, distribution LaTeX pour `Tex` / `MathTex`).
- Rendu : `manim -pql scene.py MaScene`. `-q l|m|h|k` (basse → 4K) ; `-p` lit à la fin ; `-o nom` ; `--format=gif` ; **`-s` enregistre la dernière image en PNG** ; **`-n a,b`** ne rend que les animations d'index a à b. Sorties dans `media/videos/<fichier>/<qualité>/`.
- Trois briques : **Scene** (tout dans `construct()`), **Mobjects**, **Animations** (`run_time` 1 s par défaut).
- Placement relatif : `.next_to(autre, RIGHT, buff=0.5)`, `.align_to`, `.move_to(ORIGIN)`, `.shift(UP*2)`, `arrange` ; pas de coordonnées devinées.
- Animations : `Create`, `Write` (texte), `DrawBorderThenFill`, `FadeIn/Out`, `GrowFromCenter` ; `Transform(a, b)` (a reste l'objet) contre `ReplacementTransform(a, b)` (b le remplace) ; `Indicate`, `Circumscribe`, `Wiggle` ; syntaxe `.animate` pour chaîner (`sq.animate.shift(UP).set_fill(RED)`).
- Easing : `rate_func=` (`smooth` par défaut, `linear`, `rush_into`, `rush_from`, `there_and_back`, `ease_out_bounce`) ; cascade `LaggedStart(*anims, lag_ratio=0.2)` ; `self.wait()` pour tenir les états clés.

| Classe | Moteur | Usage |
|---|---|---|
| `Text` | Pango | libellés, titres |
| `MarkupText` | Pango + balisage | styles en ligne sans LaTeX |
| `Tex` | LaTeX texte | prose avec un peu de maths |
| `MathTex` | LaTeX maths | équations |

- Chaînes **brutes** `r"..."` pour le TeX. Étapes d'algèbre : `TransformMatchingTex` avec des groupes `{{ }}` pour aligner les termes ; `TransformMatchingShapes` hors TeX. Cibler un glyphe : `eq[0][2]`, ou `index_labels(eq)` pour déboguer.
- Graphes : `Axes` + `ax.plot(lambda x: ...)` ; placer **toujours** via `ax.c2p(x, y)` ; `ax.get_area`, `ax.get_riemann_rectangles(courbe, dx=0.5)`.
- Valeurs vivantes : un seul `ValueTracker` comme source de vérité + `always_redraw(fn)` (reconstruit) ou `add_updater` (mute) ; `clear_updaters()` avant la suite.
- 3D : `ThreeDScene`, `set_camera_orientation(phi=, theta=)` en `DEGREES`, `Surface(resolution=(n, m))`, `begin_ambient_camera_rotation(rate=0.1-0.3)`, `add_fixed_in_frame_mobjects(label)` pour un titre épinglé à l'écran. 2D : `MovingCameraScene`, `self.camera.frame.animate.scale(0.5)` (zoom avant), `save_state()` / `Restore`.

## Patterns / Code
```python
class Trace(Scene):
    def construct(self):
        ax = Axes(x_range=[0, 4], y_range=[0, 16])
        curve = ax.plot(lambda x: x**2, color=BLUE)
        t = ValueTracker(0)
        dot = always_redraw(lambda: Dot(ax.c2p(t.get_value(), t.get_value()**2)))
        self.play(Create(ax), Create(curve)); self.add(dot)
        self.play(t.animate.set_value(4), run_time=3, rate_func=smooth)
```
Vérification : `manim -sql scene.py Trace` (image finale), `manim -sql scene.py Trace -n 0,3` (après les trois premières animations), puis seulement `manim -qh`.

## Pièges à éviter
- LaTeX non compilé : glyphes vides ou carrés ; vérifier sur le PNG.
- Updater laissé actif : il combat les animations suivantes.
- 3D lente : itérer en `-ql` avec une `resolution` basse ; rotation ambiante rapide = désorientation.
- Objets hors du cadre 16:9 ou qui se chevauchent : contrôler sur les images fixes.
- **Recoupement** : concorde avec [[Manim]] et [[Pipeline - Explainer mathématique avec Manim]] ; le vault mentionne aussi Typst et le rendu par sections, que cette skill ne couvre pas. L'apport propre est la boucle `-s` / `-n a,b`, équivalent Manim de [[iArt - Boucle deliver-and-verify]].

## Liens
[[Manim]] · [[Pipeline - Explainer mathématique avec Manim]] · [[ManimCommunity-manim]] · [[Easing]] · [[iArt - Explainer - Script, storyboard et diagrammes]] · [[iArt Motion Skills - index]]

## 💎 À retenir
`-sql` et `-n a,b` pour contrôler des images fixes avant d'encoder ; `c2p` pour tout placement sur des axes ; un `ValueTracker` unique avec `always_redraw` ; `TransformMatchingTex` et `{{ }}` pour l'algèbre.
