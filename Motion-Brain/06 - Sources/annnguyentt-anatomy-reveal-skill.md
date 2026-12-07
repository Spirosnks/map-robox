---
type: source
source: annnguyentt/anatomy-reveal-skill
url: https://github.com/annnguyentt/anatomy-reveal-skill
licence: MIT (Ann Nguyen) · `template/kit/` issu d'Anatomy, MIT (Copyright 2026 Ryan)
tags: [source, video, product-reveal, vue-eclatee, isometrique, motion-blur, ffmpeg, skill]
---
# annnguyentt/anatomy-reveal-skill

> **Anatomy Reveal** : skill qui reconstruit n'importe quel objet physique en figure « anatomie » de 100–150 pièces convexes, puis produit une page de dissection interactive et un **film de révélation produit** en MP4 (30 fps, 9:16 / 4:5 / 1:1 / 16:9, 3 à 60 s, flou de mouvement adaptatif, look papier). Commit analysé : `dd01e1c` (15 oct. 2026). Page d'origine de la liste : https://www.typingmind.com/skills/annnguyentt-anatomy-reveal (fiche du répertoire TypingMind : 34 fichiers, licence MIT).

## Quand l'utiliser
Film produit ou teardown animé sans moteur 3D ni rendu photo ; et comme **modèle de pipeline** « page HTML fonction du temps → sous-frames → moyenne → H.264 ».

## Règles clés
**Contenu**
| Partie | Fichiers |
|---|---|
| Skill | `SKILL.md` (9 ko) |
| Références | `inputs.md` (photo ou nom → spec), `objects.md` (tout type d'objet), `object.md` (construction), `shots.md` (le film), `look.md` (papier, matériaux) |
| Gabarit | `template/` : `kit/` (copie modifiée d'Anatomy), `object/` (géométrie, scène, page, contrôles), `motion/` (`timeline.mjs`, `build.mjs`, `render.mjs`, `encode.mjs`, `scan.mjs`, `look.css`), `package.json` |
| Scaffold | `scripts/new-project.mjs` |
| Démo | `demo/espresso-machine.mp4`, deux images |

- Dépendances : Node **20+**, Chrome / Chromium / Edge, **ffmpeg**, **ImageMagick 7**, `puppeteer-core` ^23.
- Valeurs motion : whip **0,24 s** (quintique in-out), tenues **0,6–1 s** en linéaire, éclaté **0,4 s** en cubique out, hero final ≈ 1,1 s ; flou par sous-frames `ceil(vitesse / 4)`, max 40 ; encodage `libx264 -preset slow -crf 15`, `yuv420p`, `+faststart`.
- Exemple fourni : machine à expresso double chaudière avec moulin, **82 pièces**.
- **Aucun script du dépôt n'a été exécuté** pour ce vault ; le MP4 de démo n'a pas été copié.

**Qualité : 4/5**
- ➕ Pipeline complet et court à lire, timeline déclarative très claire, vrai motion blur adaptatif, retiming intelligent (les whips ne s'étirent pas), contrôles automatiques d'interpénétration, règles nettes sur les droits (pas d'image incrustée, marquages neutres).
- ➖ S'appuie sur le mode 3D **bêta** d'Anatomy ; rendu lent (≈ 2 min par seconde de film) ; film muet ; un seul exemple ; objet à modéliser à la main en pièces convexes (2–4 h annoncées).

## Patterns / Code
Notes tirées de ce dépôt (dossier `03 - Skills/Anatomy Reveal/`) :
[[Anatomy Reveal - Index]] · [[Anatomy Reveal - Pipeline du film de révélation produit]] · [[Anatomy Reveal - Construire l'objet (pièces, éclaté, look)]]
Copie brute : `90 - Raw/annnguyentt-anatomy-reveal-skill/` (`SKILL.md`, `README.md`, `references/*.md`, `THIRD_PARTY_NOTICES.md`, `LICENSE`).

## Pièges à éviter
- L'auteure demande un **crédit** en cas d'usage, de remix ou de fork (mention ou lien vers Ann Nguyen) : à respecter en plus de la licence MIT.
- Le kit embarqué diffère de l'amont (matériaux ajoutés, deux crochets de debug dans `turn.mjs`).
- `new-project.mjs` exécute `npm install` : réseau npm requis.

## Liens
[[wheresryan22-anatomy]] (kit d'origine) · [[FFmpeg-FFmpeg]] · [[FFmpeg]] · [[Liens web à compléter]]

## 💎 À retenir
**À quoi ça sert pour nous** : une **grammaire de film produit de 10 s** (tumble, whips vers des macros, fonction, éclaté, hero) avec ses durées exactes, et une recette de motion blur par moyenne de sous-frames réutilisable avec n'importe quel moteur de rendu HTML. Note 4/5.
