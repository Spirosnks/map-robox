# skills-library — toutes les skills téléchargées

Copie **complète** (SKILL.md, références, scripts, kits, sons, templates) de chaque dépôt de skills de la liste. 224 skills au total : voir [`CATALOGUE.md`](CATALOGUE.md).

Seuls sont retirés : `.git`, `node_modules`, les médias de démo de plus de 1 Mo (GIF/MP4/PDF de vitrine) et le site marketing de Hallmark.

| Dossier | Dépôt d'origine | Skills | Licence |
|---|---|---|---|
| `LottieFiles-motion-design-skill` | LottieFiles/motion-design-skill | 1 | MIT |
| `motiondivision-ai-kit` | motiondivision/ai-kit | 8 | MIT |
| `greensock-gsap-skills` | greensock/gsap-skills | 8 | MIT |
| `emilkowalski-skills` | emilkowalski/skills | 21 | MIT |
| `benjitaylor-skills-stageshow` | benjitaylor/skills | 1 (+ kit React, 71 exemples) | MIT |
| `Nutlope-hallmark` | Nutlope/hallmark | 1 (50 thèmes, 21 structures) | MIT |
| `Barty-Bart-motion-graphics` | Barty-Bart/motion-graphics | 6 (+ 109 sons CC0) | MIT |
| `whaleyxbt-claude-motion` | whaleyxbt/claude-motion | 4 | MIT |
| `CloudAI-X-threejs-skills` | CloudAI-X/threejs-skills | 13 | MIT |
| `gamedev-skills` | gamedev-skills/awesome-gamedev-agent-skills | 80 | Apache-2.0 |
| `iart-ai/` | iart-ai/motion-skills + 18 dépôts | 55 | MIT |
| `lucasmarkes-hairline` | lucasmarkes/hairline | 2 (+ 33 figures) | MIT |
| `wheresryan22-anatomy` | wheresryan22/anatomy | 1 (+ kit iso, exemples) | MIT |
| `annnguyentt-anatomy-reveal` | annnguyentt/anatomy-reveal-skill | 1 | MIT |
| `scenario-labs-blender-plugin` | scenario-labs/blender-plugin | 5 (+ add-on Blender) | GPL |
| `amirmushichge-pixel-plays` | amirmushichge/pixel-plays | 0 (jeux pixel art) | MIT (musiques Suno non réutilisables) |
| `scrolltide-ai-studio-skill` | scrolltide/ai-studio-skill | 1 | MIT (sauf `library/`) |
| `aceternity-ui` | ui.aceternity.com (registre shadcn) | catalogue + config ; code dans `_private/` | usage libre, non redistribuable |
| `_packages/bodymovin.zxp` | airbnb/lottie-web | extension After Effects pour exporter en Lottie | MIT |

## Non versionné (`_private/`, ignoré par git)
Téléchargé pour usage personnel, mais **non redistribuable** dans un dépôt public :
- `mattypark-Motion-graphics-skill` (« All rights reserved »)
- `remotion-dev-skills` (licence Remotion)
- `scrolltide-library` (builds © Scrolltide)
- `aceternity-ui` (120 composants gratuits Aceternity UI : usage libre, redistribution interdite)
- `iart-generative-illustration-skills` (aucune licence dans le dépôt)

Pour les récupérer ailleurs : `bash skills-library/fetch-private.sh`.

## Activer une skill pour Claude Code
```bash
bash skills-library/activate.sh <dossier-contenant-SKILL.md>
```
Copie la skill dans `.claude/skills/`. Déjà actives : `motion-brain`, `stageshow`, `anatomy`, `anatomy-reveal`, `hairline-create`, `hairline-adopt`.

## Bibliothèques (non copiées : s'installent en une commande)
```bash
bash skills-library/install-packages.sh
```
Remotion, GSAP, Motion, Three.js, React Three Fiber, Rapier, Postprocessing, three.quarks, lottie-web (npm) ; Manim, librosa, WhisperX (pip) ; FFmpeg (système).
