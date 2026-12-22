#!/usr/bin/env node
/**
 * Zero-dependency BerryAE REST API v1 example (Node.js 18+).
 *
 * Usage:
 *   node examples/node/search_and_download.mjs --search-only
 *   BERRYAE_API_KEY="berryae_live_..." node examples/node/search_and_download.mjs
 */

const BASE_URL = (process.env.BERRYAE_BASE_URL || 'https://berryae.com').replace(/\/+$/, '');
const API_KEY = (process.env.BERRYAE_API_KEY || '').trim();
const SEARCH_ONLY = process.argv.includes('--search-only');

async function main() {
  const searchParams = new URLSearchParams({
    q: 'gold',
    search_mode: process.env.BERRYAE_SEARCH_MODE || 'hybrid', // "hybrid" (default) | "keyword"
    locale: 'en',
    aspect_ratio: '9:16',
    resolution: '1080p',
    limit: '3',
  });

  const searchHeaders = API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {};
  const searchRes = await fetch(`${BASE_URL}/api/v1/videos?${searchParams.toString()}`, {
    headers: searchHeaders,
  });

  if (!searchRes.ok) {
    console.error('Search failed:', searchRes.status, await searchRes.text());
    process.exit(1);
  }

  const searchData = await searchRes.json();
  console.log(
    `[search] status=${searchRes.status} mode=${searchData.search_mode_used || 'hybrid'} total=${searchData.total} returned=${searchData.videos.length}`
  );

  const first = searchData.videos[0];
  if (!first) {
    console.log('No matching videos found.');
    return;
  }

  console.log('[first clip]', {
    id: first.id,
    title: first.title,
    resolution: first.resolution,
    aspect_ratio: first.aspect_ratio,
    category_1: first.category_1,
    ai_context_summary: first.ai_context_summary.slice(0, 140) + '...',
  });

  if (SEARCH_ONLY) {
    return;
  }

  if (!API_KEY) {
    console.log('No BERRYAE_API_KEY set; verifying clean 401 response on POST /api/v1/download...');
  }

  const dlRes = await fetch(`${BASE_URL}/api/v1/download`, {
    method: 'POST',
    headers: {
      ...(API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {}),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      video_id: first.id,
      format: 'both',
    }),
  });

  const dlData = await dlRes.json();
  if (!dlRes.ok) {
    console.log(`[download] HTTP ${dlRes.status}`, dlData);
    process.exit(API_KEY ? 1 : 0);
  }

  console.log('[download] HTTP 200', {
    video_id: dlData.video_id,
    canonical_stem: dlData.canonical_stem,
    reused_lease: dlData.reused_lease,
    expires_in_seconds: dlData.expires_in_seconds,
    remaining_credits: dlData.remaining_credits,
    has_mp4_url: Boolean(dlData.mp4_url),
    has_json_url: Boolean(dlData.json_url),
    sidecar_schema: dlData.sidecar_metadata?.schema_version,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
