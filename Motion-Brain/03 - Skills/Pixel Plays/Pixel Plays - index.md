---
type: skill
source: amirmushichge/pixel-plays
url: https://github.com/amirmushichge/pixel-plays
licence: MIT (code) — musiques Suno non réutilisables
tags: [pixel-art, isometric, canvas, procedural, web-audio, index]
---
# Pixel Plays — index

> Mini-jeux en dioramas isométriques pixel art, entièrement dessinés par un rasteriseur logiciel en JS (aucune image). Pour nous : une **direction artistique pixel/lo-fi codée** et un **mini-séquenceur musical** réutilisables en motion design.

## Quand l'utiliser
- Motion graphics au look pixel art / rétro / isométrique, rendu en canvas.
- Musique d'ambiance en code (chiptune douce) sans licence.
- Exemple d'animation « en pas » (stepped) et de respect de `prefers-reduced-motion`.

## Règles clés
- Architecture : `engine.js` (caméra, z-buffer, rampes, ombres, contours, personnages, arbres, vent en globals) + `shell.js` (menu, règles, crédits, musique) ; chaque jeu fournit `groundColor`, `bake`, `update`, `draw`.
- Visuel : voir [[Pixel Plays - Règles visuelles pixel art isométrique]].
- **Musique synthé** : `PixelPlays.mount({ song })` ; note = `[beat, beats, midi, velocity?]` ; `PixelPlays.melody(['r:2 D5 E5', 'F5:3 r'])` (une chaîne par mesure, `:n` = durée, `r` = silence, erreur si la mesure n'a pas la bonne longueur) ; instruments `whistle`, `twang` (avec écho), `bass`, `block` ; `echo` = délai en s (défaut 0,3, feedback « canyon ») ; démarre au premier tap, boucle, pause quand l'onglet est caché ; `setMusicLevel(level, seconds)` pour baisser sous un cue sonore (ducking).
- Cartes : image 1000×750 (`img/<id>.png`) et partage 1200×630 (`img/<id>-og.png`).

## Patterns / Code
```js
PixelPlays.mount({
  id: 'my-game', rules: ['...'],
  song: { bpm: 96, meter: 4, bars: 2, parts: [
    { instrument: 'whistle', gain: .2, notes: PixelPlays.melody(['r:2 D5 E5', 'F5:3 r']) },
    { instrument: 'bass', gain: .18, notes: [[0, 2, 38], [2, 2, 45], [4, 2, 38], [6, 2, 45]] },
  ]},
});
```

## Pièges à éviter
- Réutiliser les `.mp3` du dépôt : générés avec Suno, **non licenciés** hors projet (seul `cricket.mp3` est MIT).
- Juxtaposer cette esthétique à de la typo vectorielle lisse : casser la grille de pixels (prévoir une police bitmap ou un rendu au même scale entier).

## Liens
[[Pixel Plays - Règles visuelles pixel art isométrique]] · [[Rythme et sync audio]] · [[Couleur et contraste]] · [[amirmushichge-pixel-plays]]

## 💎 À retenir
Un look fort tient en 10 règles écrites ; et une musique de fond peut être 20 lignes de données MIDI jouées en Web Audio.
