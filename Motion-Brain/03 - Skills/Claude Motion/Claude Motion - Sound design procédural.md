---
type: skill
source: whaleyxbt/claude-motion
url: https://github.com/whaleyxbt/claude-motion
licence: MIT
tags: [sound-design, sfx, procedural-audio, loudness, python, sync]
---
# Claude Motion — Sound design procédural

> Moteur `sfx/` en **Python stdlib pur** : chaque son est synthétisé (pas de samples, pas de licences, résultat identique à chaque run), placé sur la même timeline que l'image, puis masterisé automatiquement à −14 LUFS.

## Quand l'utiliser
Ajouter / modifier / vérifier le son d'une vidéo motion design, surtout quand on n'a pas de banque de SFX sous licence.

## Règles clés

### Architecture
| Fichier | Rôle |
|---|---|
| `sfx/synth.py` | générateurs mono 48 kHz |
| `sfx/mix.py` | `Mix` : placement, mastering, écriture WAV |
| `sfx/loudness.py` | loudness intégrée BS.1770 (= `ebur128` de ffmpeg) + true peak |
| `sfx/cues/<video>.py` | cue sheet = sound design d'une vidéo |

### Générateurs disponibles
`click(freq=1800)` (snap, toggle, tick ; plus aigu = plus petit) · `key()` (une frappe, varie à chaque appel) · `blip(freq)` (élément qui se pose, note d'une séquence) · `pop(f0, f1)` (badge/chip, sweep, monter f0 au fil d'une série) · `chime(freqs)` (succès, accord dans la tonalité) · `whoosh(dur, f0, f1, peak)` (mouvement ; f0 → f1 donne la direction) · `riser(dur)` (montée, finir **exactement** sur le hit, un seul gros par vidéo) · `impact()` (moment héros, **un par vidéo**) · `scratch(dur)` (crayon qui dessine) · `pad(duration, chords)` (nappe stéréo) · `envelope(points)` (courbe de gain, ducking).

### Événement visuel → son
| À l'écran | Son | Note |
|---|---|---|
| Frappe | `mix.typing()` | jitter ±4-6 ms, gain aléatoire 0,16-0,26 |
| Mot/ligne révélé | `whoosh()` + `blip()` à l'atterrissage | court, aérien |
| Badge/chip/callout | `pop()` | hauteur qui monte dans la séquence |
| Contrôle qui s'enclenche | `click()` + `blip()` dans la tonalité | |
| Dessin | `scratch()` | |
| Montée | `riser()` | finit sur le hit |
| Succès / arrivée | `chime()` | accord dans la tonalité |
| Transition héros | `whoosh()` puis `impact()` | un impact par vidéo |
| Sous tout | `pad()` + `envelope()` | baissé sous la transition héros |
**Accentuer, pas narrer** : le mouvement continu (dérive, grain, rotation) reste muet.

### Niveaux et espace
- Hits héros : gain **0,25-0,35** ; sons secondaires **0,08-0,2** ; pad **~0,03**, baissé de **~65 %** sous la transition héros.
- Panoramique = position à l'écran (−1 gauche … +1 droite) ; les séquences balaient le champ stéréo.
- **Une tonalité** pour tous les sons tonaux ; la hauteur monte avec la progression et se résout sur le payoff. (L'exemple mélange ré majeur et do majeur : « ne copiez pas ça ».)

### Mastering automatique
Soft-clip `tanh` + gain pour atteindre la cible (−14 LUFS par défaut) avec **true peak ≤ −2 dBFS** (marge pour le dépassement AAC → MP4 < −1 dBTP). Un mix de hits courts séparés de silence ne peut pas atteindre −14 sans écraser : le moteur sort plus bas et le signale → ajouter du son **soutenu** (pad, queues plus longues), ne pas forcer.

## Patterns / Code
```python
from sfx.synth import whoosh, blip, pop, chime, envelope, pad
TIMELINE = "timeline.json"; OUT = "public/sfx.wav"; TARGET_LUFS = -14.0

def score(mix, tl):
    s1 = tl["s1"]
    mix.put(s1["title"], whoosh(0.4, 500, 2400, peak=0.45), 0.12)
    for i, t in enumerate(s1["items"]):                 # séquence qui monte et balaie
        mix.put(t, pop(900 + i * 150, 400), 0.3, pan=-0.4 + i * 0.3)
    mix.typing(s1["typeStart"], s1["typeEnd"], chars=24)
```
Ducking du pad (extrait de l'exemple) :
```python
duck, lift = s4["merge"], s4["irisOut"]
vol = envelope([(0,0),(1.4,1),(duck,1),(duck+0.3,0.35),(lift,0.35),(lift+0.5,1.15),(dur-1.2,1.15),(dur,0)])
mix.put_stereo(0, *pad(dur, [(0, BED_A), (lift, BED_B)], volume=vol), gain=0.028)
```
Vérif : `npm run wave` → `out/wave.png` ; chaque ligne corail = un beat, chaque transitoire doit tomber dessus ou juste après. Un hit entre deux lignes = temps codé en dur ou WAV périmé.

## Pièges à éviter
- Taper un nombre dans `mix.put` au lieu de lire `tl`.
- Plusieurs impacts/risers : on tue le moment héros.
- Oublier de régénérer le WAV après un retiming.

## Liens
[[Rythme et sync audio]] · [[Claude Motion - index]] · [[Motion Video Director - Son, couleur et QA]] · [[FFmpeg]]

## 💎 À retenir
Son = même timeline que l'image ; un riser, un impact, une tonalité ; gains 0,3 / 0,1 / 0,03 ; −14 LUFS avec −2 dBFS de plafond avant AAC.
