---
type: workflow
source: multi (mattypark/Motion-graphics-skill, whaleyxbt/claude-motion, LottieFiles/motion-design-skill, iart-ai/motion-skills)
url: https://github.com/mattypark/Motion-graphics-skill
licence: notes originales
tags: [workflow, production, brief, storyboard, voiceover, render, qa]
---
# Général — Brief à rendu motion design

> Recette pas-à-pas, indépendante de l'outil, pour produire une vidéo motion design de 15 à 90 s : du brief au MP4 livré. Fusion du pipeline à portes de Motion Video Director, de la timeline unique de claude-motion et du cadre de décision LottieFiles.

## Quand l'utiliser
Tout projet vidéo (explainer, pub, reel, lancement produit), que le rendu se fasse en [[Remotion]], [[GSAP]] + capture, [[After Effects]] ou [[Manim]].

## Règles clés — les étapes
**0. Kickoff** — expliquer le process et ce qu'il faut fournir. Créer le dossier projet + `PROGRESS.md` (phase, fait, en cours, **prochaine étape**, décisions).

**1. Brief** (ne pas avancer sans histoire + durée)
- Message clé (une phrase), audience, plateforme et format (9:16 1080×1920 / 16:9 1920×1080 / 1:1 / 4:5 1080×1350), durée, ton, CTA, assets de marque, must-have/must-avoid, références.
- Choisir : **niveau d'intensité** 1-5 ([[Motion Video Director - Direction, montage et intensité]]) et **personnalité** Playful/Premium/Corporate/Energetic ([[LottieFiles - Personnalités et cadre de décision]]).
- Références fournies → les analyser (planches 4 fps, cuts, spectrogramme) et en tirer une recette.

**2. Script** — Hook ≤ 3 s → Problème → Solution → Preuve → CTA. VO : durée × ~2,4 mots/s. ⛔ **Porte 1 : script approuvé.** Récupérer le MP3 final de la VO ([[Motion Video Director - Voix off ElevenLabs]]).

**3. Timing réel** — transcription mot à mot (faster-whisper / [[WhisperX]]), diff avec le script, et **tous les beats dans un `timeline.json`** (scènes, mots-clés, hits, moment héros). Musique : tempo/temps forts ([[librosa]], [[Rythme et sync audio]]).

**4. Storyboard + style board** — par plan : temps, ligne VO, visuel, mouvement, transition, SFX, texte. Palette (hex + rôles, 60-30-10, un accent), 2-3 polices (licences vérifiées), 3-4 style frames rendues. Un seul moment héros. ⛔ **Porte 2 : plan approuvé.**

**5. Build** — palette/polices/easings/timeline centralisés ; scènes qui ne lisent que la timeline ; rendu **fonction pure du temps** ([[Général - Rendu déterministe image par image]]). Défauts : entrée (0.16, 1, 0.3, 1), sortie ease-in à ~50 %, scènes chevauchées, transitions motivées ([[Easing]], [[Timing et durées]], [[Transitions]]).

**6. Revue** — après chaque changement : planche contact de la plage modifiée ; puis passage complet par beat ([[Général - Boucle de revue par planches contact]]). Corriger jusqu'à un passage propre.

**7. Son** — cue sheet sur la même timeline : SFX sur les changements (pas sur chaque mot), un riser, un impact, une tonalité ; musique baissée sous la VO (VO +10-15 dB) ; master **−14 LUFS, TP ≤ −1,5 dBTP** ([[Claude Motion - Sound design procédural]]). ⛔ **Porte 3 : preview basse déf avec son approuvée.**

**8. Rendu final et QA** — H.264 yuv420p, AAC 48 kHz, `+faststart` ; `ffprobe` contre le contrat (résolution/fps/durée) ; planche du MP4 final ; checklist ([[Motion Video Director - Son, couleur et QA]]) ; versions `_v1`, `_v2` ; crédits/licences ; autres formats = **re-composition native**.

## Patterns / Code
```bash
# contrôle VO
ffprobe -v error -show_entries format=duration -of csv=p=0 assets/vo/vo_v1.mp3
ffmpeg -i assets/vo/vo_v1.mp3 -af ebur128 -f null - 2>&1 | tail -12
# mux + specs
ffmpeg -y -i out/silent.mp4 -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/final_v1.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 out/final_v1.mp4
```

## Pièges à éviter
- Construire avant la VO réelle → tout re-timer.
- Temps codés en dur dans les scènes ou la cue sheet.
- Dire « fini » sans planche du fichier final.
- Assets `reference-only` (Pinterest, Behance) dans le rendu publié.

## Liens
[[Principes - index]] · [[Storytelling et structure d'une vidéo motion]] · [[Motion Video Director - Pipeline de production]] · [[Claude Motion - index]] · [[Explainer - Du brief au MP4]] · [[Remotion - Explainer 30s de A à Z]] · [[Pipeline - Export final multi-formats avec FFmpeg]] · [[FFmpeg]] · [[Remotion]]

## 💎 À retenir
Brief → script → **VO réelle** → timeline JSON → storyboard → build déterministe → planches → son → QA. Trois portes d'approbation : script, plan, preview.
