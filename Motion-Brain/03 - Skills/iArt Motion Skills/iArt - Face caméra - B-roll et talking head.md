---
type: skill
source: iart-ai/b-roll-skills + iart-ai/talking-head-skills
url: https://github.com/iart-ai/b-roll-skills
licence: MIT
tags: [b-roll, talking-head, face-camera, overlay, transcription, elevenlabs, fal, avatar, canvas, prores-4444]
---
# iArt — B-roll et talking head (`talking-head-b-roll`, `talking-head`)

> Deux dépôts jumeaux autour d'une personne qui parle : `b-roll-skills` habille un **enregistrement existant** sans le toucher ; `talking-head-skills` **génère** la personne (photos ou vidéo + voix clonée) et n'utilise le plan face caméra que pour les répliques qui le méritent. Même moteur : une fonction `draw` en Canvas 2D, déterministe, calée sur les mots mesurés.

## Quand l'utiliser
- Vidéo face caméra à enrichir de mots-clés, chiffres, schémas (b-roll motion).
- Film court où une personne (réelle autorisée ou avatar) dit le hook et la conclusion, le reste étant du motion narré.

## Règles clés
### B-roll sur enregistrement (`talking-head-b-roll`)
- L'enregistrement n'est **jamais coupé, déplacé ni recadré** : tout se passe sur un calque au-dessus.
- `transcribe.mjs` (whisper.cpp local ou `ELEVENLABS_API_KEY`) → `transcript.json` avec le timing de chaque mot.
- **Trois traitements** : **A** orateur seul · **B** overlay (mot-clé, chiffre, icône, vers les bords, hors de la boîte `FACE`) · **C** cover opaque plein cadre (chiffres, processus, liste de ≥ 3 éléments).
- **Rythme** : ouvrir et fermer sur A ; aucun passage A de plus de ~8 s ; un cover dure 3 à 8 s ; revenir à l'orateur entre deux covers.
- **Timing par battement** : structure et contexte **en avance de ~6 frames** (`VISUAL_LEAD_FRAMES`, 240 ms à 25 fps, 200 ms à 30 fps ; horloge `s.now`) ; fait clé **sur le mot** (`s.audioNow`) ; chute retenue jusqu'à sa révélation.
- Texte : uniquement des mots **réellement prononcés**, aucun chiffre inventé.
- Surfaces **claires** par défaut (le néon sur noir est signalé comme cliché « IA »).
- Scènes : `SCENES = [{ from, to, kind: 'overlay' | 'cover', draw }]`.
- Contrôles `render.mjs --check`, `--sheet 1`, `--stills` ; sorties `film.mp4`, `b-roll.mov` (ProRes 4444), `b-roll.webm`.

### Talking head généré (`talking-head`)
- Entrées : **photos + voix** (1 à 9 photos, enregistrement propre ou voice ID existant) ou **vidéo de soi** (30-60 s, une personne, visage dégagé, lumière stable, sans musique). `prepare-person --video` extrait en local 3 portraits candidats (à 10 %, 50 %, 90 %), une planche `frames.jpg` et `voice.wav` (mono 44,1 kHz, 60 premières secondes).
- La **première image** fixe tenue et décor ; les autres stabilisent l'identité.
- Plan : scènes `talking` (une réplique courte, **~2 à 11 s** de parole) et `motion` (narration + graphique plein cadre). En général 1 à 3 répliques face caméra : hook, observation personnelle, conclusion.
- Chaîne : TTS ElevenLabs `eleven_multilingual_v2` → vidéo `minimax/h3/reference-to-video` sur fal (480P ou 768P) → transcription `scribe_v2`. Audio de référence 2-15 s ; < 2 s complété par du silence ; **> 12,7 s refusé**, jamais tronqué.
- Sortie locale 1280×720, 720×1280 ou 960×960 à 30 fps.
- **Garder l'audio renvoyé par H3 sur les plans parlés** ; narration ElevenLabs sur les scènes motion ; ne jamais doubler tout le film d'une seconde piste. Caler les graphiques sur les timings **mesurés sur la vidéo renvoyée**, pas sur ceux du TTS ; ne jamais décaler l'audio pour rattraper un graphique.
- Génération payante : `--dry-run` d'abord, échantillon court avant un film long, `--max-video-seconds` plafonne des **secondes**, pas des dollars ; jamais de nouvelle tentative payante silencieuse. Reprise par la même commande et le même dossier ; plan ou photo modifiés = nouveau dossier.
- Coût constaté dans l'exemple du dépôt (2026-10-25) : un plan de 5 s en 768P = 6 unités à 0,05 $ = 0,30 $, hors ElevenLabs.
- `verification.json` compare texte demandé et texte transcrit ; il ne certifie ni la ressemblance de la voix ni le lip-sync.

## Patterns / Code
```js
// visuals.mjs : dessin déterministe, temps local à la scène
export function draw(ctx, scene, time, { width, height, fps }) {
  const w = scene.words.find((x) => x.text === "choose");   // ancre mesurée
  const t = time - (w.start - 6 / fps);                     // 6 frames d'avance
  if (t > 0) card(ctx, "Choisir", Math.min(1, t / 0.3));
}
```
Pas de réseau, pas d'aléatoire, pas d'horloge murale dans `draw`.

## Pièges à éviter
- Overlay sur le visage : vérifier des frames composites en début, milieu et fin de plan.
- Couper à chaque nom commun : suivre l'argument (comparaison, processus, liste qui grandit).
- Vidéo HDR de téléphone : exporter en SDR avant d'extraire les portraits.
- Données privées : `runs/`, `inputs/`, `.env`, `voice.json` hors de git ; supprimer en local ne supprime pas la voix ni l'upload chez le fournisseur.
- **Consentement** : ne cloner que sa propre voix ou celle d'une personne qui l'a autorisé ; la skill l'exige et la vérification ElevenLabs peut bloquer la synthèse.
- **Recoupement et contradiction** : même problème que [[Motion B-roll]] et [[B-roll - Cutaways motion sur une vidéo face caméra]], mais partis pris opposés : Barty-Bart impose « une seule forme qui morphe » et un plan validé par interview ; iArt laisse trois traitements libres et insiste sur les surfaces claires. L'avance de ~6 frames du visuel sur le mot n'est pas dans les notes Barty-Bart : à retenir pour les deux moteurs. Livraison alpha conforme à [[Remotion - Overlay transparent pour monteur]].

## Liens
[[Motion B-roll]] · [[Motion B-roll - API du moteur]] · [[B-roll - Cutaways motion sur une vidéo face caméra]] · [[Moteur HTML seek(t) (Playwright + FFmpeg)]] · [[Sous-titres mot à mot (pipeline WhisperX)]] · [[Rythme et sync audio]] · [[iArt - Habillage - Lower thirds]] · [[iArt - TikTok - Captions mot à mot]] · [[iArt Motion Skills - index]]

## 💎 À retenir
Sur un enregistrement : ne jamais toucher à l'image source, alterner A/B/C sans laisser l'orateur seul plus de ~8 s, visuel en avance de ~6 frames sauf fait clé (sur le mot) et chute (retenue). Pour un talking head généré : peu de plans parlés (2-11 s chacun), audio du modèle vidéo conservé, timings re-mesurés, dry-run avant toute dépense.
