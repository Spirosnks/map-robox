#!/usr/bin/env bash
# Récupère les 3 sources non redistribuables dans skills-library/_private/ (usage personnel).
set -euo pipefail
cd "$(dirname "$0")" && mkdir -p _private && cd _private
[ -d mattypark-Motion-graphics-skill ] || git clone --depth 1 https://github.com/mattypark/Motion-graphics-skill mattypark-Motion-graphics-skill
[ -d remotion-dev-skills ] || git clone --depth 1 https://github.com/remotion-dev/skills remotion-dev-skills
if [ ! -d scrolltide-library ]; then
  git clone --depth 1 https://github.com/scrolltide/ai-studio-skill _st
  mv _st/skills/scrolltide-ai-studio/library scrolltide-library && rm -rf _st
fi
[ -d iart-generative-illustration-skills ] || git clone --depth 1 https://github.com/iart-ai/generative-illustration-skills iart-generative-illustration-skills
echo OK
# Aceternity UI (composants gratuits) : retélécharger depuis le registre
if [ ! -d aceternity-ui ]; then
  mkdir -p aceternity-ui/registry
  curl -sL https://ui.aceternity.com/registry.json -o aceternity-ui/registry.json
  python3 - <<'PY'
import json,subprocess
for it in json.load(open('aceternity-ui/registry.json'))['items']:
    n=it['name']; subprocess.run(['curl','-sLf','-o',f'aceternity-ui/registry/{n}.json',f'https://ui.aceternity.com/registry/{n}.json'])
PY
fi
