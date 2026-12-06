---
type: source
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune licence libre (« © 2026 Miftahul Islam Efaz. All rights reserved. »)
tags: [source, motion-graphics, video-editing, elevenlabs, ffmpeg, playwright]
---
# mattypark / Motion-graphics-skill (« Motion Video Director »)

> Playbook de production vidéo complet pour agent de code : brief → script voix off ElevenLabs → storyboard calé sur les mots → animation en code (Canvas/SVG/Three.js/GSAP) rendue en headless Chrome → mix son à −14 LUFS. Avec portes d'approbation utilisateur.

## Fiche
- **URL** : https://github.com/mattypark/Motion-graphics-skill (commit vu : 2026-10-08). Le README et `plugin.json` pointent vers l'auteur original **Miftahul Islam Efaz** (`Miftahul-Islam-Efaz/Motion-graphics-skill`) : ce dépôt est un miroir/fork.
- **Licence** : ⚠️ **aucun fichier LICENSE**, mention « All rights reserved ». → On peut s'inspirer des idées, **pas copier les scripts** dans un projet publié.
- **Version** : plugin `motion-video-director` 3.0.0.
- **Contenu** :
  - `skills/motion-video-director/SKILL.md` (≈ 54 Ko) : 16 sections (preflight, MCP, clés API, Demucs, structure projet, workflow à portes, boucle de preview, direction, intensité, catalogue motion, effets footage, principes, couleur/composition, son, ElevenLabs, 3D, typo, analyse de références, 4 recettes rétro-ingéniérées, QA, chasse d'assets via Playwright).
  - `scripts/` : `preflight.sh`, `preview.mjs` (planche contact d'une plage de temps), `analyze_ref.sh` (découpe une vidéo de référence : frames, cuts, spectrogramme), `create_env.sh`, `normalize_env.py`.
  - `assets/` : GIF et vignettes de démo.

## Qualité : 4/5
- ✅ Le plus complet du périmètre sur la **chaîne de production réelle** (voix off, word timestamps, loudness, QA, licences d'assets).
- ✅ Recettes A-D très concrètes (hex, tailles, timings, SFX) ; budget de mots voix off par durée.
- ✅ Bonne hygiène : clés API dans `.env`, jamais dans le chat ; manifest de licences ; versionnage des rendus.
- ⚠️ Très long, verbeux, dépend de nombreux services (ElevenLabs, Firecrawl, Freesound, Pexels…).
- ⚠️ Licence fermée.
- ⚠️ Section « chasse d'assets » sur Pinterest : le texte rappelle bien la règle `reference-only`, à respecter strictement.

## À quoi ça sert pour nous
- Squelette du workflow [[Général - Brief à rendu motion design]].
- Tables : niveaux d'intensité par type de vidéo, budget de mots VO, safe zones 9:16, mix audio.
- Méthode d'**analyse de vidéo de référence** (ffmpeg scene detect + spectrogramme + transcription).

## Notes dérivées
- [[Motion Video Director - index]] et sous-notes du dossier `03 - Skills/Mattypark Motion Graphics/`.

## 💎 À retenir
Le meilleur « manuel de producteur » du lot : portes d'approbation, `PROGRESS.md`, rendu déterministe `drawFrame(t)`, boucle de planches contact. Licence fermée : on réutilise la méthode, pas le code.
