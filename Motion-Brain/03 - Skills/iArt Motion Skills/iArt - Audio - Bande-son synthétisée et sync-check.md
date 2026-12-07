---
type: skill
source: iart-ai/javascript-animation-skills
url: https://github.com/iart-ai/javascript-animation-skills
licence: MIT
tags: [audio, web-audio, soundtrack, offline-audio-context, sync, startle, lufs, lyria]
---
# iArt — Bande-son synthétisée et sync-check (`soundtrack`)

> Écrire la musique d'un film **dans la page**, en Web Audio (`window.SCORE = ac => { … }`), rendue hors ligne et muxée dans le MP4, puis **mesurer** que chaque coupe tombe sur un temps et qu'aucune entrée ne fait sursauter.

## Quand l'utiliser
Film court en canvas ou HTML ([[iArt - Illustration générative et canvas zéro-asset]]) qui a besoin d'une musique sur mesure sans clé d'API ; contrôle de la synchro image/son de n'importe quel MP4.

## Règles clés
- `render.mjs` rend `window.SCORE` avec `OfflineAudioContext`, écrit `<out>.wav` et le muxe ; l'aperçu joue la même partition au clic. Pas de `SCORE` = MP4 muet.
- **Carte de tempo** : chaque scène reçoit un nombre entier de mesures (le tempo peut fléchir par scène) → chaque coupe tombe sur un premier temps.
- **Marquer les coupes par l'harmonie, pas par le volume** : la scène marche vers la dominante, la coupe arrive sur la tonique. Un accent fort sur la coupe se lit comme un « jump scare ».
- Seuils relevés par la skill : saut de **+7 à +10 dB** jugé alarmant par des utilisateurs, **+3 à +5 dB** acceptable ; l'outil échoue au-delà de **+6 dB** par rapport à la seconde précédente.
- Pas d'accent supplémentaire sur le premier temps d'une coupe ; ne pas amincir la mesure d'ouverture si c'est la seule avant la première coupe.
- **Faire entrer les couches une ou deux par mesure** : kick + basse ensemble après une intro calme = +11 dB mesurés ; décalés d'une mesure = +3,5 dB.
- Donner un appui : une musique legato sans percussion n'offre aucun accent où poser les coupes.
- **Le break** : un silence d'une mesure avant le payoff est le temps le plus fort d'un court ; une coupe dans le silence est acceptée comme « sur le temps ».
- Les coupes franches à l'intérieur d'une scène vont aussi dans `window.CUES`.
- Musique non maîtrisée (IA, piste du client) : inverser, **l'image suit la musique** ; rendre, muxer, mesurer, puis déplacer les bornes de `SCENES` des décalages rapportés.
- Limites : boîte à musique, cordes pincées, nappes, cloches, percussions douces passent ; voix réalistes, orchestre et production de genre non.

## Patterns / Code
```bash
node scripts/sync-check.mjs piece.mp4 --cues-file piece.cues.json   # contrôle les CUES déclarés (préféré)
node scripts/sync-check.mjs piece.mp4                               # repli : détecte les coupes dans l'image
```
Pour chaque événement : décalage vers l'attaque audio forte la plus proche et saut de niveau. Échec si **OFF-BEAT** (plus de ±100 ms, ~3 frames) ou **STARTLE** (plus de +6 dB). La première seconde et le fondu final sont exclus.

## Pièges à éviter
- Détection de coupes par l'image : un mouvement de caméra rapide passe pour une coupe ; préférer le fichier de cues.
- Un STARTLE restant n'est acceptable que sur un « stinger » voulu et nommé.
- Musique IA (Lyria via OpenRouter) : la sortie audio exige `stream: true` (morceaux base64 dans `delta.audio.data`). La skill la dit « libre de droits car générée par IA » : affirmation à vérifier dans les conditions du fournisseur (complément).
- **Recoupements** : la tolérance ±100 ms est plus lâche que le calage à la frame de [[Sync animation sur la musique (pipeline librosa)]] et de [[Rythme et sync audio]] ; elle sert de garde-fou, pas de cible. La synthèse Web Audio recoupe [[Claude Motion - Sound design procédural]]. Le critère de sursaut en dB n'existe nulle part ailleurs dans le vault : à rapprocher de [[Audio - ducking, loudness et beat sync]] et de [[Sound effects (passe son mesurée)]].

## Liens
[[Claude Motion - Sound design procédural]] · [[Audio - ducking, loudness et beat sync]] · [[Rythme et sync audio]] · [[Pipeline - Audio vers vidéo synchronisée]] · [[SFX - Musiques libres suggérées]] · [[iArt - Motion design - Logo, fonds animés et montage au beat]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Nombre entier de mesures par scène, coupes marquées par l'harmonie, couches introduites une par mesure, silence avant le payoff. Vérification chiffrée : chaque coupe à ±100 ms d'une attaque et aucun saut de plus de +6 dB.
