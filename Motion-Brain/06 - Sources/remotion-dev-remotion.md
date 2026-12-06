---
type: source
source: remotion-dev/remotion
url: https://github.com/remotion-dev/remotion
licence: Remotion License (source-available ; Free License ≤ 3 personnes / Company License au-delà)
tags: [source, remotion, monorepo, docs]
---
# remotion-dev-remotion
> Le monorepo officiel de Remotion (cœur `remotion`, ~100 paquets `@remotion/*`, docs, templates, skills). Dernier commit cloné : 05/12/2026, version 4.0.548/549.

## Quand l'utiliser
- Lire la doc exacte d'une API (`packages/docs/docs/*.mdx`, aussi en ligne avec suffixe `.md`), vérifier un défaut, une version d'apparition (`<AvailableFrom v=…>`), un changement Remotion 5.

## Contenu exploité
- `packages/skills/skills/` : version de référence des Agent Skills (plus récente que le miroir [[remotion-dev-skills]]).
- `packages/docs/docs/` lus : `interpolate`, `spring`, `easing`, `measure-spring`, `sequence`, `series`, `track`, `transitions/*` (présentations, timings, règles, audio), `captions/*` (`displaying`, `create-tiktok-style-captions`), `encoding` (table CRF), `cli/render`, `options/*`, `render-as-gif`, `lambda`, `lambda/limits`, `lambda/setup`, `lambda/rendermediaonlambda`, `three`, `lottie/*`, `license/faq`, `5-0-migration`.
- `LICENSE.md` : texte de la licence (lien vers les changements v5, PR #3750).
- Copie brute : non incluse (licence Remotion) — voir `90 - Raw/_Exclus (licence).md`.

## Qualité : 5/5
- Docs exhaustives, versionnées, exemples twoslash typés. Énorme (cibler les fichiers). Composants MDX (`<Pricing>`, `<Demo>`) non lisibles en texte brut : les prix sont dans `license/faq.mdx`.

## Points notables relevés
- API récentes : timing props sur tous les composants (4.0.48x–53x), `<Track>` (4.0.534), `output: 'perceptual-scale'` (4.0.490), `Easing.spring` (4.0.476), `@remotion/effects`, `Interactive.*`, `@remotion/whisper-webgpu`, `@remotion/video-matting`, Elements.
- Remotion 5 (à venir) : flags inconnus = erreur, props invalides = échec, télémétrie obligatoire pour Company License, WebGL/WebGPU activés par défaut, disque Lambda 10 Go, premount 2 s, `@remotion/google-fonts` exige weights/subsets, contractuels comptés dans l'effectif.

## À quoi ça sert pour nous
- Vérité terrain pour les valeurs (défauts de `spring`, CRF, limites Lambda, prix licence).
- Repérer les changements cassants avant de figer un template maison.

## Liens
[[Remotion]] · [[Remotion - index]] · [[Remotion - Licence]] · [[remotion-dev-skills]]

## 💎 À retenir
- Doc en ligne lisible par agent : `https://www.remotion.dev/docs/<page>.md`.
- Toujours vérifier `<AvailableFrom>` : beaucoup d'API des skills exigent Remotion ≥ 4.0.5xx.
