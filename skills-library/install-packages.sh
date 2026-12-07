#!/usr/bin/env bash
# Installe les bibliothèques de la liste dans le dossier courant (projet Node) et l'environnement Python.
set -euo pipefail
npm i remotion @remotion/cli @remotion/transitions @remotion/fonts @remotion/media @remotion/three @remotion/lottie \
      gsap @gsap/react motion three @react-three/fiber @react-three/drei @react-three/rapier @react-three/postprocessing \
      three.quarks lottie-web react react-dom
pip install manim librosa
pip install whisperx || echo "whisperx : installation à refaire avec accès à PyTorch / Hugging Face"
command -v ffmpeg >/dev/null || echo "FFmpeg absent : apt-get install -y ffmpeg (Linux) / brew install ffmpeg (Mac)"
