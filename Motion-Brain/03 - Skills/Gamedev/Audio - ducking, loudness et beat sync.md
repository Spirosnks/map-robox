---
type: skill
source: gamedev-skills/awesome-gamedev-agent-skills
url: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/audio-design
licence: Apache-2.0
tags: [motion, audio, ducking, loudness, lufs, beat-sync, bpm, sidechain, musique-adaptative]
---
# Audio - ducking, loudness et beat sync

> La skill `audio-design` : bus de mixage, sliders en décibels, cibles de loudness, **ducking** de la musique sous la voix, musique adaptative, variation de SFX et **événements calés sur le beat**. Pour le motion design, retenir surtout les **valeurs de ducking**, la conversion slider → dB et la façon correcte de calculer « le temps musical entendu » pour synchroniser l'image au son.

## Quand l'utiliser
- Musique qui doit baisser sous une voix off ou un impact.
- Animations déclenchées sur le beat / la mesure.
- Varier un son répété (clics, pas) pour éviter l'effet « mitraillette ».

## Règles clés
- **Bus** : `Master ← Music ← MusicDuck`, `SFX`, `Ambience`, `UI`, `Voice`.
- **Slider → dB** : élever au carré le slider 0..1 puis `linear_to_db` ; muet à 0. (Un slider passé directement en dB : 0.5 = +0.5 dB, inaudible.)
- **Loudness** (jeu) : true peak ≤ **-1 dBTP** ; intégré ≈ **-24 LUFS ±2** (console/PC sur TV ou enceintes), ≈ **-18 LUFS ±2** (portable/mobile). Les **-14 LUFS** du streaming musical ne sont **pas** une cible de jeu. (Complément : pour une vidéo destinée aux plateformes sociales, -14 LUFS est la convention courante — cibles différentes selon le support.)
- **Ducking sidechain** : seuil ≈ **-30 dB** sur la voix, ratio **4:1 à 8:1**, attaque la plus rapide possible (≤ ~10 ms), release **300–500 ms**. Alternative : tweener un bus `MusicDuck` dédié en **0.25 s** (ne jamais écraser le volume choisi par l'utilisateur).
- **Variation SFX** : pool d'échantillons, pas de répétition immédiate, **±1 demi-ton** (~6 %) et **±2 dB** aléatoires.
- **Musique adaptative** : couches verticales (stems synchronisés, fondus par intensité) + re-séquençage horizontal **quantifié à la mesure**, stingers pour les événements.

## Patterns / Code
Temps musical réellement entendu (Godot 4.7) :
```gdscript
const BPM := 120.0
const SECONDS_PER_BEAT := 60.0 / BPM           # 0.5 s
func song_time() -> float:
    return ($Music.get_playback_position() + AudioServer.get_time_since_last_mix()
            - AudioServer.get_output_latency())
func time_until_next_beat() -> float:
    var t := song_time()
    if t < 0.0: return -t
    return SECONDS_PER_BEAT - fposmod(t, SECONDS_PER_BEAT)
# Mesure : SEC_PER_BAR = 60 / BPM * 4 = 2 s à 120 BPM
```
Unity : `AudioSettings.dspTime` + `AudioSource.PlayScheduled(dspTime)` pour des départs à l'échantillon près.
Transposition motion (complément) : en rendu image par image ([[Remotion]], Blender), le temps musical est simplement `frame / fps` — le problème de latence ne se pose qu'en temps réel ; frame d'un beat `n` = `round(n · 60 / BPM · fps)`.

## Pièges à éviter
- Godot `AudioEffectCompressor.attack_us` est en **microsecondes** (20–2000) alors que `release_ms` est en millisecondes.
- **Pompage** : release trop court ou ratio trop fort → allonger à 300–500 ms.
- Beat sync calculé sur le temps de frame → dérive en quelques secondes.
- Stems lancés par des lecteurs séparés → dérivent sur une longue boucle.
- Saturation du master : garder de la marge ; le limiteur n'est qu'un filet.

## 💎 À retenir
- Ducking : -30 dB / 4:1–8:1 / attaque ≤ 10 ms / release 300–500 ms.
- Slider² → dB ; true peak ≤ -1 dBTP.
- Beat = `60 / BPM` s ; caler l'image sur le temps **audio**, pas sur le temps de frame (en temps réel).

## Liens
[[Rythme et sync audio]] · [[Scenario Blender - Film recipe]] · [[Game feel - trauma, hit-stop et squash]] · [[Remotion]] · [[Index Gamedev]]
