#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BERRYAE_BASE_URL:-https://berryae.com}"
QUERY="${1:-gold}"
LIMIT="${2:-5}"
# Optional: "hybrid" (default, multilingual AI semantic + keyword) or "keyword"
SEARCH_MODE="${3:-hybrid}"

# Optional: set BERRYAE_API_KEY="berryae_live_..." to include is_downloaded flags
AUTH_ARGS=()
if [[ -n "${BERRYAE_API_KEY:-}" ]]; then
  AUTH_ARGS=(-H "Authorization: Bearer ${BERRYAE_API_KEY}")
fi

curl -fsSL -G "${AUTH_ARGS[@]}" \
  --data-urlencode "q=${QUERY}" \
  --data-urlencode "search_mode=${SEARCH_MODE}" \
  --data-urlencode "aspect_ratio=9:16" \
  --data-urlencode "resolution=1080p" \
  --data-urlencode "limit=${LIMIT}" \
  "${BASE_URL}/api/v1/videos"
echo
