---
type: skill
source: scenario-labs/blender-plugin
url: https://github.com/scenario-labs/blender-plugin/blob/main/docs/FILM_PLAN.md
licence: GPL-3.0-or-later
tags: [motion, blender, film, recette, json, timeline, montage, previs, audio, ducking, scenario]
---
# Scenario Blender - Film recipe

> **Film** (expérimental) transforme une **recette JSON** en plans (une scène Blender par shot), une timeline éditable, une capture, un master composé par IA, une scène de review, un **MP4 exporté** et un ZIP « case study ». L'intérêt pour nous : un **format de découpage technique** validé au frame près (durées, trims, pistes audio avec ducking) qu'on peut écrire à la main ou faire écrire par un agent.

## Quand l'utiliser
- Court film / spot de 1 à 50 plans avec previs Blender puis rendu IA.
- Besoin d'un **storyboard exécutable** : chaque plan a sa caméra, ses placeholders animés, ses héros (GLB) et ses tâches de génération.
- Export MP4 reproductible depuis une scène de review, sans dépenser de CU.

## Règles clés (validateur `film_plan.py`)
### Limites globales
| Élément | Limite |
|---|---|
| Taille JSON | ≤ 2 Mo |
| Plans | 1 à 50 |
| Tâches (upload/model) | ≤ 300 |
| Durée éditoriale totale | ≤ 15 min (900 s) |
| fps | entier **24 à 60** (défaut 24) |
| Héros | ≤ 20 ; `width` **ou** `height` (pas les deux) |
| Acteurs par plan | ≤ 30 ; `action` = `hold` ou `loop`, `action_speed` 0.1–5 |
| Placeholders animés | ≤ 150 par plan, ≤ 200 keyframes chacun |
| Pistes audio | ≤ 100 ; `kind` = `dialogue` / `sfx` / `music` |

### Timing
- **Toute durée/trim doit tomber sur une frame entière** (`round(t·fps)/fps`), sinon refus.
- Plans **consécutifs sans trou** : `start_frame` du plan n+1 = `end_frame` du plan n + 1.
- Durée d'un plan : **1 à 30 s** ; `source_trim + duration ≤ 30 s`.
- `source_duration` : **secondes entières de 4 à 30** (contrainte héritée de Seedance) ≥ trim + durée ; défaut = `max(4, ceil(trim + duration))`.
- Keyframes de mouvement : temps **strictement croissants**, chacune avec au moins `location`, `rotation` ou `scale`.
- IDs de tâche dérivés : `<shot>-style`, `<shot>-previs`, `<shot>-video` (≤ 96 caractères).

### Audio
- Pistes `music` seules à accepter `duck` : intervalles `{start, end, volume}` **sans chevauchement**, volume 0–2.
- `audio_tracks` omis → **piste « score » par défaut** : music, volume **0.4**, en boucle sur toute la durée, tâche `score`. Liste vide `[]` = pas de musique.
- `native_audio_volume` par plan (son natif du clip vidéo) 0–2.

### Scène d'un plan (schéma blockout)
Primitives `box | sphere | cylinder | cone | torus | plane` (box 2×2×2, sphere r=1, cylinder r=1 h=2, torus R=1 r=0.20), rôles `hero | environment | character | prop`, coordonnées [-1000, 1000], scale [0.01, 100], bevel [0, 0.3], 1–150 objets. Caméra : `style` `orbit|dolly|crane|path`, **lens 18–120 mm**, `duration`, `target` (requis), `distance` 2–100, `height` 0.5–50, `points` (2–100, requis pour `path`). **Z est en haut.** Lumière + sol ajoutés si absents.

### Export vidéo (offline, gratuit)
- Blender enfant offline, factory-startup, encodeur FFmpeg intégré : **MP4 / H.264, CRF « high quality », 8 bits 4:2:0**, audio **AAC stéréo 48 kHz 192 kb/s** (ou pas de piste audio).
- Dimensions **paires** de 64 à 4096 px ; fps entier 1–120 ; ≤ 15 min ; ≤ 2000 médias / 16 Gio.
- Vérification : `ffprobe -count_frames` (h264, yuv420p, nombre exact de frames, écart audio/vidéo ≤ 1 frame ou 50 ms) ; sans ffprobe, décodage de contrôle plus faible par Blender.
- Timeout de rendu : 5 min + 2 s/frame, plafonné à 6 h. Jamais d'écrasement de fichier.

## Patterns / Code
Recette minimale (illustration construite d'après le validateur, pas un exemple officiel) :
```json
{
  "title": "Bottle Reveal",
  "fps": 24,
  "style": "studio product, soft key light, warm rim",
  "shots": [{
    "id": "s01",
    "title": "Orbit reveal",
    "duration": 4,
    "scene": {
      "title": "Pedestal",
      "objects": [
        {"name": "Pedestal", "type": "cylinder", "location": [0,0,0.25], "scale": [0.8,0.8,0.25],
         "rotation": [0,0,0], "color": [0.8,0.8,0.82], "role": "environment"},
        {"name": "Bottle", "type": "cylinder", "location": [0,0,1.0], "scale": [0.25,0.25,0.5],
         "rotation": [0,0,0], "color": [0.9,0.4,0.2], "role": "hero", "bevel": 0.06}
      ],
      "camera": {"style": "orbit", "lens": 50, "duration": 4, "target": [0,0,1],
                 "distance": 5, "height": 1.6}
    },
    "motion": [{"object": "Bottle", "keyframes": [
      {"time": 0, "rotation": [0,0,0]}, {"time": 4, "rotation": [0,0,90]}]}]
  }],
  "audio_tracks": []
}
```
Étapes UI : **Recipe and tasks** → **Prepare/Build shot** → **Build timeline** → **Render capture / Upload capture** (vidéo : ffmpeg + ffprobe requis) → **Prepare composition / Request price / Generate** → **Prepare/Build review scene** → **Export video… / Render video** → **Export case study…**.

## Pièges à éviter
- **Durées non alignées** (ex. 4.03 s à 24 fps) : refus — penser en frames.
- Recharger une recette **garde la production** : une nouvelle prise exige un **nouveau nom de tâche** (ou **New production**).
- Les fichiers de capture **expirent à la fin de la session Blender** : uploader/copier avant.
- `continuity_audit` compare des **déclarations** d'état entre plans ; `visual_verification` est **toujours false** — aucune preuve visuelle.
- Changer la scène de travail entre prepare et build invalide la préparation.
- Un `.blend` peut contenir des fragments d'anciens réglages : relire un case study avant de le partager.
- Statut **expérimental** : issue #494 ouverte pour les preuves de bout en bout.

## 💎 À retenir
- Penser chaque durée en **frames entières** ; plans contigus ; 1–30 s par plan.
- Musique par défaut = score en boucle à **0.4**, ducking par intervalles explicites sur les pistes `music`.
- L'export MP4 est **gratuit et vérifié** (H.264 yuv420p, AAC 48 kHz) : bon modèle de spec de livraison.
- Le schéma de scène (primitives + caméra orbit/dolly/crane/path) est réutilisable pour décrire une previs à un agent.

## Liens
[[Blender]] · [[Scenario (IA générative)]] · [[Scenario Blender - Blockout]] · [[Scenario Blender - Camera path planner]] · [[Scenario Blender - Agents MCP]] · [[Rythme et sync audio]] · [[Audio - ducking, loudness et beat sync]] · [[FFmpeg]] · [[Timing et durées]] · [[Index Scenario Blender]]
