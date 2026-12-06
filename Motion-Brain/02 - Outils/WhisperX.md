---
type: outil
source: m-bain/whisperX
url: https://github.com/m-bain/whisperX
licence: BSD-2-Clause (modèle de diarization pyannote community-1 : CC-BY-4.0, accès HF requis)
tags: [motion, audio, transcription, sous-titres, captions, whisper, diarization, timestamps, python]
---
# WhisperX

> Transcription automatique (Whisper via faster-whisper, batché ~70× temps réel) **+ alignement forcé wav2vec2 → timestamps précis au mot** (+ diarization optionnelle : qui parle). La brique de base des **sous-titres animés mot par mot** (style reels/TikTok, karaoké, kinetic typography).

Version lue : **3.8.7rc1**.

## Quand l'utiliser
- Captions dynamiques mot à mot (highlight du mot prononcé, pop-in, couleur par locuteur).
- Kinetic typography calée sur une voix off ; coupes sur les silences ; montage d'interviews.
- Générer SRT/VTT propres pour livrables.
- **Pas** pour : la musique (→ [[librosa]]), les paroles chantées (alignement médiocre — complément).

## Règles clés

### Pipeline en 3 étapes
1. **Transcription** batchée (VAD pyannote par défaut ou silero → segments ≤ `chunk_size` 30 s). Timestamps Whisper au niveau segment, imprécis de plusieurs secondes.
2. **Alignement forcé** avec un modèle phonémique wav2vec2 spécifique à la langue → `start`/`end`/`score` par **mot** (et par caractère si demandé).
3. **Diarization** (pyannote `speaker-diarization-community-1`) puis `assign_word_speakers` → clé `speaker` (`SPEAKER_00`, …) sur segments et mots.

### Modèles d'alignement par défaut
`en` → `WAV2VEC2_ASR_BASE_960H`, **`fr` → `VOXPOPULI_ASR_BASE_10K_FR`** (torchaudio), aussi de/es/it ; nombreuses autres langues via Hugging Face (`DEFAULT_ALIGN_MODELS_HF`). Langue absente → trouver un modèle phonémique HF et tester.

### CLI (défauts du code)
| Option | Défaut | Rôle |
|---|---|---|
| `--model` | `small` | `large-v2`/`large-v3` pour la précision |
| `--language` | auto | **forcer `fr`** évite une mauvaise détection |
| `--batch_size` | 8 | baisser si VRAM insuffisante |
| `--compute_type` | `default` (fp16 GPU, fp32 CPU) | `int8` sur CPU/Mac |
| `--output_format` / `-f` | `all` | `srt`, `vtt`, `txt`, `tsv`, `json`, `aud` |
| `--highlight_words` | False | souligne (`<u>`) le mot courant dans SRT/VTT |
| `--max_line_width`, `--max_line_count` | — | découpe des lignes de sous-titres |
| `--segment_resolution` | `sentence` | ou `chunk` |
| `--interpolate_method` | `nearest` | timestamps des mots non alignés (`linear`, `ignore`) |
| `--return_char_alignments` | off | timestamps par caractère (typewriter) |
| `--vad_method` | `pyannote` | ou `silero` ; `--vad_onset 0.5`, `--vad_offset 0.363` |
| `--diarize`, `--min_speakers`, `--max_speakers`, `--hf_token` | — | diarization |
| `--hotwords "Remotion, GSAP"` | — | aide sur les termes rares |
| `--suppress_numerals` | off | écrit les nombres en lettres → alignables |
| `--condition_on_previous_text` | False | (réduit les hallucinations) |
| `--interleaved_context` | off | contexte entre batchs (2026) : meilleure ponctuation/noms propres |

```bash
whisperx voix.wav --model large-v3 --language fr -f json -o out/
whisperx voix.wav --model large-v3 --language fr --diarize --min_speakers 2 --max_speakers 2 --hf_token $HF_TOKEN
whisperx voix.wav --compute_type int8 --device cpu --language fr   # CPU / Mac
```

### Format JSON de sortie (`schema.py`)
```json
{
  "segments": [
    {
      "start": 0.52, "end": 3.10, "text": " Bonjour à tous.",
      "speaker": "SPEAKER_00",
      "words": [
        {"word": "Bonjour", "start": 0.52, "end": 0.91, "score": 0.87, "speaker": "SPEAKER_00"},
        {"word": "à",       "start": 0.95, "end": 1.02, "score": 0.74, "speaker": "SPEAKER_00"},
        {"word": "tous.",   "start": 1.05, "end": 1.48, "score": 0.91, "speaker": "SPEAKER_00"}
      ]
    }
  ],
  "word_segments": [ /* tous les mots à plat */ ],
  "language": "fr"
}
```
Temps en **secondes** (float). `score` = confiance d'alignement 0–1. `speaker` seulement si diarization. `chars` si `--return_char_alignments`.

## Patterns / Code

### Python
```python
import whisperx
from whisperx.diarize import DiarizationPipeline

device = "cuda"                      # "cpu" + compute_type="int8" sinon
audio = whisperx.load_audio("voix.wav")
model = whisperx.load_model("large-v3", device, compute_type="float16", language="fr")
result = model.transcribe(audio, batch_size=16)

model_a, meta = whisperx.load_align_model(language_code=result["language"], device=device)
result = whisperx.align(result["segments"], model_a, meta, audio, device,
                        return_char_alignments=False)

# optionnel : diarization
diar = DiarizationPipeline(token=HF_TOKEN, device=device)
result = whisperx.assign_word_speakers(diar(audio, min_speakers=1, max_speakers=2), result)
```
`language=` est accepté par `load_model` **et** par `transcribe` (vérifié dans `asr.py`) ; `transcribe(..., interleaved_context=True)` active le contexte inter-batchs.

### Mots → frames vidéo (robuste aux mots sans timing)
```python
FPS = 30
words = [w for seg in result["segments"] for w in seg["words"]]
# combler les mots non alignés (nombres, symboles) par interpolation voisine
for i, w in enumerate(words):
    if "start" not in w:
        prev_end = words[i-1].get("end", 0) if i else 0
        nxt = next((x["start"] for x in words[i+1:] if "start" in x), prev_end + 0.3)
        w["start"], w["end"] = prev_end, nxt
cues = [{"text": w["word"], "from": round(w["start"]*FPS), "to": round(w["end"]*FPS),
         "speaker": w.get("speaker")} for w in words]
```
Suite (groupement en lignes, styles d'animation, export ASS/Remotion) : [[Sous-titres mot à mot (pipeline WhisperX)]].

## Pièges à éviter
- **Mots sans `start`/`end`** : tout token dont les caractères sont absents du dictionnaire du modèle (`2014.`, `£13.60`, `%`, emojis) n'est pas aligné → **clé absente**, pas `null`. Toujours tester `"start" in w`. Remède : `--suppress_numerals` ou interpolation.
- Diarization : nécessite un token HF **et** l'acceptation des conditions du modèle pyannote ; « loin d'être parfaite » (README) ; parole superposée mal gérée.
- VRAM : `large-v2` < 8 Go avec `beam_size=5` ; sinon `--batch_size 4`, `--compute_type int8`, modèle plus petit. Libérer entre étapes (`del model; gc.collect(); torch.cuda.empty_cache()`).
- Sans `--language`, la détection sur les 30 premières secondes peut se tromper (intro musicale) → forcer la langue.
- Sortie `.ass` retirée en v3 → générer l'ASS soi-même depuis le JSON.
- `end` d'un mot ≠ début du suivant : il y a des micro-silences ; pour des captions « collées », étendre `end` jusqu'au `start` suivant si l'écart < ~0,25 s (complément).
- Accélérer l'alignement : `pip install "whisperx[fast]"` (Numba, 30–100×).

## Liens
- Principes : [[Typographie animée]], [[Rythme et sync audio]], [[Timing et durées]]
- Outils : [[Remotion]], [[After Effects]], [[FFmpeg]], [[librosa]], [[Manim]]
- Workflows : [[Sous-titres mot à mot (pipeline WhisperX)]], [[Pipeline - Audio vers vidéo synchronisée]]
- Source : [[m-bain-whisperX]]

## 💎 À retenir
- `whisperx voix.wav --model large-v3 --language fr -f json` → `segments[].words[] = {word, start, end, score[, speaker]}` en secondes.
- Le français est aligné par défaut avec `VOXPOPULI_ASR_BASE_10K_FR`.
- Toujours gérer les mots **sans timing** (nombres/symboles).
- Diarization = `--diarize` + token HF ; utile pour colorer les captions par locuteur, mais à relire.
- Frame vidéo d'un mot = `round(start × fps)`.
