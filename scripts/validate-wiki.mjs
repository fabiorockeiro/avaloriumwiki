#!/usr/bin/env node
/**
 * Validação de integridade da wiki (roda em `npm run check`).
 *
 * - Toda referência local (src/href/url()/image) em HTML, CSS e JS aponta para um arquivo existente.
 * - Cada página do assets/js/data/pages.js existe e tem imagem válida.
 * - Cada página .html na raiz tem <title> e está listada no pages.js (ou é uma página utilitária).
 * - CSS gerado tem blocos equilibrados.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadPages, root } from './lib/wiki-data.mjs';
import { legacyRedirects } from '../src/config/site.mjs';

const UTILITY_PAGES = new Set(['index.html', 'search.html', '404.html', ...Object.keys(legacyRedirects)]);

const list = (dir, ext) => {
    const abs = path.join(root, dir);
    if (!fs.existsSync(abs)) return [];
    return fs.readdirSync(abs).filter((file) => file.endsWith(ext)).sort().map((file) => path.posix.join(dir, file));
};

const htmlFiles = list('.', '.html').map((file) => file.replace(/^\.\//, ''));
const checkedFiles = [
    ...htmlFiles,
    'assets/css/wiki.css',
    ...list('assets/css/pages', '.css'),
    'assets/js/wiki.js',
    'assets/js/data/pages.js',
    ...list('assets/js/pages', '.js'),
];

const errors = [];
const warnings = [];

for (const file of checkedFiles) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    const isCss = file.endsWith('.css');
    const references = [
        ...source.matchAll(/(?:src|href)=["']([^"'#?]+)["']/gi),
        ...source.matchAll(/(?:image|background)"?\s*:\s*["']([^"']+\.(?:png|gif|jpe?g|webp|svg))["']/gi),
        ...(isCss ? source.matchAll(/url\(["']?([^"')?#]+)["']?\)/gi) : []),
    ].map((entry) => entry[1]);

    for (const reference of references) {
        if (/^(?:https?:|mailto:|data:|\/\/)/i.test(reference) || reference.includes('${') || reference.includes("' +")) continue;
        const decoded = decodeURIComponent(reference).replaceAll('&amp;', '&');
        const target = isCss
            ? path.resolve(path.dirname(path.join(root, file)), decoded)
            : path.resolve(root, decoded);
        if (!fs.existsSync(target)) errors.push(`${file} -> ${decoded}`);
    }
}

// pages.js
const { all, byUrl } = loadPages();
for (const page of all) {
    if (!fs.existsSync(path.join(root, page.url))) errors.push(`pages.js: página inexistente ${page.url}`);
    if (!page.image || !fs.existsSync(path.join(root, page.image))) errors.push(`pages.js: imagem inexistente em ${page.url} (${page.image})`);
    if (!page.description) warnings.push(`pages.js: ${page.url} sem description`);
}

// páginas HTML
const unlisted = [];
for (const file of htmlFiles) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    if (!/<title>[^<]+<\/title>/.test(source)) errors.push(`${file}: sem <title>`);
    if (!UTILITY_PAGES.has(file) && !byUrl.has(file)) unlisted.push(file);
    const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    const duplicated = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    if (duplicated.length) warnings.push(`${file}: ids duplicados (${duplicated.join(', ')})`);
}

if (unlisted.length) warnings.push(`${unlisted.length} página(s) fora do pages.js (sem menu e sem busca): ${unlisted.join(', ')}`);

// CSS gerado
const css = fs.readFileSync(path.join(root, 'assets/css/wiki.css'), 'utf8');
const openBlocks = (css.match(/\{/g) || []).length;
const closeBlocks = (css.match(/\}/g) || []).length;
if (openBlocks !== closeBlocks) errors.push(`CSS desequilibrado: ${openBlocks} "{" e ${closeBlocks} "}"`);

if (warnings.length) console.warn(`Avisos (${warnings.length}):\n  ${warnings.join('\n  ')}`);
if (errors.length) {
    console.error(`Falha de integridade (${errors.length}):\n  ${errors.join('\n  ')}`);
    process.exit(1);
}
console.log(`Wiki validada: ${htmlFiles.length} páginas HTML, ${all.length} no pages.js, referências locais íntegras.`);
