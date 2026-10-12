#!/usr/bin/env node
/**
 * Render an icon drawn in this repo to the 512px WebP the site serves.
 *
 * Every other icon comes from its app's own repo. herde had no mark of its
 * own, so its icon is drawn here, in art/herde.svg — edit that, then:
 *
 *   node scripts/icon.mjs art/herde.svg
 *
 * Writes public/media/icons/<name>.webp. Requires a Chromium (set CHROME to
 * override the autodetected one) and cwebp.
 */

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SIZE = 512

const CHROME_CANDIDATES = [
  process.env.CHROME,
  '/Users/css/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean)

const CHROME = CHROME_CANDIDATES.find((p) => existsSync(p))
if (!CHROME) {
  console.error('No Chromium found. Set CHROME=/path/to/chrome and retry.')
  process.exit(1)
}

const src = process.argv[2]
if (!src?.endsWith('.svg')) {
  console.error('usage: node scripts/icon.mjs art/<name>.svg')
  process.exit(1)
}

const out = join(ROOT, 'public/media/icons', `${basename(src, '.svg')}.webp`)
const tmp = mkdtempSync(join(tmpdir(), 'icon-'))
const png = join(tmp, 'icon.png')

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] })
try {
  const page = await browser.newPage()
  await page.setViewport({ width: SIZE, height: SIZE, deviceScaleFactor: 1 })
  // Inline rather than as an <img>, so the SVG is drawn at exactly its own
  // 512 × 512 with nothing between it and the frame.
  await page.setContent(`<!doctype html><style>body{margin:0}svg{display:block}</style>${readFileSync(src, 'utf8')}`)
  await page.screenshot({ path: png, clip: { x: 0, y: 0, width: SIZE, height: SIZE } })
} finally {
  await browser.close()
}

// Square corners: the site rounds the icon itself, as it does every other one.
execFileSync('cwebp', ['-quiet', '-q', '90', png, '-o', out])
rmSync(tmp, { recursive: true })
console.log(`wrote ${out}`)
