#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BERRYAE_BASE_URL:-https://berryae.com}"
VIDEO_ID="${1:-}"
FORMAT="${2:-both}"

if [[ -z "${VIDEO_ID}" ]]; then
  echo "Usage: BERRYAE_API_KEY=berryae_live_... bash examples/curl/download.sh <VIDEO_UUID> [both|mp4|json]" >&2
  exit 1
fi

AUTH_ARGS=()
if [[ -n "${BERRYAE_API_KEY:-}" ]]; then
  AUTH_ARGS=(-H "Authorization: Bearer ${BERRYAE_API_KEY}")
fi

# Note: POST /api/v1/download requires Authorization: Bearer berryae_live_...
# Without BERRYAE_API_KEY, the API returns HTTP 401 MISSING_API_KEY.
curl -sS -w "\nHTTP_STATUS:%{http_code}\n" -X POST "${BASE_URL}/api/v1/download" \
  "${AUTH_ARGS[@]}" \
  -H "Content-Type: application/json" \
  -d "{\"video_id\":\"${VIDEO_ID}\",\"format\":\"${FORMAT}\"}"
