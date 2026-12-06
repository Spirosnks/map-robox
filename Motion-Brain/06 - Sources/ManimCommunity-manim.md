---
type: source
source: ManimCommunity/manim
url: https://github.com/ManimCommunity/manim
licence: MIT (double copyright 3Blue1Brown LLC + Manim Community Developers)
tags: [source, manim, python, explainer, math]
---
# ManimCommunity/manim

> Dépôt de **Manim Community Edition** (v0.22.1 lue), moteur d'animation Python pour vidéos explicatives, fork communautaire de `3b1b/manim`.

## Contenu
- `manim/` : code (animations, mobjects, scènes, rate functions, renderers Cairo/OpenGL, CLI).
- `docs/source/` : tutoriels (`quickstart`, `building_blocks`, `output_and_config`), guides (`configuration`, `using_text`, `timeline`, `add_voiceovers`, `cameras`, `deep_dive`), référence, changelogs jusqu'à 0.22.1.
- `example_scenes/`, `docker/`, `tests/`.

## Qualité : 4,5/5
Documentation riche, exemples exécutables, code typé. Moins bien : la doc évolue vite (CLI changée : `-l` = live preview, `--format=…`, timeline expérimentale) → les tutos tiers sont souvent périmés ; refactor majeur en cours (contributions de features gelées).

## À quoi ça sert pour nous
- Explainers maths/data précis, overlays alpha, génération de vidéos paramétrées.
- Valeurs et API vérifiées dans le code : qualités `-ql…-qk`, défauts `run_time=1`, `rate_func=smooth`, `LaggedStart lag_ratio=0.05`, `add_sound(gain, gain_to_background)`, formats de sortie.

## Notes dérivées
[[Manim]], [[Pipeline - Explainer mathématique avec Manim]], [[Rythme et sync audio]]

## 💎 À retenir
Source primaire fiable et à jour pour ManimCE ; toujours vérifier la version (0.22 a changé la CLI).
