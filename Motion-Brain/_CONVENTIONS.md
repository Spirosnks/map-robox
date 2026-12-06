---
type: meta
---
# Conventions du vault Motion-Brain

Langue : **français** (termes techniques et code en anglais).

## Dossiers
- `00 - Accueil/` : MOC (Maps of Content), point d'entrée `Accueil.md`
- `01 - Principes/` : théorie du motion design (timing, easing, 12 principes, rythme, typo animée, couleur…)
- `02 - Outils/` : une note par outil/package (Remotion, GSAP, Motion, Lottie, Three.js, R3F, Manim, Blender, FFmpeg, After Effects…)
- `03 - Skills/<Source>/` : une note par skill, **réécrite et peaufinée** (pas un copier-coller)
- `04 - Workflows/` : recettes pas-à-pas (ex. « Explainer 30 s avec Remotion »)
- `05 - Audio & Assets/` : son, musique, sync audio, banques d'assets
- `06 - Sources/` : une note par dépôt/lien d'origine
- `90 - Raw/` : copies brutes des skills d'origine (référence, ne pas éditer)

## Format d'une note
```
---
type: skill | outil | principe | workflow | source
source: <owner/repo>
url: <lien>
licence: <MIT…>
tags: [motion, remotion, ...]
---
# Titre
> Résumé en 1-2 phrases : à quoi ça sert, quand l'utiliser.

## Quand l'utiliser
## Règles clés  (valeurs concrètes : durées en ms/frames, courbes d'easing, ratios)
## Patterns / Code  (extraits courts et corrects)
## Pièges à éviter
## Liens   ([[wikilinks]] vers outils, principes, autres skills)
```
- Noms de fichiers : lisibles, sans caractères interdits (`/ \ : * ? " < > |`).
- Wikilinks : `[[Nom de note]]` (sans chemin, sans .md). Lier généreusement : outils (`[[Remotion]]`, `[[GSAP]]`, `[[Motion (Framer Motion)]]`, `[[Lottie]]`, `[[Three.js]]`, `[[React Three Fiber]]`, `[[Manim]]`, `[[Blender]]`, `[[FFmpeg]]`, `[[After Effects]]`), principes (`[[Easing]]`, `[[Timing et durées]]`, `[[12 principes de l'animation]]`, `[[Rythme et sync audio]]`, `[[Typographie animée]]`).
- « Peaufiner » = dédupliquer, corriger, compléter les manques, signaler les contradictions entre sources, ajouter un verdict « 💎 À retenir » en fin de note.
