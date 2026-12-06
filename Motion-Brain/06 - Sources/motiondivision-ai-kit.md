---
type: source
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit
licence: MIT (paquet `motion-ai` v14.5.0) ; pas de fichier LICENSE à la racine ; contenu Motion+ servi par MCP = payant
tags: [source, motion, framer-motion, skills, mcp]
---
# motiondivision/ai-kit
> Motion AI Kit : skills + serveur MCP + installeur (`npx motion-ai`) pour rendre les agents compétents en animation Motion et CSS. Changelog : v8.0.0 du 2026-11-28 (skills désormais servies par le MCP).

## Contenu
- `skills/` : `animate` (SKILL + `css-or-motion.md`, `react.md`, `vue.md`, `motion.md`, `base-ui.md`), `css-spring`, `transition-preview`, `performance-audit`, `add-component`, `docs`, `upgrade`.
- `plugins/motion/` : skill-routeur `motion`, agent `motion-reviewer`, règle Cursor `motion.mdc`, `mcp.json` (`https://mcp.motion.dev`, `/plus`), `server-skills.json` (skill `modal`, Motion+ uniquement).
- `packages/motion-ai/` : CLI d'installation (Claude Code, Codex, Amp, OpenCode, Gemini CLI, Copilot), README Performance Doctor / Performance Guard (GitHub Action `motionscore-guard`).
- Soit **9 skills** : motion, animate, css-spring, transition-preview, performance-audit, add-component, docs, upgrade, modal.

## Qualité : 4/5
- ✅ Écrit par l'auteur de Motion, règles courtes, opinionnées et justes (durées 150–300/500 ms, springs `bounce 0.2 / visualDuration 0.4`, « pas d'animation décorative », reduced motion, pièges `AnimatePresence`/`layoutId`). Le tableau CSS-ou-Motion est excellent.
- ⚠️ Beaucoup de skills ne sont que des routeurs vers des outils MCP, dont une partie **Motion+** (audits, sources, éditeur, modal).
- ⚠️ Petite incohérence sur la gratuité de `generate-css-easing` ; un extrait `hover()` sans élément.

## À quoi ça sert pour nous
La meilleure **check-list de goût et de technique pour l'UI animée** du vault, et le vocabulaire MotionScore (S→F) pour auditer n'importe quelle anim web. Notes : [[Motion AI Kit - Index]].

## Liens
[[Motion (Framer Motion)]] · [[Motion AI Kit - Index]] · [[GSAP vs Motion vs CSS]]

## 💎 À retenir
Lire `animate` + `css-or-motion` en priorité ; le reste vaut surtout si le MCP Motion (et Motion+) est branché.
