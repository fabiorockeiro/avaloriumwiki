// Templates compartilhados por todas as páginas. O build (scripts/build.mjs) insere o resultado
// entre os marcadores <!-- build:nome --> e <!-- /build:nome --> de cada arquivo .html.
import { svgIcon } from '../config/icons.mjs';
import { links, site, socials } from '../config/site.mjs';

const esc = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const sectionIcon = { systems: 'systems', info: 'info', hunt: 'hunt', code: 'code' };
const external = 'target="_blank" rel="noopener"';

// ---------------------------------------------------------------------------
// <head>
// ---------------------------------------------------------------------------
export function head(ctx) {
    const url = new URL(ctx.file === 'index.html' ? '' : ctx.file, site.baseUrl).href;
    const image = new URL(ctx.ogImage || site.ogImage, site.baseUrl).href;
    return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="dark">
    <meta name="theme-color" content="${site.themeColor}">
    <link rel="canonical" href="${url}">
    <link rel="icon" href="assets/media/brand/favicon.png" type="image/png">
    <link rel="apple-touch-icon" href="assets/media/brand/apple-touch-icon.png">
    <meta property="og:type" content="${ctx.file === 'index.html' ? 'website' : 'article'}">
    <meta property="og:site_name" content="${esc(site.name)}">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:title" content="${esc(ctx.ogTitle)}">
    <meta property="og:description" content="${esc(ctx.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${image}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${ctx.file === 'index.html' ? 'Cinzel+Decorative:wght@900&family=' : ''}Cinzel:wght@500;700;900&family=Inter:wght@400;500;600;700;800&display=swap">
    <link rel="stylesheet" href="assets/css/wiki.css?v=${ctx.versions.css}">
    <script type="speculationrules">{"prefetch":[{"where":{"selector_matches":"a[href$='.html']:not([target])"},"eagerness":"moderate"}]}</script>
    `;
}

// ---------------------------------------------------------------------------
// Cabeçalho, navegação principal e drawer mobile
// ---------------------------------------------------------------------------
function navLink(page, ctx, { showMeta = false } = {}) {
    const current = page.url === ctx.file;
    const meta = showMeta && page.meta ? `<small>${esc(page.meta)}</small>` : '';
    const badge = page.badge ? `<em class="nav-badge">${esc(page.badge)}</em>` : '';
    return `<a class="nav-link${current ? ' is-current' : ''}" href="${page.url}"${current ? ' aria-current="page"' : ''}>`
        + `<img src="${ctx.thumb(page)}" alt="" width="34" height="34" loading="lazy" decoding="async">`
        + `<span><strong>${esc(page.title)}${badge}</strong>${meta}</span></a>`;
}

function navGroup(section, ctx) {
    const pages = section.pages;
    const current = ctx.section?.id === section.id;
    const id = `nav-panel-${section.id}`;
    const isHunts = section.id === 'hunts';
    const list = pages.map((page) => navLink(page, ctx, { showMeta: isHunts })).join('');
    const overview = section.overview
        ? `<a class="nav-panel-overview" href="${section.overview.url}">Ver visão geral ${svgIcon('arrowRight')}</a>`
        : '';
    return `
            <div class="nav-group${current ? ' is-current' : ''}" data-nav-group>
                <button class="nav-trigger" type="button" aria-expanded="false" aria-controls="${id}">
                    ${svgIcon(sectionIcon[section.icon])}<span>${esc(section.title)}</span>${svgIcon('chevronDown', { className: 'nav-chevron' })}
                </button>
                <div class="nav-panel nav-panel--${section.id}" id="${id}">
                    <div class="nav-panel-head">
                        <strong>${esc(section.title)}</strong>
                        <p>${esc(section.description)}</p>
                        ${overview}
                    </div>
                    <div class="nav-panel-links">${list}</div>
                </div>
            </div>`;
}

function socialLinks(className) {
    return socials.map((social) => `<a class="${className}" href="${social.url}" ${external} aria-label="${social.label}" data-tooltip="${social.label}">${svgIcon(social.id)}</a>`).join('');
}

export function header(ctx) {
    const groups = ctx.sections.filter((section) => section.id !== 'scripts');
    const scripts = ctx.sections.find((section) => section.id === 'scripts');
    const scriptsPage = scripts?.pages[0];
    const scriptsCurrent = scriptsPage && scriptsPage.url === ctx.file;

    const drawerSections = ctx.sections.map((section) => {
        const entries = section.overview ? [section.overview, ...section.pages] : section.pages;
        const open = ctx.section ? ctx.section.id === section.id : section.id === 'sistemas';
        return `
            <details class="drawer-section"${open ? ' open' : ''}>
                <summary>${svgIcon(sectionIcon[section.icon])}<span>${esc(section.title)}</span><small>${entries.length}</small>${svgIcon('chevronDown', { className: 'drawer-chevron' })}</summary>
                <div class="drawer-links">${entries.map((page) => navLink(page, ctx, { showMeta: section.id === 'hunts' })).join('')}</div>
            </details>`;
    }).join('');

    return `
<a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
<header class="site-header" data-site-header>
    <div class="site-header-bar">
        <button class="header-icon-btn header-menu-btn" type="button" data-drawer-open aria-controls="site-drawer" aria-expanded="false" aria-label="Abrir menu">${svgIcon('menu')}</button>
        <a class="site-brand" href="index.html" aria-label="${esc(site.name)}: página inicial">
            <img src="assets/media/brand/avalorium-logo.webp" alt="" width="188" height="45" fetchpriority="high">
        </a>
        <form class="header-search" action="search.html" method="get" role="search">
            ${svgIcon('search')}
            <input type="search" name="q" placeholder="Buscar sistemas, itens ou comandos…" aria-label="Buscar na wiki" autocomplete="off" spellcheck="false" data-palette-trigger>
            <kbd class="header-search-kbd" aria-hidden="true"><span>Ctrl</span><span>K</span></kbd>
        </form>
        <div class="header-status" data-online-count data-status="loading" title="Jogadores online agora">
            <span class="status-dot" aria-hidden="true"></span>
            <strong>--</strong><span class="header-status-label">online</span>
        </div>
        <nav class="header-socials" aria-label="Comunidade">${socialLinks('header-social')}</nav>
        <div class="header-ctas">
            <a class="btn btn-ghost" href="${links.download}" ${external}>${svgIcon('download')}<span>Download</span></a>
            <a class="btn btn-gold" href="${links.donate}" ${external}>${svgIcon('gem')}<span>Doar</span></a>
        </div>
        <div class="header-mobile-actions">
            <button class="header-icon-btn" type="button" data-palette-open aria-label="Buscar na wiki">${svgIcon('search')}</button>
            <button class="header-icon-btn header-changelog-btn" type="button" data-changelog-open aria-controls="changelog-widget" aria-expanded="false" aria-label="Abrir atualizações">${svgIcon('sparkle')}<span class="unread-dot" hidden></span></button>
        </div>
    </div>
    <nav class="site-nav" aria-label="Navegação principal">
        <div class="site-nav-inner">${groups.map((section) => navGroup(section, ctx)).join('')}
            ${scriptsPage ? `<a class="nav-direct${scriptsCurrent ? ' is-current' : ''}" href="${scriptsPage.url}"${scriptsCurrent ? ' aria-current="page"' : ''}><img src="${ctx.thumb(scriptsPage)}" alt="" width="22" height="22"><span>${esc(scriptsPage.title)}</span></a>` : ''}
            <button class="nav-direct nav-changelog" type="button" data-changelog-open aria-controls="changelog-widget" aria-expanded="false">${svgIcon('sparkle')}<span>Atualizações</span><span class="unread-dot" hidden></span></button>
        </div>
    </nav>
</header>
<div class="drawer-backdrop" data-drawer-close hidden></div>
<aside class="site-drawer" id="site-drawer" data-drawer aria-label="Menu da wiki" aria-hidden="true" inert>
    <div class="drawer-head">
        <a class="site-brand" href="index.html" aria-label="${esc(site.name)}: página inicial"><img src="assets/media/brand/avalorium-logo.webp" alt="" width="150" height="36" loading="lazy"></a>
        <button class="header-icon-btn" type="button" data-drawer-close aria-label="Fechar menu">${svgIcon('close')}</button>
    </div>
    <button class="drawer-search" type="button" data-palette-open>${svgIcon('search')}<span>Buscar na wiki…</span></button>
    <nav class="drawer-nav" aria-label="Seções da wiki">${drawerSections}
    </nav>
    <div class="drawer-ctas">
        <a class="btn btn-gold" href="${links.createAccount}" ${external}>${svgIcon('userPlus')}<span>Criar conta</span></a>
        <a class="btn btn-ghost" href="${links.download}" ${external}>${svgIcon('download')}<span>Download</span></a>
        <a class="btn btn-ghost" href="${links.donate}" ${external}>${svgIcon('gem')}<span>Doar</span></a>
    </div>
    <nav class="drawer-socials" aria-label="Comunidade">${socialLinks('header-social')}</nav>
</aside>
<div class="wiki-shell">`;
}

// ---------------------------------------------------------------------------
// Breadcrumbs gerados a partir de assets/js/data/pages.js
// ---------------------------------------------------------------------------
export function breadcrumbs(ctx) {
    const items = ['<li><a href="index.html">Início</a></li>'];
    if (ctx.section) {
        const target = ctx.section.overview && ctx.section.overview.url !== ctx.file
            ? ctx.section.overview.url
            : `index.html#${ctx.section.id}`;
        items.push(`<li><a href="${target}">${esc(ctx.section.title)}</a></li>`);
    }
    items.push(`<li aria-current="page">${esc(ctx.page?.title || ctx.shortTitle)}</li>`);
    return `<nav class="breadcrumbs" aria-label="Você está aqui"><ol>${items.join('')}</ol></nav>`;
}

// ---------------------------------------------------------------------------
// Rodapé: paginação da seção, links institucionais e scripts globais
// ---------------------------------------------------------------------------
function pager(ctx) {
    if (!ctx.page || !ctx.section) return '';
    const list = ctx.section.overview ? [ctx.section.overview, ...ctx.section.pages] : ctx.section.pages;
    if (list.length < 2) return '';
    const index = list.findIndex((page) => page.url === ctx.file);
    if (index < 0) return '';
    const prev = list[index - 1];
    const next = list[index + 1];
    const card = (page, direction) => page ? `
            <a class="pager-link pager-link--${direction}" href="${page.url}" rel="${direction}">
                ${direction === 'prev' ? svgIcon('chevronLeft', { className: 'ui-icon pager-arrow' }) : ''}
                <img src="${ctx.thumb(page)}" alt="" width="40" height="40" loading="lazy" decoding="async">
                <span><small>${direction === 'prev' ? 'Anterior' : 'Próximo'} em ${esc(ctx.section.title)}</small><strong>${esc(page.title)}</strong></span>
                ${direction === 'next' ? svgIcon('chevronRight', { className: 'ui-icon pager-arrow' }) : ''}
            </a>` : '<span class="pager-spacer" aria-hidden="true"></span>';
    return `
    <nav class="page-pager" aria-label="Continue lendo">${card(prev, 'prev')}${card(next, 'next')}
    </nav>`;
}

export function footer(ctx) {
    const year = ctx.year;
    const explore = ctx.sections.map((section) => {
        const href = section.overview ? section.overview.url : section.id === 'scripts' ? section.pages[0].url : `index.html#${section.id}`;
        return `<li><a href="${href}">${esc(section.title)}</a></li>`;
    }).join('');
    const popular = ctx.sections[0].pages.slice(0, 5).map((page) => `<li><a href="${page.url}">${esc(page.title)}</a></li>`).join('');
    return `${pager(ctx)}
</div>
<footer class="site-footer">
    <div class="site-footer-inner">
        <div class="footer-brand">
            <a class="site-brand" href="index.html" aria-label="${esc(site.name)}: página inicial"><img src="assets/media/brand/avalorium-logo.webp" alt="" width="168" height="41" loading="lazy"></a>
            <p>Sistemas, hunts e equipamentos do Avalorium OT explicados em detalhes, do primeiro login ao end game.</p>
            <nav class="footer-socials" aria-label="Comunidade">${socialLinks('header-social')}</nav>
        </div>
        <nav class="footer-col" aria-labelledby="footer-explore"><h2 id="footer-explore">Explorar</h2><ul>${explore}<li><a href="search.html">Buscar na wiki</a></li></ul></nav>
        <nav class="footer-col" aria-labelledby="footer-popular"><h2 id="footer-popular">Sistemas</h2><ul>${popular}</ul></nav>
        <nav class="footer-col" aria-labelledby="footer-server"><h2 id="footer-server">Servidor</h2><ul>
            <li><a href="${links.createAccount}" ${external}>Criar conta</a></li>
            <li><a href="${links.download}" ${external}>Baixar o client</a></li>
            <li><a href="${links.donate}" ${external}>Apoiar o servidor</a></li>
            <li><a href="${links.website}" ${external}>Site oficial</a></li>
        </ul></nav>
    </div>
    <div class="footer-bottom">
        <span>&copy; ${year} Avalorium OT. Todos os direitos reservados.</span>
        <span>Design por <strong>${esc(site.credit)}</strong></span>
        <button class="footer-top" type="button" data-scroll-top>Voltar ao topo ${svgIcon('arrowUp')}</button>
    </div>
</footer>
<script src="assets/js/data/pages.js?v=${ctx.versions.pages}"></script>
<script src="assets/js/discord-changelog.js?v=${ctx.versions.changelog}"></script>
<script src="assets/js/wiki.js?v=${ctx.versions.js}"></script>`;
}

// ---------------------------------------------------------------------------
// Home: seções por categoria geradas a partir dos dados das páginas
// ---------------------------------------------------------------------------
export function homeSections(ctx) {
    const [systems, ...others] = ctx.sections;
    const tile = (page) => `
            <a class="system-tile" href="${page.url}">
                <span class="system-tile-art"><img src="${ctx.thumb(page)}" alt="" width="96" height="96" loading="lazy" decoding="async"></span>
                <span class="system-tile-copy">
                    <strong>${esc(page.title)}</strong>
                    <small>${esc(page.summary || page.description)}</small>
                </span>
                ${page.badge ? `<em class="tile-badge">${esc(page.badge)}</em>` : ''}
            </a>`;
    const searchTile = `
            <button class="system-tile system-tile--search" type="button" data-palette-open>
                <span class="system-tile-art">${svgIcon('search')}</span>
                <span class="system-tile-copy">
                    <strong>Procurando algo?</strong>
                    <small>Busque qualquer sistema, hunt ou comando <kbd data-kbd-mod>Ctrl</kbd><kbd>K</kbd></small>
                </span>
            </button>`;
    const row = (page) => `
            <a class="guide-row" href="${page.url}">
                <img src="${ctx.thumb(page)}" alt="" width="52" height="52" loading="lazy" decoding="async">
                <span><strong>${esc(page.title)}</strong><small>${esc(page.meta || page.summary || page.description)}</small></span>
                ${svgIcon('chevronRight')}
            </a>`;
    const quickLinks = [
        { href: links.createAccount, icon: 'userPlus', title: 'Criar conta', text: 'Comece sua jornada no Avalorium' },
        { href: links.download, icon: 'download', title: 'Baixar o client', text: 'Client oficial atualizado' },
        { href: socials.find((s) => s.id === 'discord')?.url, icon: 'discord', title: 'Comunidade no Discord', text: 'Changelog, suporte e eventos' },
        { href: links.donate, icon: 'gem', title: 'Apoiar o servidor', text: 'Doações e pacotes da Store' },
    ].filter((l) => l.href);
    const linkRow = (l) => `
            <a class="guide-row guide-row--link" href="${l.href}" ${external}>
                <span class="guide-row-icon">${svgIcon(l.icon)}</span>
                <span><strong>${esc(l.title)}</strong><small>${esc(l.text)}</small></span>
                ${svgIcon('external')}
            </a>`;
    const head = (section, count) => `
            <header class="home-section-head">
                <span class="home-section-icon">${svgIcon(sectionIcon[section.icon])}</span>
                <div><h2>${esc(section.title)}</h2><p>${esc(section.description)}</p></div>
                <span class="home-section-count">${count} ${count === 1 ? 'guia' : 'guias'}</span>
            </header>`;

    const systemsBlock = `
        <section class="home-section" id="${systems.id}" aria-labelledby="${systems.id}-title">
            ${head(systems, systems.pages.length).replace('<h2>', `<h2 id="${systems.id}-title">`)}
            <div class="system-grid">${systems.pages.map(tile).join('')}${searchTile}
            </div>
        </section>`;

    const columns = others.map((section, index) => {
        const entries = section.overview ? [section.overview, ...section.pages] : section.pages;
        const isLast = index === others.length - 1;
        // A última coluna (Scripts) é curta: completa com atalhos do servidor.
        const extra = isLast ? `
            <h3 class="guide-list-title">Atalhos do servidor</h3>
            <div class="guide-list">${quickLinks.map(linkRow).join('')}
            </div>` : '';
        return `
        <section class="home-section home-section--list" id="${section.id}" aria-labelledby="${section.id}-title">
            ${head(section, entries.length).replace('<h2>', `<h2 id="${section.id}-title">`)}
            <div class="guide-list">${entries.map(row).join('')}
            </div>${extra}
        </section>`;
    }).join('');

    return `${systemsBlock}
        <div class="home-columns">${columns}
        </div>`;
}
