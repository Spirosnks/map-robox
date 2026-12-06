---
type: skill
source: motiondivision/ai-kit
url: https://github.com/motiondivision/ai-kit/tree/main/plugins/motion
licence: MIT
tags: [motion, mcp, routeur, cursor, claude-code]
---
# Motion — `motion` (point d'entrée `/motion`)
> Skill-routeur : quand on invoque `/motion` ou qu'on mentionne Motion / framer-motion, elle choisit la bonne skill servie par le serveur MCP de Motion. Accompagnée d'une règle Cursor qui impose la skill pour toute animation.

## Quand l'utiliser
- `/motion <demande>` (ex. « build a modal », « performance audit src/Modal.tsx », « spring bounce 0.3 », « upgrade »).

## Règles clés
1. Si une skill MCP `motion:<nom>` correspond → la charger et la suivre.
2. Sinon lire la ressource `motion://skills` (catalogue avec URIs `skill://…`), choisir, lire son `SKILL.md` et les fichiers qu'il cite.
3. Rien ne correspond → `skill://motion/animate/SKILL.md`.
- « Ne pas travailler de mémoire quand une skill couvre la demande. »
- Serveur absent → le dire, renvoyer à `motion.dev/docs/ai-kit`, `npx motion-ai` pour réinstaller, puis aider quand même.
- Règle Cursor `motion.mdc` (globs `ts,tsx,js,jsx,vue,svelte,astro,css,scss,sass`) : toute modif qui anime quoi que ce soit (CSS transition/keyframes, Motion, gestes, drag, scroll, reveal, page transition) → skill `motion` d'abord ; signaler tout import `framer-motion` et proposer la migration.

## Patterns / Code
```bash
npx motion-ai          # installe /motion + MCP gratuit (Claude Code, Codex, Amp, OpenCode, Gemini CLI, Copilot…)
npx motion-ai --plus   # remplace par le serveur Motion+ (même nom "motion")
```
Serveurs : `https://mcp.motion.dev` (gratuit), `https://mcp.motion.dev/plus`.

## Pièges à éviter
- Depuis la v8.0.0 (2026-11-28) les skills sont servies par le MCP : les copies locales ne sont que des stubs/sources de référence ; l'agent doit lire la version servie.

## Liens
[[Motion AI Kit - Index]] · [[Motion - animate (règles universelles)]] · [[Motion (Framer Motion)]]

## 💎 À retenir
Un aiguilleur, pas un contenu. Son apport réel : la règle « toute animation passe par la skill » et « jamais `framer-motion` ».
