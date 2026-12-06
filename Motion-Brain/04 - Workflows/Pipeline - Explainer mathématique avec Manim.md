---
type: workflow
source: ManimCommunity/manim
url: https://github.com/ManimCommunity/manim
licence: MIT
tags: [motion, workflow, manim, explainer, math, voix-off, sections, python]
---
# Pipeline - Explainer mathématique avec Manim

> Produire un explainer 1–3 min en [[Manim]] : **script découpé en beats narratifs → une section Manim par beat → timing calé sur la voix off → rendu par sections → montage/export**. Le code devient la timeline.

## Quand l'utiliser
- Démonstrations, concepts maths/physique/algo, data storytelling précis, vidéos pédagogiques.

## Règles clés
- **1 idée = 1 section** (`self.next_section("nom")`) : itération rapide (`--save_sections`, `-n`), chapitres auto dans le MP4.
- Rythme pédagogique (complément) : animation d'apparition 0,5–1 s, puis **tenir 1–2 s** (`self.wait`) pour lire ; transformation d'équation 1–1,5 s ; jamais deux nouveautés simultanées.
- Easings : remplacer le `smooth` par défaut par `rate_functions.ease_out_cubic` pour les entrées, `ease_in_out_cubic` pour les déplacements (voir [[Easing]]).
- Cohérence : palette et tailles de police définies une fois (constantes), `config.background_color`.
- Itérer en `-pql`, valider les dernières frames avec `-s`, livrer en `-qh`.

## Étapes

### 1. Script → beats
Tableau : `# | narration | visuel | durée cible`. Chaque ligne = une section.

### 2. Squelette
```python
from manim import *
config.background_color = "#0F1115"
ACCENT, FONT = "#FFD166", "Inter"

class Explainer(Scene):
    def construct(self):
        self.next_section("titre")
        title = Text("Pourquoi a² + b² = c² ?", font=FONT, font_size=60)
        self.play(FadeIn(title, shift=UP * 0.2), rate_func=rate_functions.ease_out_cubic, run_time=0.8)
        self.wait(1.5)
        self.play(FadeOut(title), run_time=0.4)

        self.next_section("triangle")
        tri = Polygon(ORIGIN, RIGHT * 3, UP * 2, color=WHITE)
        self.play(Create(tri), run_time=1.2)
        labels = VGroup(MathTex("a").next_to(tri, DOWN), MathTex("b").next_to(tri, LEFT))
        self.play(LaggedStart(*[Write(l) for l in labels], lag_ratio=0.3))
        self.wait(1)

        self.next_section("equation")
        eq = MathTex(r"{{ a^2 }} + {{ b^2 }} = {{ c^2 }}", font_size=80).to_edge(DOWN)
        self.play(Write(eq))
        self.play(eq.animate.set_color_by_tex("c^2", ACCENT))
        self.wait(2)
```

### 3. Voix off
- Option A — **manim-voiceover** : `class Explainer(VoiceoverScene)`, `with self.voiceover(text="…") as tracker: self.play(…, run_time=tracker.duration)` (TTS ou enregistrement micro pendant le rendu).
- Option B — voix enregistrée à part : transcrire avec [[WhisperX]], puis caler `self.wait(t_mot - self.time)` avant l'animation du mot clé ; `self.add_sound("voix.wav")` au début.
- Sous-titres : `self.play(…, subcaption="texte")` génère un `.srt` à côté de la vidéo.

### 4. Rendu
```bash
manim -pql explainer.py Explainer                       # brouillon
manim -qh --save_sections explainer.py Explainer        # 1080p60 + une vidéo par section + JSON
manim -qh -t --format=mov explainer.py Overlay          # éléments à composer ailleurs (alpha)
manim --fps 30 --dry_run --timeline-output tl.json explainer.py Explainer   # timeline JSON (vérif durées)
```

### 5. Montage / export
- Sections + JSON (`name`, `duration`, `nb_frames`) → montage auto ou dans un NLE.
- Musique de fond + mix : `self.add_sound("music.wav", gain=-18)` puis `gain_to_background` sur la voix, ou mix dans [[FFmpeg]].
- Livrables : [[Pipeline - Export final multi-formats avec FFmpeg]] (pour du vertical, concevoir la scène en 9:16 : `-r 1080,1920` **et** `frame_width=4.5`).

## Pièges à éviter
- Rotation avec `.animate.rotate(PI)` (aucun mouvement) → `Rotate`.
- Section vide supprimée → mettre un `self.wait()`.
- LaTeX non installé → utiliser `Text` ou `MathTypst` (pas de TeX requis).
- Longs rendus : rendre seulement la section en cours (`-n` ou `skip_animations=True` sur les autres).
- `-l` ≠ low quality en 0.22 (live preview).

## Liens
- Outils : [[Manim]], [[WhisperX]], [[FFmpeg]], [[librosa]]
- Principes : [[Easing]], [[Timing et durées]], [[Typographie animée]], [[Rythme et sync audio]]
- Workflows : [[Pipeline - Audio vers vidéo synchronisée]], [[Pipeline - Export final multi-formats avec FFmpeg]], [[Explainer - Du brief au MP4]]

## 💎 À retenir
- Une section par idée, `--save_sections` pour itérer et monter.
- Entrée 0,5–1 s + lecture 1–2 s ; `ease_out_cubic` plutôt que `smooth`.
- Voix : `manim-voiceover` (durée = audio) ou WhisperX + `self.wait(t - self.time)`.
