// Leitura dos dados da wiki para os scripts Node (build, mídia e validação).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const root = path.resolve(import.meta.dirname, '..', '..');

export const pageSlug = (url) => url.replace(/\.html$/, '');

/** Carrega assets/js/data/pages.js exatamente como o navegador o executa. */
export function loadPages() {
    const source = fs.readFileSync(path.join(root, 'assets/js/data/pages.js'), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(source, sandbox, { filename: 'pages.js' });
    const { sections } = sandbox.window.AVALORIUM_WIKI;
    const all = [];
    const byUrl = new Map();
    for (const section of sections) {
        const entries = section.overview ? [section.overview, ...section.pages] : section.pages;
        for (const page of entries) {
            const entry = { ...page, section };
            all.push(entry);
            byUrl.set(page.url, entry);
        }
    }
    return { sections, all, byUrl };
}

/** Caminho da miniatura otimizada da página, ou o ícone original quando ele já é leve. */
export function thumbFor(page) {
    const thumb = `assets/media/thumbs/${pageSlug(page.url)}.webp`;
    return fs.existsSync(path.join(root, thumb)) ? thumb : page.image;
}

export function htmlPages() {
    return fs.readdirSync(root).filter((file) => file.endsWith('.html')).sort();
}
