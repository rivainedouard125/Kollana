import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { faqPageJsonLd, professionalServiceJsonLd } from '../src/seo.js';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');

function replaceJsonLd(html, id, data) {
  const script = `<script type="application/ld+json" id="${id}">${JSON.stringify(data)}</script>`;
  const pattern = new RegExp(`<script type="application/ld\\+json" id="${id}">[\\s\\S]*?<\\/script>`);
  if (!pattern.test(html)) {
    throw new Error(`JSON-LD block #${id} introuvable dans dist/index.html`);
  }
  return html.replace(pattern, script);
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = render();

if (!appHtml.includes('La Cantina') || !appHtml.includes('Pixie Phone') || !appHtml.includes('Foire Aux Questions')) {
  throw new Error('Le HTML pré-rendu ne contient pas le contenu attendu.');
}

let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
html = replaceJsonLd(html, 'kollana-business-jsonld', professionalServiceJsonLd);
html = replaceJsonLd(html, 'kollana-faq-jsonld', faqPageJsonLd);

await mkdir(distDir, { recursive: true });
await writeFile(path.join(distDir, 'index.html'), html);

console.log('Prerendered dist/index.html with Kollana content and JSON-LD.');
