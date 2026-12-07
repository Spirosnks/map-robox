---
type: workflow
source: notes originales (tests exécutés sur les scripts du vault)
url: 
licence: notes originales
tags: [workflow, installation, environnement, test, ffmpeg, librosa, manim, remotion, whisperx, linux]
---
# Général - Environnement de test (installation)

> Les commandes d'installation **qui ont réellement marché** pour exécuter les scripts du vault ([[FFmpeg]], [[librosa]], [[Manim]], [[Remotion]]) sur une machine Linux nue, avec les erreurs rencontrées et leur contournement. À suivre avant de lancer une recette marquée « ✅ Testé ».

## Quand l'utiliser
- Monter un poste, un conteneur ou une session d'agent capable de rejouer les workflows du vault.
- Diagnostiquer une installation qui échoue (Manim surtout) ou un rendu Remotion bloqué par le réseau.
- Savoir avec quelles versions les notes ont été vérifiées.

## Règles clés

### Versions vérifiées (2026-12-07)
| Outil | Version | Remarque |
|---|---|---|
| OS | Ubuntu 24.04 LTS, x86-64, 4 cœurs, **sans GPU** | exécution en root |
| FFmpeg / ffprobe | 6.1.1 (paquet Ubuntu) | libx264, libvpx-vp9, prores_ks, libass 0.17.1 présents |
| jq | paquet Ubuntu | requis par `deliver.sh` |
| Python | 3.13 | pip 24.0 |
| librosa | 1.0.1 | + numpy 2.5.3, scipy 1.18.1, numba 0.68.1, soundfile 0.14.0 |
| Manim Community | 0.22.1 | + pycairo 1.29.2, manimpango 0.7.1 (compilés), typst 0.15.2 ; **sans LaTeX** |
| Node / npm | 22 / 10.9 | |
| Remotion | 4.0.548 | React 19.3.1, `chrome-headless-shell` déjà présent sur la machine |
| WhisperX | **non installé** | modèles Hugging Face non téléchargeables dans cet environnement |

### Principes
- Tester **hors du vault** : copier les scripts des notes dans un dossier de travail, ne rien exécuter depuis `Motion-Brain/`.
- Entrées de test synthétiques (aucun asset à télécharger) : `ffmpeg -f lavfi -i testsrc2=…`, `sine=…`, clics à tempo connu générés avec numpy.
- Vérifier par mesure, pas à l'œil : `ffprobe` (codec, pix_fmt, durée, nb de frames), `ebur128` (loudness), lecture de pixels (alpha), planche contact (voir [[Général - Boucle de revue par planches contact]]).

## Patterns / Code

### 1. FFmpeg et utilitaires
```bash
# ffmpeg, ffprobe et jq étaient déjà installés ici ; sinon : apt-get install -y ffmpeg jq (non exécuté)
ffmpeg -version | head -1 ; ffprobe -version | head -1
# entrées de test
ffmpeg -f lavfi -i "testsrc2=s=1280x720:r=30:d=12" -f lavfi -i "sine=f=440:d=12,volume=0.3" \
  -c:v libx264 -pix_fmt yuv420p -c:a aac -ac 2 in.mp4
# séquence PNG avec alpha (disque opaque qui se déplace sur fond transparent)
mkdir -p frames && ffmpeg -f lavfi -i "color=c=black@0:s=640x360:r=30:d=2,format=rgba,geq=r=255:g=80:b=0:a='255*lt(hypot(X-W/2-N*3+90,Y-H/2),80)'" frames/%04d.png
# lire un pixel (R G B A) pour prouver l'alpha
ffmpeg -v error -c:v libvpx-vp9 -i out.webm -frames:v 1 -vf "format=rgba,crop=2:2:10:10" -f rawvideo - | od -An -tu1 | head -1
```

### 2. librosa
```bash
pip install librosa            # wheels binaires, aucune compilation
python3 -c "import librosa; print(librosa.__version__)"
```
Audio de test à 120 BPM (premier clic à 0,5 s) :
```python
import numpy as np, soundfile as sf
sr, dur = 44100, 20
y = 0.02 * np.sin(2 * np.pi * 110 * np.arange(sr * dur) / sr)
for i, bt in enumerate(np.arange(0.5, dur - 0.2, 0.5)):
    n, L = int(bt * sr), int(0.06 * sr)
    y[n:n+L] += (0.9 if i % 4 == 0 else 0.5) * np.exp(-np.arange(L) / (0.01 * sr)) * np.sin(2 * np.pi * 1000 * np.arange(L) / sr)
sf.write("music.wav", y, sr)
```

### 3. Manim Community (l'installation qui demande le plus de soin)
```bash
apt-get update
apt-get install -y libpango1.0-dev libcairo2-dev pkg-config   # + gcc et en-têtes Python (déjà présents ici)
pip install --use-pep517 srt        # contourne l'échec de build de la dépendance « srt »
pip install manim
pip install "manim[typst]"          # optionnel : équations sans LaTeX (MathTypst)
manim --version                     # Manim Community v0.22.1
```
Erreurs rencontrées dans l'ordre, et leur cause :
1. `RequiredDependencyException: pangocairo >= 1.30.0 is required` (build de `manimpango`, pas de wheel pour Python 3.13) → installer `libpango1.0-dev libcairo2-dev pkg-config`.
2. `E: Couldn't find any package … libpango1.0-dev` → lancer `apt-get update` d'abord.
3. `Failed building wheel for srt` / `AttributeError: install_layout` (le `setuptools` système Debian casse l'ancien `setup.py bdist_wheel`) → `pip install --use-pep517 srt`, puis relancer `pip install manim`. (Un `python3 -m venv` propre évite aussi ce problème — non testé ici.)

LaTeX n'a **pas** été installé : `MathTex`, `Tex`, `DecimalNumber`, `Integer` et les axes chiffrés échouent avec `FileNotFoundError: 'latex'` → `Text`, `mob_class=Text` ou `MathTypst` (voir [[Manim]]). Pour LaTeX : `apt-get install texlive texlive-latex-extra` (volumineux, non testé).

### 4. Remotion
Scaffold officiel, **non interactif** avec ces drapeaux :
```bash
npx --yes create-video@latest --yes --blank --no-tailwind explainer && cd explainer
npx remotion add @remotion/media @remotion/transitions @remotion/google-fonts @remotion/effects mediabunny
npx remotion add @remotion/fonts        # polices locales (rendu hors ligne)
```
Installation manuelle équivalente (aucun template) :
```bash
mkdir video && cd video && npm init -y
npm i remotion @remotion/cli @remotion/transitions @remotion/fonts @remotion/media react react-dom
mkdir src    # src/index.ts : registerRoot(Root) ; src/Root.tsx : <Composition …/>
npx remotion render src/index.ts MaCompo out/video.mp4
```
Rendu sur une machine où Remotion ne peut pas télécharger son navigateur : pointer vers un `chrome-headless-shell` existant.
```bash
B="--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
npx remotion render Explainer out/explainer.mp4 --crf=16 --scale=0.25 $B   # brouillon : 900 frames en ~30 s
npx remotion still Explainer out/f400.png --frame=400 $B                    # image de contrôle
npx tsc --noEmit                                                            # vérifie les extraits TSX
node -e "import('remotion').then(r => console.log(r.interpolate(40,[0,20],[0,1])))"   # tester interpolate/spring sans navigateur
```

### 5. WhisperX (non installable ici)
Le script de conversion de [[Sous-titres mot à mot (pipeline WhisperX)]] se teste sans WhisperX avec un faux `out/voix.json` (`{"segments":[{"start":…, "end":…, "words":[{"word":"…","start":…,"end":…,"speaker":"SPEAKER_00"}, {"word":"30"}]}]}` — laisser volontairement des mots sans `start`/`end`). Sur une machine avec accès à Hugging Face : `pip install whisperx` (non testé).

## Pièges à éviter
- `pip install librosa manim` en une seule commande : l'échec de build de Manim annule **aussi** l'installation de librosa → installer séparément.
- Réseau filtré : au rendu, `@remotion/google-fonts` (hôte `fonts.gstatic.com`) et les médias `https://remotion.media/…` échouent → délai de 30 s puis `Timeout … delayRender()`. Utiliser des fichiers locaux (`public/` + `staticFile()`, `@remotion/fonts`). **Ne pas** contourner en désactivant la vérification TLS.
- Pas de GPU : les effets WebGL de Remotion (light leak, transitions shader) sortent absents ou blancs quel que soit `--gl` → non validables sur cette machine (voir [[Remotion - Transitions et overlays]]).
- `ffprobe` n'affiche pas l'alpha d'un WebM VP9 (`yuv420p`) : contrôler le tag `alpha_mode=1` ou décoder avec `-c:v libvpx-vp9` (voir [[FFmpeg]]).
- `pip` en root affiche un avertissement (« Running pip as the 'root' user ») : sans conséquence dans un conteneur jetable, préférer un venv sur un vrai poste.
- Polices : `Inter` était installée sur la machine de test, `Montserrat` non (libass et Pango substituent sans prévenir) → `fc-list | grep -i <police>` avant un rendu.

## Liens
- Outils : [[FFmpeg]], [[librosa]], [[Manim]], [[Remotion]], [[WhisperX]]
- Workflows testés : [[Pipeline - Export final multi-formats avec FFmpeg]], [[Sync animation sur la musique (pipeline librosa)]], [[Pipeline - Audio vers vidéo synchronisée]], [[Pipeline - Explainer mathématique avec Manim]], [[Remotion - Explainer 30s de A à Z]], [[Remotion - Overlay transparent pour monteur]], [[Sous-titres mot à mot (pipeline WhisperX)]]
- Skills testées : [[Remotion - Animations, interpolate et spring]], [[Remotion - Séquences, timing et Track]], [[Remotion - Transitions et overlays]]
- Méthode : [[Général - Rendu déterministe image par image]], [[Général - Boucle de revue par planches contact]]

## 💎 À retenir
- Manim sur Python 3.13 : `apt-get install libpango1.0-dev libcairo2-dev pkg-config` → `pip install --use-pep517 srt` → `pip install manim`.
- Remotion : `create-video@latest --yes --blank --no-tailwind` ne pose aucune question ; `--browser-executable` si le navigateur ne peut pas être téléchargé ; assets et polices **en local** pour un rendu hors ligne.
- librosa : `pip install librosa` suffit.
- Tout se teste avec des entrées synthétiques (lavfi, numpy) et se vérifie à `ffprobe`/lecture de pixels.

> ✅ Testé le 2026-12-07 : Ubuntu 24.04, FFmpeg 6.1.1, Python 3.13, librosa 1.0.1, Manim 0.22.1, Node 22, Remotion 4.0.548 — toutes les commandes d'installation ci-dessus ont été exécutées avec succès dans cet ordre, sauf celles marquées « non testé » (venv, texlive, `pip install whisperx`).
