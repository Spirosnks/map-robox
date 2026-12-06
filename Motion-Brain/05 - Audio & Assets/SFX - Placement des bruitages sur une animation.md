---
type: workflow
source: Barty-Bart/motion-graphics
url: https://github.com/Barty-Bart/motion-graphics/tree/main/skills/sound-effects
licence: MIT
tags: [audio, sfx, sound-design, sync, cue-list, mix, lufs]
---
# SFX - Placement des bruitages sur une animation

> Où, quand et à quel niveau poser chaque bruitage sur une anim : mapping type de cue → catégorie de son, décalages (whoosh 2 frames en avance, riser qui *finit* sur le hit), gains relatifs, et cibles de loudness. Tiré de la skill [[Sound effects (passe son mesurée)]] et de son script `sound_pass.py`.

## Quand l'utiliser
Dès qu'une anim a une timeline (Remotion, GSAP, HTML seek(t), motion-broll) et doit être sonorisée ; aussi comme checklist pour un montage manuel dans un NLE.

## Règles clés
**Mapping cue → catégorie** (`category_map` du manifest)
| Type de cue | Catégorie | Calage | Gain appliqué par le script |
|---|---|---|---|
| `movement` (slide, mouvement caméra) | whoosh (court) | **2 frames avant** ; longueur adaptée au mouvement | −4 dB |
| `scene_cut` | whoosh court (alternatives : transition) | **2 frames avant** | −4 dB |
| `appear` | pop | sur la frame | −6 dB |
| `click` | click | sur la frame | −6 dB |
| `typing` | typing | bouclé/coupé à `dur`, fondu de sortie 50 ms, **discret** | −8 dB |
| `build_up` | riser | **se termine** sur le hit suivant (défaut 0.8 s) | −6 dB |
| `reveal` | impact | sur la frame ; **le SFX le plus fort** | 0 dB |
| `success` | pop (alternatives : ding) | sur la frame | 0 dB |
| `error_or_tech` | glitch | sur la frame | 0 dB |
| `hover_or_small_ui` | tick (alt. ui-blip, click) | **très discret** | −6 dB |
| `bed` | ambience | sous tout, optionnel | 0 dB |

- **Un son par cue**, et varier les prises dans une catégorie pour éviter l'effet robot.
- Musique : **−12 dB** par défaut (`--music-db`), fondu de sortie 0.6 s ; ducking **8–12 dB** sous une voix.
- Ordre de priorité : voix > SFX > musique.
- Loudness finale : **−16 LUFS ±0.5**, **true peak < −4 dBFS**, contrôle mono.
- Hard cuts et reveals **sur le temps** : retimer l'anim, ou décaler le départ de la musique pour minimiser l'erreur.

**Rappels par style** (depuis les explainers du même dépôt)
- Démo calme ([[Explainer default (démo produit calme)]]) : ticks de frappe, clics doux, tick par étape, whoosh doux sur gros mouvement caméra, carillon d'end card ; musique 100–110 BPM en fond.
- Hype ([[Explainer high-energy (promo hype)]]) : 128 BPM, impact (boom + bruit) sur chaque aplat, riser vers le slam et l'end card, blip par mot, whoosh par transition portée.
- Plan-séquence ([[Explainer engaging (plan-séquence)]]) : les **contacts du héros** sont l'instrument (tick/marimba dont la hauteur monte avec l'histoire), whoosh montant au lancement, descendant à la plongée.

## Patterns / Code
```json
[
  {"t": 2.0, "type": "scene_cut", "desc": "cut vers la carte"},
  {"t": 3.1, "type": "appear", "desc": "la carte pop"},
  {"t": 4.2, "type": "typing", "dur": 1.3, "desc": "prompt tapé"},
  {"t": 6.0, "type": "build_up", "dur": 0.8, "desc": "montée vers le reveal"},
  {"t": 6.8, "type": "reveal", "desc": "logo"}
]
```
Détection de cuts si pas de timeline : `ffmpeg -i in.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null -`.
Durée d'une frame : `2/fps` = 67 ms à 30 fps, 33 ms à 60 fps.

## Pièges à éviter
- Riser posé *au début* du build-up au lieu de finir sur le hit : la tension retombe à côté.
- Whoosh pile sur la frame du cut : la règle du dépôt est 2 frames d'avance ; (complément) l'attaque d'un whoosh est progressive, posé à l'image il paraît en retard.
- Typing trop fort : c'est une texture, −8 dB sous les autres SFX.
- Dans `build_up`, si le riser est plus long que `dur`, le script garde **la fin** du fichier (la partie la plus tendue).
- (complément) Pour une voix off, viser plutôt −14 à −16 LUFS selon la plateforme ; les −16 LUFS du dépôt sont un compromis réseaux/YouTube.

## Liens
[[Rythme et sync audio]] · [[Sound effects (passe son mesurée)]] · [[SFX - Bibliothèque et top picks]] · [[SFX - Licences]] · [[FFmpeg]] · [[Timing et durées]]

## 💎 À retenir
**Whoosh 2 frames avant, pop/clic sur la frame, riser qui finit sur le hit, impact = le plus fort, typing −8 dB**, musique −12 dB, master −16 LUFS / TP < −4 dBFS. Un son par cue, prises variées, gros mouvements sur le temps.
