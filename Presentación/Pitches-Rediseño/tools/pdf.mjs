// PDF fiable: espera a que reveal arme la vista de impresión antes de imprimir.
// Uso: node tools/pdf.mjs V1-Carla   (requiere http://localhost:8765 o usa file://)
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const N = process.argv[2];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import fs from 'node:fs';
const rel = fs.existsSync(path.join(root, N, 'index.html')) ? `${N}/` : `${N}.html`;
const http = await fetch(`http://localhost:8765/${rel}`).then((r) => r.ok).catch(() => false);
const url = http ? `http://localhost:8765/${rel}?print-pdf` : `file://${root}/${rel}${rel.endsWith('/') ? 'index.html' : ''}?print-pdf`;
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await page.waitForFunction(() => document.querySelectorAll('.pdf-page').length > 1, { timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 1500));
const pages = await page.evaluate(() => document.querySelectorAll('.pdf-page').length);
await page.pdf({ path: path.join(root, 'pdf', `${N}.pdf`), width: '1600px', height: '900px', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`${N}: ${pages} páginas (${url.startsWith('http') ? 'http' : 'file'})`);
