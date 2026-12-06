---
type: skill
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/sound-effects
licence: MIT (code) · CC0 1.0 (SFX fournis) · Mixkit Free License (sons téléchargés à l'exécution)
tags: [audio, sfx, sound-design, loudness, lufs, beat-sync, librosa, ffmpeg, licences]
---
# Sound effects (passe son mesurée)

> Ajoute une passe son « comme un vrai monteur » à une vidéo motion faite en code (HyperFrames, [[Remotion]], [[GSAP]], Claude Motion, [[Motion B-roll]]) : cue list, grille de beat **vérifiée contre les kicks**, cuts sur le temps, **un vrai SFX par cue** depuis une banque CC0, mix à **−16 LUFS / true peak < −4 dBFS mesuré sur le MP4 exporté**, et preuves (frames, formes d'onde, 5 timestamps à écouter au casque). Méthode : prompt « sound pass » de Vox (@Voxyz_ai).

## Quand l'utiliser
- Une anim générée sonne « bips bon marché » ou est muette.
- Toute vidéo motion à publier : c'est la passe qui garantit niveau, synchronisation et licences.

## Règles clés
- **Claude n'entend pas** : tout est mesuré ; on ne dit **jamais** « ça sonne bien », on donne 5 timestamps à vérifier.
- **Jamais de musique ni de SFX synthétisés en code** (pas d'oscillateurs/sinus) : des fichiers enregistrés réels.
- Banque fournie d'abord (kit par défaut, puis alternatives), puis entrées `runtime` Mixkit.
- Priorité de mix : **voix > SFX > musique**. Musique **≈ −12 dB** sous les SFX, **ducking 8–12 dB** sous une voix.
- Cible : **≈ −16 LUFS intégrés**, **true peak < −4 dBFS** (marge pour la compression AAC et les haut-parleurs de téléphone), vérification **mono** aussi.
- Mesurer **le MP4 exporté**, jamais le WAV intermédiaire.
- **Licences vérifiées à chaque vidéo** (étape 0) : cas d'usage, page de licence actuelle de chaque source utilisée. Détails : [[SFX - Licences]].

**Étapes**
0. Vérif licences + cas d'usage (`--use-case`).
1. Venv : `librosa soundfile numpy scipy matplotlib` + FFmpeg.
2. **Cue list** `cues.json` depuis la timeline source (Remotion, labels GSAP, `plan.json` motion-broll) ou détection de cuts `select='gt(scene,0.3)'`. Mapping cue → catégorie : [[SFX - Placement des bruitages sur une animation]].
3. **Grille de beat** : `librosa.beat.beat_track`, puis passe-bas **< 120 Hz**, comparaison des kicks aux lignes de beat sur **4 mesures** ; si décalage médian > 30 ms → décaler toute la grille (librosa s'accroche parfois au contretemps). Montrer `beatgrid.png`.
4. **Gros mouvements sur le temps** : retimer l'anim si possible ; sinon déplacer le point de départ de la musique (recherche par pas de 5 ms sur 8 temps, erreur cut→beat minimale), reporter l'erreur en ms par cut.
5. Placement + mix + boucle de mesure (jusqu'à 10 passes : gain ajusté, limiteur `alimiter` si le pic dépasse).
6. **Preuves** : pour chaque cue, frame juste avant (−0.1 s) / après (+0.15 s) + forme d'onde (−0.5/+0.8 s) ; 5 timestamps les plus risqués (plus grosse erreur de beat, sons longs : typing, riser, le reveal).
7. **Swap report** `report.html` : chaque cue jouable, alternatives, « let model decide » → `swaps.json` → relance `--swaps`.

## Patterns / Code
```bash
.sound-effects/bin/python scripts/sound_pass.py --video silent.mp4 --cues cues.json \
  --music track.mp3 --manifest sfx/manifest.json --out out/ \
  --use-case "YouTube et Instagram" \
  --music-source '"Tech House vibes" by Alejandro Magaña (A. M.), Mixkit #130' \
  --music-license "Mixkit Stock Music Free License"
# mesure manuelle (stéréo puis mono)
ffmpeg -nostats -i after.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12
ffmpeg -nostats -i after.mp4 -ac 1 -af ebur128=peak=true -f null - 2>&1 | tail -12
```
Sorties : `after.mp4`, `report.html`, `SOUND.md` (licences, log, table cue→fichier, LUFS/peak, 5 timestamps), `CREDITS.txt` (prêt à coller en description), `beatgrid.png`, `checks/cue-XX.png`.

## Pièges à éviter
- Grille librosa non vérifiée = tout décalé d'un demi-temps.
- `--music-license` absent → `SOUND.md` marque « LICENCE NOT CONFIRMED » : le dire clairement.
- Licence inconnue d'un son → le nommer avec sa source, interdire la publication tant que non vérifié ; **jamais** « probablement OK ».
- Les fichiers fournis sont des **previews OGG compressés** (souvent mono) : pour un son héros ou un master, récupérer l'original (Freesound : compte requis ; Kenney : zip du pack) dans le projet, jamais dans le dossier de la skill.
- (complément, lecture du script) `sound_pass.py` écrit des fichiers temporaires en dur dans `/tmp` (`/tmp/after_audio.wav`, `/tmp/cueN*.png`) : problème sous Windows et en parallèle.
- (complément) `ebur128` de FFmpeg rapporte le true peak en dBFS (le script le compare à −4) ; d'autres outils notent dBTP, c'est la même grandeur.
- Contradiction avec les explainers du même dépôt qui synthétisent leur son : rendre l'explainer et utiliser `*_silent.mp4` comme entrée.

## Liens
[[SFX - Placement des bruitages sur une animation]] · [[SFX - Bibliothèque et top picks]] · [[SFX - Licences]] · [[SFX - Musiques libres suggérées]] · [[Rythme et sync audio]] · [[FFmpeg]] · [[Motion B-roll]] · [[Explainer - Du brief au MP4]]

## 💎 À retenir
Une passe son **sans oreilles** devient fiable si on mesure tout : grille de beat recalée sur les kicks < 120 Hz, cuts sur le temps (erreur en ms), **−16 LUFS / TP < −4 dBFS sur le MP4 final + check mono**, et 5 timestamps pour un humain au casque. Plus une hygiène licences stricte (CC0 ou Mixkit, vérifié à chaque vidéo).
