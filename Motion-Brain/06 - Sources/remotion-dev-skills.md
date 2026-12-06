---
type: source
source: remotion-dev/skills
url: https://github.com/remotion-dev/skills
licence: Remotion License (pas de LICENSE dans le dépôt ; contenu issu du monorepo remotion-dev/remotion)
tags: [source, remotion, agent-skills]
---
# remotion-dev-skills
> Dépôt miroir des **Agent Skills officielles Remotion** (14 skills, v4.0.548), généré automatiquement depuis `packages/skills` du monorepo (`scripts/sync-agent-skills.ts`, `sync-embedded-skills.ts`, `sync-readme.ts`). Dernier commit cloné : 30/11/2026.

## Quand l'utiliser
- Installer les skills dans un agent sans projet Remotion : `npx skills add remotion-dev/skills` ou `gh skill install remotion-dev/skills`.

## Contenu
- `skills/` : `remotion-best-practices` (routeur, avec copies embarquées de toutes les sous-skills en `REFERENCE.md`), `remotion-create`, `remotion-markup` (≈ 30 fichiers : timing, transitions, audio, effets, polices, 3D, Lottie, GIF, matting, color correction…), `remotion-interactivity`, `remotion-captions`, `remotion-render` (dont OpenTimelineIO), `remotion-saas`, `remotion-maps` (Mapbox, MapLibre, MapTiler, Cesium + assets), `remotion-multimedia`, `remotion-elements`, `remotion-studio`, `remotion-docs`, `remotion-license`, `remotion-upgrade`.
- Chaque skill : `SKILL.md` (frontmatter `name`, `description`, `version`), `agents/openai.yaml`, icône.
- Copie brute : non incluse (licence Remotion) — `npx skills add remotion-dev/skills`.

## Qualité : 5/5
- Écrit par l'éditeur, à jour (API 4.0.5xx), très prescriptif (MUST/SHOULD), exemples courts et corrects, pensé « progressive disclosure ».
- Limites : orienté agent (règles d'édition Studio très présentes, peu de conseils de *design* motion : pas de durées types, peu d'easing « esthétiques ») ; quelques petites incohérences (VP9 vs VP8 pour le WebM alpha, `* 30` en dur dans `calculateMetadata`).

## Différences avec le monorepo
- Retard de quelques jours ; manque la section **serveur MCP** de `remotion-license` ; liens textuels au lieu de liens relatifs ; `REFERENCE.md` au lieu de `SKILL.md` pour les copies embarquées. Technique identique. Détail : [[Remotion - Best practices (routeur)]].

## À quoi ça sert pour nous
- Base de toutes les notes `03 - Skills/Remotion/` ; à installer dans Claude Code pour tout projet vidéo React.
- Préférer la version du monorepo comme référence de lecture.

## Liens
[[Remotion]] · [[Remotion - index]] · [[remotion-dev-remotion]]

## 💎 À retenir
- La source la plus fiable pour coder du Remotion moderne avec un agent ; à compléter par nos notes de principes (timing, easing, rythme).
