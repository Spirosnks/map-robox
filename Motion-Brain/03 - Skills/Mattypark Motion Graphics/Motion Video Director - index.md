---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved, auteur Miftahul Islam Efaz)
tags: [motion-graphics, video, production, elevenlabs, ffmpeg, index]
---
# Motion Video Director — index

> Playbook qui transforme un agent de code en équipe de production : réalisateur, motion designer, monteur, sound designer. Vidéos 9:16 / 16:9 / 1:1 dessinées en code (Canvas, SVG, [[Three.js]], [[GSAP]], p5.brush) rendues en headless Chrome + [[FFmpeg]], sans [[After Effects]].

## Quand l'utiliser
- Reel de lancement, explainer SaaS, montage de talking-head (cuts, punch zooms, sous-titres, B-roll, texte derrière le sujet).
- Quand il faut une **voix off** réelle et un timing calé mot par mot.
- Quand l'utilisateur veut valider à chaque étape (script, plan, preview).

## Règles clés — les 10 règles d'or
1. Lancer le **preflight** à chaque chargement (Node ≥ 18, ffmpeg, Playwright, faster-whisper, Demucs, MCP).
2. Planifier avant de construire.
3. **Approbation explicite** avant tout rendu.
4. Tout journaliser dans le dossier projet (`LOG.md`, `manifest.json`).
5. Tenir `PROGRESS.md` à jour et le lire en premier à la reprise.
6. Vérifier chaque changement avec la **boucle de preview rapide** (planche contact) avant tout rendu complet.
7. Aller chercher soi-même les assets manquants (Playwright MCP) plutôt que demander.
8. Premier contact : envoyer le **message de kickoff** (process + quoi connecter).
9. **Ne rien construire avant d'avoir le MP3 final de la voix off** (sauf piste guide explicitement demandée, marquée `TEMP`).
10. Ne jamais afficher, journaliser ou committer une clé API.

## Sous-notes
| Note | Contenu |
|---|---|
| [[Motion Video Director - Pipeline de production]] | workflow à portes, structure projet, contrat de rendu, preview loop, preflight, clés API |
| [[Motion Video Director - Direction, montage et intensité]] | structure hook→CTA, rythme, vocabulaire de plans, 5 niveaux d'intensité, effets footage |
| [[Motion Video Director - Voix off ElevenLabs]] | budget de mots, règles d'écriture, tags, format de livraison |
| [[Motion Video Director - Typo, 3D et catalogue d'effets]] | kinetic type, 2D↔3D, caméra 3D, catalogue motion |
| [[Motion Video Director - Recettes de références]] | 4 vidéos rétro-ingéniérées (A-D) + goût commun + protocole d'analyse |
| [[Motion Video Director - Son, couleur et QA]] | sound design, mix, −14 LUFS, 60-30-10, safe zones, checklist QA, licences |

## Pièges à éviter
- Construire des scènes avec un timing estimé puis découvrir la vraie VO : tout re-timer.
- Recadrer un 16:9 en 9:16 : il faut **re-composer** chaque scène nativement.
- Utiliser une image Pinterest/Behance sans licence claire dans le rendu final (`reference-only`).

## Liens
[[Général - Brief à rendu motion design]] · [[Général - Boucle de revue par planches contact]] · [[Rythme et sync audio]] · [[mattypark-Motion-graphics-skill]]

## 💎 À retenir
La voix off est la colonne vertébrale : on écrit le script, l'utilisateur génère le MP3, on transcrit au mot près, et TOUT le timing en découle (un seul fichier `beats.json`).
