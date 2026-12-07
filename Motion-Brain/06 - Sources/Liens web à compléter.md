---
type: source
tags: [todo, liens]
---
# Liens web à compléter

> Ces quatre pages faisaient partie de la liste d'origine mais n'étaient pas joignables lors de la première construction du vault. **Toutes ont été récupérées et traitées le 7 déc. 2026** : il ne reste aucun lien en attente.

| Lien | Sujet | Statut | Notes |
|---|---|---|---|
| https://hairline.lucasmarkes.com/skills | Hairline (Lucas Marques) : 33 figures isométriques au trait + skills `hairline-create` et `hairline-adopt` | ✅ récupéré (page, `llms.txt`, dépôt GitHub) | [[Hairline - Index]] · source [[lucasmarkes-hairline]] |
| https://skills.wheresryan.sh/anatomy | Anatomy : figures SVG isométriques explicatives, kit, audits | ✅ récupéré (page, archive de la skill, dépôt GitHub) | [[Anatomy - Index]] · source [[wheresryan22-anatomy]] |
| https://www.typingmind.com/skills/annnguyentt-anatomy-reveal | Anatomy Reveal : objet en pièces + film de révélation produit | ✅ récupéré (fiche TypingMind, dépôt GitHub) | [[Anatomy Reveal - Index]] · source [[annnguyentt-anatomy-reveal-skill]] |
| https://api.openverse.org/v1/ | API Openverse (images et sons libres) | ✅ vérifié sur l'API réelle (recherches, limites, schéma) | [[Openverse API]] · source [[Openverse]] |

## Corrections par rapport aux suppositions initiales
- « Hairline » n'est pas un catalogue de skills généraliste : c'est **un** package de figures et deux skills qui en fabriquent.
- « Anatomy » ne décrit pas « l'anatomie d'une animation » : c'est de l'**illustration technique isométrique** (un objet réel qui explique un concept).
- Openverse : la note précédente, écrite de mémoire, contenait deux erreurs utiles à connaître : `category=sound_effect` ne renvoie **aucun** bruitage Freesound, et il n'y a pas de filtre de durée exacte.

## Reste à faire (optionnel)
- Valider de bout en bout le téléchargement d'un MP3 Freesound avec `openverse_sfx.py` depuis un réseau qui autorise `cdn.freesound.org`.
- Tester le chemin authentifié d'Openverse (création d'une application, jeton Bearer) et noter les limites réelles d'un compte vérifié.

Liens : [[Accueil]]
