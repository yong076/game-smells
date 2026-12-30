#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_SRC="$SCRIPT_DIR/skills/game-smells"

install_to() {
  local dest="$1"
  mkdir -p "$(dirname "$dest")"
  rm -rf "$dest"
  cp -R "$SKILL_SRC" "$dest"
  echo "  installed -> $dest"
}

echo "Installing game-smells skill from $SKILL_SRC"

if [[ "${1:-}" == "--all" || -z "${1:-}" ]]; then
  [[ -d "$HOME/.claude" ]] && install_to "$HOME/.claude/skills/game-smells"
  [[ -d "$HOME/.agents" || -d "$HOME/.codex" ]] && install_to "$HOME/.agents/skills/game-smells"
  [[ -d "$HOME/.gemini" ]] && install_to "$HOME/.gemini/skills/game-smells"
  [[ -d "$HOME/.cursor" ]] && install_to "$HOME/.cursor/skills/game-smells"
else
  install_to "$1/game-smells"
fi

echo "Done. Verify with:"
echo "  node \"$SKILL_SRC/scripts/audit-game.mjs\" --self-test"
