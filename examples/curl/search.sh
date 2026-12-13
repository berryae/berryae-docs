#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BERRYAE_BASE_URL:-https://berryae.com}"
QUERY="${1:-gold}"
LIMIT="${2:-5}"

# Optional: set BERRYAE_API_KEY="berryae_live_..." to include is_downloaded flags
AUTH_ARGS=()
if [[ -n "${BERRYAE_API_KEY:-}" ]]; then
  AUTH_ARGS=(-H "Authorization: Bearer ${BERRYAE_API_KEY}")
fi

curl -fsSL "${AUTH_ARGS[@]}" \
  "${BASE_URL}/api/v1/videos?q=${QUERY}&aspect_ratio=9:16&resolution=1080p&limit=${LIMIT}"
echo
