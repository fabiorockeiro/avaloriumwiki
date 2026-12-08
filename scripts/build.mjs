// Build da wiki: gera os arquivos publicados a partir de src/.
//
//   npm run build            atualiza CSS, JS e o layout de todas as páginas
//   npm run build -- --check só verifica se está tudo em dia (falha se algo precisar de build)
//
// O que é gerado:
//   assets/css/wiki.css   ← src/styles/*.css (em ordem alfabética)
//   assets/js/wiki.js     ← src/scripts/*.js (em ordem alfabética, num único escopo)
//   *.html (raiz)         ← blocos entre <!-- build:nome --> e <!-- /build:nome -->
//
// Tudo fora dos marcadores pertence à página e nunca é alterado pelo build.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { icons } from '../src/config/icons.mjs';
import * as layout from '../src/templates/layout.mjs';
import { htmlPages, loadPages, root, thumbFor } from './lib/wiki-data.mjs';

const checkOnly = process.argv.includes('--check');
const outputs = new Map();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const hash = (content) => crypto.createHash('sha1').update(content).digest('hex').slice(0, 10);

function concatDir(dir, extension) {
    return fs.readdirSync(path.join(root, dir))
        .filter((file) => file.endsWith(extension))
        .sort()
        .map((file) => `/* ---- ${dir}/${file} ---- */\n${read(`${dir}/${file}`).trim()}\n`)
        .join('\n');
}

// 1. CSS --------------------------------------------------------------------
const css = `/* ARQUIVO GERADO por scripts/build.mjs a partir de src/styles/. Não edite: altere os módulos e rode npm run build. */\n\n${concatDir('src/styles', '.css')}`;
outputs.set('assets/css/wiki.css', css);

// 2. JavaScript --------------------------------------------------------------
const data = loadPages();
const thumbMap = Object.fromEntries(data.all
    .map((page) => [page.url, thumbFor(page)])
    .filter(([url, thumb]) => thumb !== data.byUrl.get(url).image));
const js = `/* ARQUIVO GERADO por scripts/build.mjs a partir de src/scripts/. Não edite: altere os módulos e rode npm run build. */
(function () {
'use strict';

const ICON_DATA = ${JSON.stringify(icons)};
const THUMBS = ${JSON.stringify(thumbMap)};

${concatDir('src/scripts', '.js')}
})();
`;
outputs.set('assets/js/wiki.js', js);

// 3. Páginas -----------------------------------------------------------------
const versions = {
    css: hash(css),
    js: hash(js),
    pages: hash(read('assets/js/data/pages.js')),
    changelog: hash(read('assets/js/discord-changelog.js')),
};
const thumbs = new Map();
const thumb = (page) => {
    if (!thumbs.has(page.url)) thumbs.set(page.url, thumbFor(page));
    return thumbs.get(page.url);
};

const renderers = {
    head: layout.head,
    header: layout.header,
    breadcrumbs: layout.breadcrumbs,
    footer: layout.footer,
    home: layout.homeSections,
};

const problems = [];
for (const file of htmlPages()) {
    const source = read(file);
    if (!source.includes('<!-- build:')) {
        problems.push(`${file}: sem marcadores de build (a página não recebe cabeçalho/rodapé atualizados)`);
        continue;
    }
    const entry = data.byUrl.get(file);
    const fullTitle = source.match(/<title>([^<]*)<\/title>/)?.[1].trim() || 'Avalorium OT Wiki';
    const ctx = {
        file,
        page: entry,
        section: entry?.section,
        sections: data.sections,
        shortTitle: fullTitle.replace(/\s*\|.*$/, ''),
        ogTitle: fullTitle,
        description: source.match(/<meta name="description" content="([^"]*)"/)?.[1] || '',
        ogImage: source.match(/<meta name="build:og-image" content="([^"]*)"/)?.[1],
        versions,
        thumb,
        year: new Date().getFullYear(),
    };

    const result = source.replace(/<!-- build:([a-z-]+) -->[\s\S]*?<!-- \/build:\1 -->/g, (match, name) => {
        const render = renderers[name];
        if (!render) {
            problems.push(`${file}: bloco desconhecido "${name}"`);
            return match;
        }
        return `<!-- build:${name} -->${render(ctx).replace(/\s+$/, '')}\n<!-- /build:${name} -->`;
    });
    outputs.set(file, result);
}

// 4. Escrita ou verificação --------------------------------------------------
const stale = [];
for (const [file, content] of outputs) {
    const target = path.join(root, file);
    const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : null;
    if (current === content) continue;
    stale.push(file);
    if (!checkOnly) fs.writeFileSync(target, content);
}

problems.forEach((problem) => console.warn(`aviso: ${problem}`));

if (checkOnly) {
    if (stale.length) {
        console.error(`Build desatualizado em ${stale.length} arquivo(s): ${stale.slice(0, 8).join(', ')}${stale.length > 8 ? '…' : ''}\nRode: npm run build`);
        process.exit(1);
    }
    console.log('Build em dia.');
} else {
    console.log(stale.length ? `Build concluído: ${stale.length} arquivo(s) atualizado(s).` : 'Build concluído: nada mudou.');
}
