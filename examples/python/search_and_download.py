#!/usr/bin/env python3
"""
Zero-dependency BerryAE REST API v1 example (Python 3.8+).

Usage:
  python3 examples/python/search_and_download.py --search-only
  BERRYAE_API_KEY="berryae_live_..." python3 examples/python/search_and_download.py
"""

import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE_URL = os.environ.get("BERRYAE_BASE_URL", "https://berryae.com").rstrip("/")
API_KEY = os.environ.get("BERRYAE_API_KEY", "").strip()
SEARCH_ONLY = "--search-only" in sys.argv


def main() -> None:
    params = urllib.parse.urlencode(
        {
            "q": "gold",
            "search_mode": os.environ.get("BERRYAE_SEARCH_MODE", "hybrid"),
            "locale": "en",
            "aspect_ratio": "9:16",
            "resolution": "1080p",
            "limit": "3",
        }
    )
    headers = {"User-Agent": "berryae-docs-python-example/1.0"}
    if API_KEY:
        headers["Authorization"] = f"Bearer {API_KEY}"

    search_req = urllib.request.Request(f"{BASE_URL}/api/v1/videos?{params}", headers=headers)
    with urllib.request.urlopen(search_req, timeout=15) as resp:
        search_data = json.loads(resp.read().decode("utf-8"))
        print(
            f"[search] status={resp.status} mode={search_data.get('search_mode_used', 'hybrid')} total={search_data['total']} returned={len(search_data['videos'])}"
        )

    videos = search_data.get("videos") or []
    if not videos:
        print("No matching videos found.")
        return

    first = videos[0]
    print(
        "[first clip]",
        json.dumps(
            {
                "id": first["id"],
                "title": first["title"],
                "resolution": first.get("resolution"),
                "aspect_ratio": first.get("aspect_ratio"),
                "category_1": first.get("category_1"),
                "ai_context_summary": first["ai_context_summary"][:140] + "...",
            }
        ),
    )

    if SEARCH_ONLY:
        return

    dl_headers = {
        "Content-Type": "application/json",
        "User-Agent": "berryae-docs-python-example/1.0",
    }
    if API_KEY:
        dl_headers["Authorization"] = f"Bearer {API_KEY}"
    else:
        print("No BERRYAE_API_KEY set; verifying clean 401 response on POST /api/v1/download...")

    body = json.dumps({"video_id": first["id"], "format": "both"}).encode("utf-8")
    dl_req = urllib.request.Request(
        f"{BASE_URL}/api/v1/download", data=body, headers=dl_headers, method="POST"
    )

    try:
        with urllib.request.urlopen(dl_req, timeout=15) as resp:
            dl_data = json.loads(resp.read().decode("utf-8"))
            print(
                "[download] HTTP 200",
                json.dumps(
                    {
                        "video_id": dl_data.get("video_id"),
                        "canonical_stem": dl_data.get("canonical_stem"),
                        "reused_lease": dl_data.get("reused_lease"),
                        "expires_in_seconds": dl_data.get("expires_in_seconds"),
                        "remaining_credits": dl_data.get("remaining_credits"),
                        "has_mp4_url": bool(dl_data.get("mp4_url")),
                        "has_json_url": bool(dl_data.get("json_url")),
                        "sidecar_schema": (dl_data.get("sidecar_metadata") or {}).get(
                            "schema_version"
                        ),
                    }
                ),
            )
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        print(f"[download] HTTP {exc.code} {err_body}")
        if API_KEY:
            sys.exit(1)


if __name__ == "__main__":
    main()
