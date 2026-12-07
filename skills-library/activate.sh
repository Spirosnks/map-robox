#!/usr/bin/env bash
# Usage: bash skills-library/activate.sh skills-library/<source>/.../<skill-folder>
set -euo pipefail
src="${1:?dossier de la skill (contenant SKILL.md)}"
[ -f "$src/SKILL.md" ] || { echo "Pas de SKILL.md dans $src"; exit 1; }
root="$(cd "$(dirname "$0")/.." && pwd)"
name="$(basename "$src")"
mkdir -p "$root/.claude/skills"
rm -rf "$root/.claude/skills/$name"
cp -r "$src" "$root/.claude/skills/$name"
echo "Skill activée : .claude/skills/$name (redémarrer la session Claude Code)"
