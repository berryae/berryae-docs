# BerryAE Developer Documentation & Examples

Official public documentation, OpenAPI 3.1 specification, agent skill instructions (`SKILL.md`), deterministic automation map (`berryae.automation-map.v1`), and runnable integration examples for **[BerryAE](https://berryae.com)** — AI-native commercial microstock video infrastructure.

- **Web Developer Reference:** https://berryae.com/docs
- **Official MCP Server (`@berryae/mcp` · `io.github.berryae/mcp`):** https://www.npmjs.com/package/@berryae/mcp · https://github.com/berryae/berryae-mcp
- **Official CLI (`@berryae/cli`):** https://www.npmjs.com/package/@berryae/cli · https://github.com/berryae/berryae-cli
- **Agent Skill File (`SKILL.md`):** https://berryae.com/SKILL.md
- **Machine-Readable Index (`llms.txt`):** https://berryae.com/llms.txt
- **OpenAPI 3.1 Spec:** https://berryae.com/openapi.yaml
- **Automation Selector Map:** https://berryae.com/automation-map.json
- **Generate API Key:** https://berryae.com/account#api-keys

---

## Why AI Agents & Pipelines Use BerryAE (4 Token-Efficiency Guarantees)

1. **Zero Vision/VLM Token Burn:** Save both video-generation compute and AI token spend — every `.mp4` ships with a structured Twin `.JSON` sidecar (`berryae.sidecar.v1`) containing `ai_context_summary`, 5-level taxonomy, keywords, camera movement, lighting style, and technical specs so agents understand every clip completely without spending multimodal Vision tokens.
2. **Zero Brittle Site Automation or Scraping:** Full upfront machine-readable docs (`/SKILL.md`, `/llms.txt`, `/openapi.yaml`, `/automation-map.json`) eliminate fragile DOM crawling and wasted navigation tokens.
3. **Zero Extra API Surcharge (Fair-Use Included):** Full programmatic REST API v1 access is included across all paid Annual Passes under shared fair-use limits (300 new unique videos/24h, 650/72h) with zero separate API add-on fees.
4. **Ultra-Specific Micro-Taxonomy (30 Zero-Overlap Easy Categories & 180+ Micro-Categories):** 30 strictly disjoint Easy Categories (1-to-1 across 74 canonical `category_1` slugs) plus granular 5-level categories (`category_1`..`category_5`) let humans and AI agents verify immediately whether the exact visual niche exists, making automation fast and deterministic.

---

## Why BerryAE vs. Alternatives

| Alternative | Typical Workflow Friction | BerryAE Advantage |
|---|---|---|
| **Local GPU Video Generation** | Expensive GPU capex, complex environment setup, workstation lockup during renders, uncertain re-renders, and constant model/quantization churn. | Live-preview and download ready first-party clips (`720p`, `1080p` & growing `4K`) with 0 setup and 0 render wait. |
| **Generative Video APIs** | Pay-per-generation/per-second billing escalates across failed runs, hours of doc/parameter tuning, commercial uncertainty, and runaway billing risk if an API key leaks. | Fixed one-time annual pass (`$3.99–$8.99/yr`), preview before spending a credit, and capped-quota `REST API v1` with zero runaway charges. |
| **Subscription AI Video Web Tools** | Recurring monthly fees, slow queues, peak-hour caps or hidden fair-use walls on "unlimited" plans, first-frame prep, and server bottlenecks at scale. | One-time 365-day pass, published fair-use limits, instant delivery with zero render queues, and 0-credit re-downloads on unlocked clips. |
| **Subscription Stock Video Platforms** | Expiring unused monthly cycles, strict bans on browser/workflow automation, and download APIs typically gated behind expensive B2B contracts. | Credits stay valid all year, `REST API v1` included across paid passes, 0 `VLM` token burn via `berryae.sidecar.v1`, and permitted automation via `SKILL.md`, `OpenAPI 3.1`, and `berryae.automation-map.v1`. |

Full 7-language comparison matrix, brand-safety curation details, and FAQ: [https://berryae.com/why-us](https://berryae.com/why-us)

---

## Authentication

Generate personal API keys (`berryae_live_...`) at [https://berryae.com/account#api-keys](https://berryae.com/account#api-keys).

- **Standard Header:** `Authorization: Bearer berryae_live_YOUR_API_KEY`
- **`GET /api/v1/videos`:** Publicly browsable without authentication. Pass `Authorization: Bearer ...` (or `x-api-key`) to receive `is_downloaded` flags and filter via `download_status` / `exclude_downloaded`.
- **`POST /api/v1/download`:** Requires `Authorization: Bearer ...` (`x-api-key` is not accepted on download).
- **`GET /api/v1/sidecar`:** Authenticated strictly via the 60-second HMAC signature returned in `json_url` from `POST /api/v1/download`.

---

## REST API v1 Endpoint Summary

| Method & Path | Auth | Summary |
|---|---|---|
| `GET /api/v1/videos` | Optional | Search & filter live clips with default multilingual **hybrid AI semantic + keyword search** (`q`, `search_mode=hybrid\|keyword`, `locale`, `category`, `resolution=720p\|1080p\|4k`, `aspect_ratio=9:16\|16:9`, `free_only` / `tier=free`, `download_status`, `exclude_downloaded`, `limit`, `offset`). Understands mood, lighting, camera motion, and 100+ languages; fair-use semantic limits never return HTTP 429 and fall back silently to `search_mode_used: "keyword_fallback"`. Relevance-ranked for hybrid `q` queries, newest first otherwise. Returns `search_mode_used`, `category_1..category_5`, and inline `ai_context_summary`. |
| `POST /api/v1/download` | Bearer Required | Body `{ "video_id": "<uuid>", "format": "both" \| "mp4" \| "json" }` (default `"both"`). Returns 60-second signed `mp4_url`, 60-second signed dynamic `json_url`, inline `sidecar_metadata` (`berryae.sidecar.v1`), `reused_lease`, and `remaining_credits`. |
| `GET /api/v1/sidecar` | Signed URL | Query `id`, `exp`, `sig` from `json_url`. Returns fresh `berryae.sidecar.v1` JSON (`Cache-Control: private, no-store`). |

---

## Credit, Re-Download, Fair-Use & Refund Rules

- **1 Unique Paid Video = 1 Credit:** First `mp4` or `both` download of a paid clip deducts 1 credit and unlocks that clip for your 365-day Annual Pass.
- **0-Credit Re-Downloads:** Re-downloading an already-unlocked paid clip deducts **0 credits** (`reused_lease: true`), does not count toward daily/72h new-video caps, and allows up to **3/24h** and **20/year** per unlocked clip.
- **Shared Fair-Use Caps:** Up to **300** new unique paid clips/24h and **650**/72h (temporarily **100**/24h and **250**/72h during a 7-day QoS throttle).
- **14-Day Zero-Download Refund Window:** Initiating any first post-purchase paid download (`mp4`, `json`, or `both`) starts digital delivery and ends the 14-day change-of-mind refund window. Free Tier sample clips never deduct paid credits and never affect refund eligibility.

---

## Error Codes

| HTTP | `error_code` | Endpoint | Meaning |
|---|---|---|---|
| `400` | `MISSING_VIDEO_ID` | `POST /api/v1/download` | Missing `video_id` in JSON body. |
| `401` | `MISSING_API_KEY`, `INVALID_API_KEY`, `UNAUTHORIZED` | `/videos`, `/download` | Missing/invalid Bearer key, or unauthenticated download-status filter. |
| `401` | `MISSING_SIGNATURE`, `INVALID_SIGNATURE` | `GET /api/v1/sidecar` | Missing or malformed signed URL parameters. |
| `403` | `PRO_SUBSCRIPTION_REQUIRED`, `FREE_VIDEO_ALREADY_DOWNLOADED`, `ANNUAL_CREDITS_EXHAUSTED`, `ACCOUNT_RESTRICTED`, `COLLECTION_INACTIVE` | `POST /api/v1/download` | Plan entitlement, credit exhaustion, free-tier repeat, or collection pause. |
| `403` | `INVALID_SIGNATURE`, `EXPIRED_SIGNATURE` | `GET /api/v1/sidecar` | Invalid HMAC signature or 60s link expired. |
| `404` | `VIDEO_NOT_FOUND` | `/download`, `/sidecar` | Video ID not found or inactive. |
| `429` | `DAILY_QUOTA_EXCEEDED`, `ROLLING_72H_QUOTA_EXCEEDED`, `CDN_503_THROTTLED`, `DAILY_VIDEO_REPEAT_LIMIT_3`, `YEARLY_VIDEO_REPEAT_LIMIT_20` | `POST /api/v1/download` | Rolling fair-use quota, temporary QoS throttle, or per-video repeat limit. |
| `500` | `INTERNAL_ERROR` | All | Unexpected server error. |

---

## Quickstart Examples

### Official MCP Server (`@berryae/mcp` — Registry ID: `io.github.berryae/mcp`)
```bash
# Claude Code one-liner (Node.js >= 20, local stdio transport)
claude mcp add berryae -- npx -y @berryae/mcp

# Or with your personal API key for downloads & quota checks
claude mcp add berryae -e BERRYAE_API_KEY="berryae_live_..." -- npx -y @berryae/mcp
```
Works with Claude Desktop, Claude Code, Cursor, VS Code, and Windsurf (5 tools: `berryae_categories`, `berryae_search`, `berryae_inspect`, `berryae_whoami`, `berryae_download`). Full setup snippets & source: [berryae.com/docs#mcp](https://berryae.com/docs#mcp) · [npmjs.com/package/@berryae/mcp](https://www.npmjs.com/package/@berryae/mcp) · [github.com/berryae/berryae-mcp](https://github.com/berryae/berryae-mcp)

### Official CLI (`@berryae/cli` — Node.js 18.18+, zero runtime dependencies)
```bash
# Run zero-install via npx (or install globally: npm install -g @berryae/cli)
npx @berryae/cli categories --json
npx @berryae/cli search "marble" --easy marble-pedestals --aspect 9:16 --limit 5 --json

# Pipe search IDs into atomic MP4 + berryae.sidecar.v1 JSON downloads (requires BERRYAE_API_KEY)
BERRYAE_API_KEY="berryae_live_..." npx @berryae/cli search "gold liquid" --aspect 9:16 --exclude-downloaded --limit 5 --ids-only \
  | BERRYAE_API_KEY="berryae_live_..." npx @berryae/cli download --out ./clips --format both
```
Full CLI docs & source: [npmjs.com/package/@berryae/cli](https://www.npmjs.com/package/@berryae/cli) · [github.com/berryae/berryae-cli](https://github.com/berryae/berryae-cli)

### cURL
```bash
# Public catalog search (no API key required)
bash examples/curl/search.sh

# Authenticated download (requires BERRYAE_API_KEY)
BERRYAE_API_KEY="berryae_live_..." bash examples/curl/download.sh "<VIDEO_UUID>" both
```

### Node.js (18+, zero dependencies)
```bash
# Public search-only smoke test
node examples/node/search_and_download.mjs --search-only

# Search + request signed MP4/JSON URLs
BERRYAE_API_KEY="berryae_live_..." node examples/node/search_and_download.mjs
```

### Python (3.8+, zero dependencies)
```bash
# Public search-only smoke test
python3 examples/python/search_and_download.py --search-only

# Search + request signed MP4/JSON URLs
BERRYAE_API_KEY="berryae_live_..." python3 examples/python/search_and_download.py
```

### Playwright (Web Automation Map)
See [`examples/playwright/catalog_automation.mjs`](examples/playwright/catalog_automation.mjs) and [`schemas/automation-map.v1.json`](schemas/automation-map.v1.json).

---

## Repository Layout

- `SKILL.md` — Synced live from `https://berryae.com/SKILL.md`
- `llms.txt` — Synced live from `https://berryae.com/llms.txt`
- `openapi.yaml` — OpenAPI 3.1 specification synced live from `https://berryae.com/openapi.yaml`
- `schemas/automation-map.v1.json` — Verified DOM selector map synced live from `https://berryae.com/automation-map.json`
- `schemas/sidecar.v1.sample.json` — Sample `berryae.sidecar.v1` Twin `.JSON` metadata file
- `examples/` — Runnable cURL, Node.js, Python, and Playwright examples

---

## License

Code examples and documentation in this repository are MIT licensed (see [`LICENSE`](LICENSE)). BerryAE video assets and Twin `.JSON` catalog metadata remain governed by the BerryAE Terms of Service & Commercial EULA at https://berryae.com/terms.
