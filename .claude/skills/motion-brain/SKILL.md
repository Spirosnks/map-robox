---
name: motion-brain
description: Motion design expert knowledge base (Obsidian vault). Use for ANY motion design / animation / video task — Remotion videos, explainers, kinetic typography, GSAP or Motion (Framer Motion) web animation, Lottie, After Effects, Three.js/R3F 3D, Blender, Manim, audio sync (librosa), word-level captions (WhisperX), FFmpeg export, SFX.
---

# Motion-Brain

Knowledge lives in `Motion-Brain/` at the repo root (French notes, code in English).

1. Read `Motion-Brain/00 - Accueil/Accueil.md` — the map + "which tool for which project" table.
2. Open the relevant notes:
   - Principles (timing tables, easing curves, typography, transitions): `01 - Principes/`
   - Tool reference with code: `02 - Outils/<Tool>.md`
   - Refined skills by source: `03 - Skills/<Source>/` (start at each folder's index note)
   - Step-by-step recipes: `04 - Workflows/`
   - Audio, SFX, captions, asset libraries: `05 - Audio & Assets/`
3. For exact original wording, check `90 - Raw/<source>/`.
4. Apply the "💎 À retenir" blocks as hard rules unless the user asks otherwise.

## Installed design/3D skills (real, runnable — in `.claude/skills/`)
- `stageshow` — faux product UI kit (React): windows, phones, iOS, messages, charts, code, keys, controls (Button, Field, Tabs, Toggle, Badge…), motion pieces (Camera, Fly, Count, Swap, Stream…), cursor walkthroughs. 71 examples.
- `anatomy` — detailed interactive isometric 3D-looking figures built from many solid parts (iso kit, lathe, tubes, WebGL layers).
- `anatomy-reveal` — isometric product figure + product-reveal film (MP4, exploded view, macro shots).
- `hairline-create` / `hairline-adopt` — isometric line figures that react to the pointer, from an idea or from an SVG.

## UI component sources
- Aceternity UI (120 free animated React components): `npx shadcn@latest add @aceternity/<name>`; catalogue in `skills-library/aceternity-ui/CATALOGUE.md`, source in `skills-library/_private/aceternity-ui/src/` when present. See `Motion-Brain/02 - Outils/Aceternity UI.md`.
- MCP servers declared in `.mcp.json`: `shadcn` (registry search/install) and `21st` (21st.dev components).
- 21st.dev: 9 skills installed (`21st-registry`, `21st-ui-explore`, `21st-ui-build`, `21st-ui-review`, `21st-video`, ...). CLI: `NODE_USE_ENV_PROXY=1 npx @21st-dev/cli search "..."`. Needs a signed-in account (API key as environment secret for host `21st.dev`); without it search returns "Not signed in". See `Motion-Brain/02 - Outils/21st.dev.md`.

## User's reference style
Before scripting or animating any Builblox video, read `Motion-Brain/07 - Références/Synthèse des références.md` (the user's 9 reference videos, measured shot by shot) and the detailed `Référence - *.md` notes. Builblox captures and UI must use the light theme.
