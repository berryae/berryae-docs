/**
 * Deterministic Playwright automation example matching berryae.automation-map.v1
 * (https://berryae.com/automation-map.json).
 *
 * Note: For production agent pipelines, prefer REST API v1 (/api/v1/videos & /api/v1/download)
 * over browser automation to minimize latency and token usage.
 *
 * Requires: npm install playwright
 */

import { chromium } from 'playwright';

const SITE_URL = (process.env.BERRYAE_BASE_URL || 'https://berryae.com').replace(/\/+$/, '');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // 1. Navigate to homepage and reveal the catalog section
    //    (Alternatively open `${SITE_URL}/?q=liquid+chrome` to jump directly into the catalog)
    await page.goto(SITE_URL, { waitUntil: 'networkidle' });
    await page.locator('[data-agent-id="btn-scroll-to-catalog"]').click();

    // 2. Deterministic multilingual search & live filter pills (720p | 1080p | 4k, 9:16 | 16:9)
    await page.locator('[data-agent-id="catalog-search-input"]').fill('liquid chrome');
    await page.locator('[data-agent-id="btn-catalog-search"]').click();
    await page.locator('[data-agent-id="filter-resolution"] [data-agent-value="1080p"]').click();
    await page.locator('[data-agent-id="filter-aspect-ratio"] [data-agent-value="9:16"]').click();

    // 3. Inspect video cards via deterministic data-video-stem attribute
    const firstCard = page.locator('[data-agent-id="video-card"]').first();
    await firstCard.waitFor({ state: 'visible' });
    const stem = await firstCard.getAttribute('data-video-stem');
    console.log('First matched clip stem:', stem);

    // 4a. Single-clip download note:
    //     [data-agent-id="btn-download-mp4"] and [data-agent-id="btn-download-json"] live inside
    //     the card hover dock (opacity-0 until hover) and inside the Video Detail Modal.
    //     Hover the parent card first (or click the card to open the detail modal) before clicking:
    await firstCard.hover();
    // await firstCard.locator('[data-agent-id="btn-download-json"]').click();

    // 4b. Bulk ZIP download note (requires an authenticated session; otherwise opens auth modal):
    // await page.locator('[data-agent-id="select-video-checkbox"]').first().check();
    // await page.locator('[data-agent-id="btn-bulk-download-json-only"]').click();
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
