// Modal acik halde screenshot icin
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire('file:///C:/Users/tekno/Desktop/dijital%20optik/');
const puppeteer = require('puppeteer');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2] || 'http://localhost:3007';
const label = process.argv[3] || 'dialog';
const evalScript = process.argv[4] || 'document.getElementById("eventDialog").showModal()';

const outDir = path.join(__dirname, 'temporary screenshots');
fs.mkdirSync(outDir, { recursive: true });

let n = 1;
fs.readdirSync(outDir).filter(f => f.startsWith('screenshot-')).forEach(f => {
  const m = f.match(/^screenshot-(\d+)/);
  if (m) n = Math.max(n, Number(m[1]) + 1);
});

const outPath = path.join(outDir, `screenshot-${n}-${label}.png`);

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));
  await page.evaluate(evalScript);
  const extraWait = Number(process.argv[5] || 1000);
  await new Promise(r => setTimeout(r, extraWait));
  await page.screenshot({ path: outPath, fullPage: false });
  console.log(`OK ${outPath}`);
} finally {
  await browser.close();
}
