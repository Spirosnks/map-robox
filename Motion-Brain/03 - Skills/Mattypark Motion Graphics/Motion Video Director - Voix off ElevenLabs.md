---
type: skill
source: mattypark/Motion-graphics-skill
url: https://github.com/mattypark/Motion-graphics-skill
licence: Aucune (All rights reserved)
tags: [voiceover, elevenlabs, script, timing, faster-whisper]
---
# Motion Video Director — Voix off ElevenLabs

> Écrire un script de voix off « prêt à coller » dans ElevenLabs, calibré en nombre de mots pour la durée visée, puis caler toute la vidéo sur le MP3 réel (transcription mot à mot).

## Quand l'utiliser
Toute vidéo narrée (explainer, pub, reel avec VO). Livrable **avant** toute construction de scène.

## Règles clés

### Budget de mots (≈ 2,3-2,6 mots/s, garder ~1,5 s de fin pour logo/CTA)
| Vidéo | Mots VO | Lignes |
|---|---|---|
| 15 s | 30-38 | 4-6 |
| 30 s | 65-75 | 8-12 |
| 45 s | 100-110 | 12-16 |
| 60 s | 135-150 | 16-22 |
| 90 s | 200-220 | 24-32 |
Annoncer l'estimation : « ≈ 142 mots ≈ 58 s à 2,45 mots/s ». (Complément : en français, compter plutôt 2,2-2,5 mots/s ; tester une prise.)

### Écriture
- Une idée par ligne, phrases ≤ 14 mots. Saut de ligne = respiration ; `…` = hésitation ; `—` = court temps ; ligne vide = pause longue.
- Hook en ligne 1 (≤ 3 s, ≤ 8 mots). Dernière ligne = CTA, mot pour mot comme à l'écran.
- Nombres, unités, sigles, URLs **écrits comme prononcés** (« vingt-quatre sur sept », « A-I », « point com »). Ni emoji, ni hashtag, ni markdown, ni didascalies dans le bloc.
- Tags d'émotion : max 1 pour 1-2 lignes, seulement quand l'émotion change. MAJUSCULES sur 1 mot par section max.
- Noms de marque : orthographe d'alias (« Notion » → « NOH-shun ») ou IPA `/ˈnoʊʃən/` (v4), ou dictionnaire de prononciation.
- Mots-clés à l'écran (kinetic type) dans une liste séparée, pas dans le bloc.

### Modèles
- **Eleven v3/v4** : expressif ; **pas de `<break>`** (ponctuation + tags `[excited]`, `[whispers]`, `[warmly]`, `[curious]`, `[thoughtful]`…, être explicite : `[low, gravelly voice]`). Pas de tags SFX type `[applause]`.
- **Multilingual v2 / Turbo / Flash** : pas de tags (ils seraient lus) ; `<break time="0.6s"/>` avec parcimonie (≤ 3 s).
- Réglages type : Stability 40-50 % (Natural) · Similarity 75 % · Style 0-20 % · Speed 1.0 · Speaker boost on · export `mp3_44100_192`.

### Après réception du MP3
`ffprobe` (durée, sample rate) → contrôle clipping/loudness (`volumedetect`, `ebur128`) → transcription faster-whisper `word_timestamps=True` → diff avec le script (mots manquants, prononciations) → verrouiller `beats.json`. Une ligne ratée : la régénérer seule (`vo_line07_fix.mp3`) et la raccorder sur une pause.

## Patterns / Code
Format de livraison :
````
## VO script – <projet> (v1)
Target: 60 s · ≈ 142 words ≈ 58 s
Model: Eleven v3      Voice: "deep, calm male narrator, documentary"
Settings: Stability 45 % · Similarity 75 % · Style 10 % · Speed 1.0 · Speaker boost on
Export: MP3 44.1 kHz 192 kbps

--- PASTE INTO ELEVENLABS ---
[thoughtful] Nobody drew this.
Not one line… not one frame.

[curious] So where did it come from?
[warmly] Start yours today — link below.
--- END ---

On-screen keywords: NOBODY · DREW · THIS
Pronunciation notes: …
Alt hook (variant B): …
````
Transcription (complément) :
```python
from faster_whisper import WhisperModel
m = WhisperModel("small", compute_type="int8")
segs, _ = m.transcribe("assets/vo/vo_v1.mp3", word_timestamps=True)
words = [(w.word.strip(), round(w.start, 3), round(w.end, 3)) for s in segs for w in s.words]
```

## Pièges à éviter
- Modifier le texte après approbation sans prévenir : captions et timing cassés.
- Tags sur un modèle v2 : ils sont prononcés.
- Écrire « 24/7 » ou « 3x » : prononciation aléatoire.

## Liens
[[Rythme et sync audio]] · [[Typographie animée]] · [[Motion Video Director - Pipeline de production]] · [[Motion Video Director - index]]

## 💎 À retenir
Durée × 2,4 = nombre de mots. Le script est validé, l'utilisateur génère le MP3, on transcrit au mot près : c'est la VO réelle qui fixe tous les temps.
