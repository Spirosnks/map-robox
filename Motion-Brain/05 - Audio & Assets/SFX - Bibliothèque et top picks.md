---
type: outil
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/sound-effects/sfx
licence: CC0 1.0 (fichiers fournis) · Mixkit SFX Free License (runtime)
tags: [audio, sfx, banque-de-sons, cc0, kenney, freesound, mixkit]
---
# SFX - Bibliothèque et top picks

> La banque de bruitages fournie avec la skill [[Sound effects (passe son mesurée)]] : un **kit par défaut de 7 sons** choisis à l'oreille + **103 alternatives CC0** (Kenney, Freesound) en OGG légers (~2.7 Mo au total) + **40 liens Mixkit** téléchargés à l'exécution. Tout est décrit dans `sfx/manifest.json`.

## Quand l'utiliser
Banque de départ pour sonoriser une anim UI / motion (pops, clics, whooshes, risers, impacts) sans se poser de question de licence ; à compléter par des originaux haute qualité pour un son « héros ».

## Règles clés
**Kit par défaut (★, choisi le 12 oct. 2026)**
| Catégorie | Son | Créateur | Fichier | Source |
|---|---|---|---|---|
| whoosh | Whoosh | qubodup | `kit/whoosh.ogg` | freesound.org/people/qubodup/sounds/60013 |
| click | Classic Click | adh.dreaming | `kit/click.ogg` | freesound.org/people/adh.dreaming/sounds/671105 |
| pop | POP SFX Neutral | ethernel0 | `kit/pop.ogg` | freesound.org/people/ethernel0/sounds/776016 |
| riser | Cinematic Riser #3 subtle | BeaconStudio | `kit/riser.ogg` | freesound.org/people/BeaconStudio/sounds/859482 |
| impact | soft_impact3 | peoplearehappy | `kit/impact.ogg` | freesound.org/people/peoplearehappy/sounds/841274 |
| tick | Click / Tick | Squirrel_404 | `kit/tick.ogg` | freesound.org/people/Squirrel_404/sounds/683048 |
| typing | Fast laptop keyboard typing | Mixkit (#1392) | **téléchargé à l'exécution** dans `<out>/sound-effects-cache/` | mixkit.co/free-sound-effects/typing |

**Répartition des 103 fichiers fournis (CC0)** : pop 15 · riser 12 · transition 12 · impact 11 · ui-blip 11 · ding 9 · click 8 · whoosh 7 · glitch 7 · typing 5 · ambience 3 · tick 3.
**40 entrées runtime Mixkit** : typing 7 · click 6 · pop 5 · impact 5 · riser 5 · whoosh 4 · glitch 4 · transition 2 · ding 2.

**Catégories substituables** (`alt_categories`) : tick ↔ ui-blip, click ; click ↔ tick ; pop ↔ ding ; whoosh ↔ transition. riser, impact, typing : pas de substitut.

**Top picks alternatifs** (TOP-PICKS.md)
| Catégorie | Alternatives |
|---|---|
| whoosh | Mixkit « Fast whoosh transition » #1490, « Arrow whoosh » #1491 |
| click | Kenney interface click-001, select-001 |
| typing | Mixkit « Keyboard typing » #1386, « Slow typing » #2532 |
| pop | « ppop.wav » Narjara (Freesound 527522, CC0), Mixkit « Message pop alert » #2354 |
| riser | « Riser sound effect short » syntheffects (Freesound 685256, CC0), Mixkit « Cinematic trailer riser » #790 |
| impact | Mixkit « Cinematic whoosh deep impact » #1143, « Oil Drum Soft Impact » DeVern (Freesound 524817, CC0) |
| tick | « Soft UI Button Click » Jummit (528561), « Click Tick » malle99 (384187), CC0 |

**Traitement appliqué aux fichiers** : silence de tête coupé ; longueur max **4 s** (risers 6 s, ambiances 20 s avec fondus 1 s) ; one-shots normalisés en **crête à −3 dBFS** ; ambiances à **−35 LUFS** ; 48 kHz ; silence de queue < −60 dB coupé ; OGG Vorbis q4 (ambiances q3), mono quand les canaux étaient identiques.

## Patterns / Code
Entrée type du manifest :
```json
{"file": "whoosh/fs-264777-swoosh.ogg", "category": "whoosh", "duration_s": 4.0, "length": "long",
 "source_url": "https://freesound.org/people/Shinplaster/sounds/264777/",
 "license": "CC0 1.0", "attribution": "Shinplaster via Freesound (CC0; credit optional)", "bundled": true}
```
Retrouver l'original Kenney : enlever le préfixe (`kenney-interface-` → pack interface-sounds, `kenney-ui-` → ui-audio, `kenney-digital-` → digital-audio, `kenney-impact-` → impact-sounds, `kenney-sci-` → sci-fi-sounds), puis chercher dans `Audio/` sans casse avec `-` lu `_` : `kenney-digital-phaserup1` → `Audio/phaserUp1.ogg`.

**Où chercher plus** : Freesound filtré CC0 (`freesound.org/search/?q=<mots>&f=license:"Creative Commons 0"`), Kenney (`kenney.nl/assets/category:Audio`, tout CC0), Mixkit (`mixkit.co/free-sound-effects/<catégorie>/`), Pixabay, Sonniss GDC, YouTube Audio Library — limites dans [[SFX - Licences]]. Proposer 3–5 candidats avec lien, créateur, licence.

## Pièges à éviter
- Les fichiers sont des **previews compressés** : artefacts possibles sur un son en gros plan → original.
- Le kit utilise Mixkit pour le typing alors que 5 typings CC0 sont fournis : pour un projet 100 % hors-ligne/redistribuable, swapper vers un typing CC0.
- Seuls des fichiers **CC0** peuvent être ajoutés au dossier `sfx/` du dépôt (avec entrée manifest + ligne LICENSES.md).
- Ne jamais stocker de Mixkit/Pixabay dans un repo ou un template.

## Liens
[[SFX - Placement des bruitages sur une animation]] · [[SFX - Licences]] · [[SFX - Musiques libres suggérées]] · [[Sound effects (passe son mesurée)]] · [[Rythme et sync audio]]

## 💎 À retenir
Un kit de 7 sons (whoosh qubodup, click adh.dreaming, pop ethernel0, riser BeaconStudio, impact peoplearehappy, tick Squirrel_404, typing Mixkit #1392) couvre 90 % des anims UI ; 103 alternatives CC0 pour varier les prises. Normalisation à −3 dBFS crête : les gains relatifs du mix font le reste.
