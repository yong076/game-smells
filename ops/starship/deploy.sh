#!/usr/bin/env bash
# Game Smells static site deploy script for Trappist Starship (dry-run by default).
# Usage:
#   ops/starship/deploy.sh                          # dry-run: prints exact release plan
#   ops/starship/deploy.sh --apply [--port 8148]    # requires explicit owner approval
#   ops/starship/deploy.sh --rollback --apply       # flip current -> previous
set -euo pipefail

APP_NAME="game-smells"
STARSHIP_HOST="${STARSHIP_HOST:-starship}"
PORT="${PORT:-8148}"
HOSTNAME_PUBLIC="${HOSTNAME_PUBLIC:-gamesmells.trappist.app}"
APPLY=false
ROLLBACK=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --apply) APPLY=true; shift ;;
    --rollback) ROLLBACK=true; shift ;;
    --port) PORT="$2"; shift 2 ;;
    --host) HOSTNAME_PUBLIC="$2"; shift 2 ;;
    *) echo "Unknown arg: $1" >&2; exit 2 ;;
  esac
done

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
SHA="$(git -C "$ROOT_DIR" rev-parse --short HEAD 2>/dev/null || echo "dev")"
VER="$(date +%y.%V.1)-${SHA}"
REMOTE_BASE="/srv/${APP_NAME}"
RELEASE_DIR="${REMOTE_BASE}/releases/${VER}"

echo "=== Starship Deploy Plan (${APP_NAME}) ==="
echo "  Mode:          $([[ "$APPLY" == true ]] && echo "APPLY (LIVE)" || echo "DRY-RUN (safe)")"
echo "  Action:        $([[ "$ROLLBACK" == true ]] && echo "ROLLBACK" || echo "DEPLOY ${VER}")"
echo "  Target host:   ${STARSHIP_HOST}"
echo "  Release path:  ${RELEASE_DIR}"
echo "  Nginx port:    127.0.0.1:${PORT}"
echo "  Live URLs:     https://danielkim.app/game-smells/ (and https://${HOSTNAME_PUBLIC} once CF tunnel ingress added)"
echo "  Rollback cmd:  ops/starship/deploy.sh --rollback --apply"

if [[ "$APPLY" != true ]]; then
  echo ""
  echo "[DRY-RUN] No remote changes made. Pass --apply only after explicit owner approval."
  exit 0
fi

if [[ "$ROLLBACK" == true ]]; then
  ssh "$STARSHIP_HOST" "
    set -euo pipefail
    [[ -L ${REMOTE_BASE}/previous ]] || { echo 'No previous symlink'; exit 1; }
    PREV=\$(readlink -f ${REMOTE_BASE}/previous)
    ln -sfn \"\$PREV\" ${REMOTE_BASE}/current
    sudo nginx -t && sudo systemctl reload nginx
    curl -fsS http://127.0.0.1:${PORT}/ >/dev/null
    echo \"Rolled back current -> \$PREV\"
  "
  exit 0
fi

if [[ -n "$(git -C "$ROOT_DIR" status --porcelain)" ]]; then
  echo "Refusing --apply on a dirty git tree." >&2
  exit 1
fi

echo "Building site/dist..."
(cd "$ROOT_DIR/site" && pnpm run build)

echo "Preparing ${RELEASE_DIR} on ${STARSHIP_HOST}..."
ssh "$STARSHIP_HOST" "
  set -euo pipefail
  sudo mkdir -p ${REMOTE_BASE}/releases
  sudo chown -R yong076:yong076 ${REMOTE_BASE}
  sudo chmod 755 ${REMOTE_BASE} ${REMOTE_BASE}/releases
  mkdir -p ${RELEASE_DIR}
"

rsync -az --delete "${ROOT_DIR}/site/dist/" "${STARSHIP_HOST}:${RELEASE_DIR}/"

ssh "$STARSHIP_HOST" "
  set -euo pipefail
  chmod -R a+rX ${RELEASE_DIR}
  if [[ -L ${REMOTE_BASE}/current ]]; then
    ln -sfn \"\$(readlink -f ${REMOTE_BASE}/current)\" ${REMOTE_BASE}/previous
  fi
  ln -sfn ${RELEASE_DIR} ${REMOTE_BASE}/current
  sudo nginx -t && sudo systemctl reload nginx
  curl -fsS http://127.0.0.1:${PORT}/ >/dev/null
  echo \"Live on http://127.0.0.1:${PORT} -> ${RELEASE_DIR}\"
"
