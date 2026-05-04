// Puppeteer screenshot helper
// Kullanim: node screenshot.mjs <url> [label]
// Cikti:    ./temporary screenshots/screenshot-N[-label].png
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire('file:///C:/Users/tekno/Desktop/dijital%20optik/');
const puppeteer = require('puppeteer');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url   = process.argv[2] || 'http://localhost:3007';
const label = process.argv[3] || '';
const wait  = Number(process.argv[4] || 1500);

const outDir = path.join(__dirname, 'temporary screenshots');
fs.mkdirSync(outDir, { recursive: true });

let n = 1;
const existing = fs.readdirSync(outDir).filter(f => f.startsWith('screenshot-'));
existing.forEach(f => {
  const m = f.match(/^screenshot-(\d+)/);
  if (m) n = Math.max(n, Number(m[1]) + 1);
});

const filename = label
  ? `screenshot-${n}-${label}.png`
  : `screenshot-${n}.png`;
const outPath = path.join(outDir, filename);

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, wait));

  for (let i = 5; i < process.argv.length; i++) {
    const sel = process.argv[i];
    try {
      await page.click(sel);
      await new Promise(r => setTimeout(r, 1500));
    } catch (e) {
      console.warn(`click basarisiz (${sel}):`, e.message);
    }
  }

  await page.screenshot({ path: outPath, fullPage: false });
  console.log(`OK ${outPath}`);
} finally {
  await browser.close();
}
