/* ARQUIVO GERADO por scripts/build.mjs a partir de src/scripts/. Não edite: altere os módulos e rode npm run build. */
(function () {
'use strict';

const ICON_DATA = {"menu":{"type":"stroke","paths":"<path d=\"M4 6h16M4 12h16M4 18h10\"/>"},"search":{"type":"stroke","paths":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>"},"close":{"type":"stroke","paths":"<path d=\"M18 6 6 18M6 6l12 12\"/>"},"chevronDown":{"type":"stroke","paths":"<path d=\"m6 9 6 6 6-6\"/>"},"chevronRight":{"type":"stroke","paths":"<path d=\"m9 6 6 6-6 6\"/>"},"chevronLeft":{"type":"stroke","paths":"<path d=\"m15 6-6 6 6 6\"/>"},"arrowRight":{"type":"stroke","paths":"<path d=\"M5 12h14\"/><path d=\"m13 6 6 6-6 6\"/>"},"arrowUp":{"type":"stroke","paths":"<path d=\"m18 15-6-6-6 6\"/>"},"external":{"type":"stroke","paths":"<path d=\"M14 4h6v6\"/><path d=\"M20 4 11 13\"/><path d=\"M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>"},"download":{"type":"stroke","paths":"<path d=\"M12 3v12\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M5 21h14\"/>"},"gem":{"type":"stroke","paths":"<path d=\"M6 3h12l4 6-10 12L2 9l4-6Z\"/><path d=\"M2 9h20M12 21 8 9l4-6 4 6-4 12\"/>"},"userPlus":{"type":"stroke","paths":"<circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><path d=\"M19 8v6M16 11h6\"/>"},"systems":{"type":"stroke","paths":"<path d=\"M12 2v6M12 16v6M2 12h6M16 12h6\"/><path d=\"m5 5 4 4M15 15l4 4M19 5l-4 4M9 15l-4 4\"/>"},"info":{"type":"stroke","paths":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/>"},"hunt":{"type":"stroke","paths":"<path d=\"M14.5 17.5 3 6V3h3l11.5 11.5\"/><path d=\"m13 19 6-6M16 16l3 3M19 13l2-2\"/>"},"code":{"type":"stroke","paths":"<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/><path d=\"m13 4-2 16\"/>"},"sparkle":{"type":"fill","paths":"<path d=\"M12 2c.6 4.6 2.9 7.2 8 8-5.1.8-7.4 3.4-8 8-.6-4.6-2.9-7.2-8-8 5.1-.8 7.4-3.4 8-8Z\"/><path d=\"M19 15c.3 2 1.1 3 3 3.5-1.9.5-2.7 1.5-3 3.5-.3-2-1.1-3-3-3.5 1.9-.5 2.7-1.5 3-3.5Z\" opacity=\".6\"/>"},"link":{"type":"stroke","paths":"<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>"},"list":{"type":"stroke","paths":"<path d=\"M9 6h11M9 12h11M9 18h11\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>"},"clock":{"type":"stroke","paths":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>"},"history":{"type":"stroke","paths":"<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l3 2\"/>"},"hash":{"type":"stroke","paths":"<path d=\"M5 9h14M5 15h14M10 3 8 21M16 3l-2 18\"/>"},"file":{"type":"stroke","paths":"<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z\"/><path d=\"M14 3v5h5\"/>"},"enter":{"type":"stroke","paths":"<path d=\"M20 5v7a3 3 0 0 1-3 3H5\"/><path d=\"m9 11-4 4 4 4\"/>"},"copy":{"type":"stroke","paths":"<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/>"},"check":{"type":"stroke","paths":"<path d=\"m5 12 5 5L20 7\"/>"},"alert":{"type":"stroke","paths":"<path d=\"M12 3 2 20h20L12 3Z\"/><path d=\"M12 10v4M12 17h.01\"/>"},"lightbulb":{"type":"stroke","paths":"<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z\"/>"},"discord":{"type":"fill","paths":"<path d=\"M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.37-.44.86-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12l.37-.3a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08.01l.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .04-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.94 2.42-2.16 2.42Z\"/>"},"instagram":{"type":"stroke","paths":"<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"4.5\"/><circle cx=\"12\" cy=\"12\" r=\"3.4\"/><path d=\"M16.8 7.2h.01\"/>"},"youtube":{"type":"stroke","paths":"<path d=\"M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8Z\"/><path d=\"m10 15 5-3-5-3v6Z\"/>"},"whatsapp":{"type":"stroke","paths":"<path d=\"M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2l-4.5 1.3Z\"/><path d=\"M9 8.5c.3 3.4 2.9 6.1 6.5 6.6l1-1.6-2-1-1 .9c-1.2-.5-2.1-1.4-2.6-2.6l.9-1-1-2L9 8.5Z\"/>"}};
const THUMBS = {"sistema-de-craft.html":"assets/media/thumbs/sistema-de-craft.webp","dark-totem-daily.html":"assets/media/thumbs/dark-totem-daily.webp","hireling-enchanter.html":"assets/media/thumbs/hireling-enchanter.webp","castle-war.html":"assets/media/thumbs/castle-war.webp","cadeia.html":"assets/media/thumbs/cadeia.webp","draeven.html":"assets/media/thumbs/draeven.webp","hunts-custom.html":"assets/media/thumbs/hunts-custom.webp","sanctum-of-fire-ice.html":"assets/media/thumbs/sanctum-of-fire-ice.webp","new-elfs-firzen.html":"assets/media/thumbs/new-elfs-firzen.webp","pyramid-of-azhrkhal-three-asuras.html":"assets/media/thumbs/pyramid-of-azhrkhal-three-asuras.webp","void-corruption-depths-outer-void.html":"assets/media/thumbs/void-corruption-depths-outer-void.webp","void-corruption-depths-inner-netherbound.html":"assets/media/thumbs/void-corruption-depths-inner-netherbound.webp","the-fallen-usurpers.html":"assets/media/thumbs/the-fallen-usurpers.webp"};

/* ---- src/scripts/00-core.js ---- */
// Núcleo compartilhado por todos os módulos (executados em ordem, no mesmo escopo).
// ICON_DATA e THUMBS são injetados pelo build.

const WIKI = window.AVALORIUM_WIKI || { sections: [] };
const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopQuery = window.matchMedia('(min-width: 1021px)');

const legacyRedirects = {
    'category-sistemas-do-servidor.html': 'index.html',
    'category-guias-e-utilidades.html': 'comandos-do-servidor.html',
    'category-scripts-zerobot.html': 'fabio-rockeiro-scripts.html',
    'spell-badge-upgrade.html': 'character-upgrades.html',
};

if (legacyRedirects[currentPage]) {
    window.location.replace(legacyRedirects[currentPage] + window.location.hash);
    return;
}

document.documentElement.classList.add('js');
document.body.classList.add(currentPage === 'index.html' ? 'page-home' : 'page-inner');
if (currentPage === 'search.html') document.body.classList.add('page-search');

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function icon(name, className = 'ui-icon') {
    const data = ICON_DATA[name];
    if (!data) return '';
    const paint = data.type === 'fill'
        ? 'fill="currentColor"'
        : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${paint}>${data.paths}</svg>`;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function normalizeText(value) {
    return String(value || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

const store = {
    get(key, fallback = null) {
        try {
            const raw = localStorage.getItem(`avalorium-${key}`);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(`avalorium-${key}`, JSON.stringify(value));
        } catch {
            // Armazenamento bloqueado: a interface continua funcionando sem memória entre visitas.
        }
    },
};

/** Todas as páginas publicadas, com a seção de origem. */
const allPages = WIKI.sections.flatMap((section) => {
    const entries = section.overview ? [section.overview, ...section.pages] : section.pages;
    return entries.map((page) => ({ ...page, section }));
});
const currentEntry = allPages.find((page) => page.url === currentPage);

function thumbFor(page) {
    return THUMBS[page.url] || page.image;
}

function scrollBehavior() {
    return prefersReducedMotion.matches ? 'auto' : 'smooth';
}

/** Mensagem curta no canto da tela (ex.: "Link copiado"). */
const toastRegion = document.createElement('div');
toastRegion.className = 'toast-region';
toastRegion.setAttribute('role', 'status');
toastRegion.setAttribute('aria-live', 'polite');
document.body.append(toastRegion);

function toast(message, iconName = 'check') {
    const item = document.createElement('div');
    item.className = 'toast';
    item.innerHTML = `${icon(iconName)}<span></span>`;
    item.querySelector('span').textContent = message;
    toastRegion.append(item);
    window.setTimeout(() => item.classList.add('is-leaving'), 2400);
    window.setTimeout(() => item.remove(), 2800);
}

/* ---- src/scripts/10-header.js ---- */
// Cabeçalho: estado ao rolar, menus suspensos da navegação e drawer mobile.

const siteHeader = $('[data-site-header]');

function syncHeaderHeight() {
    if (!siteHeader) return;
    document.documentElement.style.setProperty('--header-h', `${Math.round(siteHeader.getBoundingClientRect().height)}px`);
}

/**
 * Esconde o cabeçalho ao rolar para baixo e o traz de volta ao rolar para cima,
 * liberando a altura da tela para o conteúdo (notebooks). Nunca esconde com algo aberto.
 */
function headerBusy() {
    const root = document.documentElement;
    return root.classList.contains('has-overlay')
        || Boolean($('.nav-group.is-open'))
        || Boolean(siteHeader?.querySelector(':focus-visible, input:focus'))
        || $('#changelog-widget')?.hidden === false;
}

if (siteHeader) {
    let ticking = false;
    let lastY = window.scrollY;
    const root = document.documentElement;
    const updateScrolled = () => {
        const y = window.scrollY;
        siteHeader.classList.toggle('is-scrolled', y > 8);
        const delta = y - lastY;
        if (Math.abs(delta) > 6) {
            const hide = delta > 0 && y > siteHeader.offsetHeight + 160 && !headerBusy();
            root.classList.toggle('header-hidden', hide);
            lastY = y;
        }
        if (y < 40) root.classList.remove('header-hidden');
        ticking = false;
    };
    siteHeader.addEventListener('focusin', () => {
        if (siteHeader.querySelector(':focus-visible')) root.classList.remove('header-hidden');
    });
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(updateScrolled);
    }, { passive: true });
    updateScrolled();
    syncHeaderHeight();
    new ResizeObserver(syncHeaderHeight).observe(siteHeader);
}

// Menus suspensos ----------------------------------------------------------------
const navGroups = $$('[data-nav-group]');

function closeNavGroups(except) {
    navGroups.forEach((group) => {
        if (group === except) return;
        group.classList.remove('is-open');
        $('.nav-trigger', group)?.setAttribute('aria-expanded', 'false');
    });
}

navGroups.forEach((group) => {
    const trigger = $('.nav-trigger', group);
    let hoverTimer;

    trigger?.addEventListener('click', () => {
        const open = !group.classList.contains('is-open');
        closeNavGroups(group);
        group.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
    });

    // Abre ao passar o mouse com uma pequena tolerância, sem depender só de :hover.
    group.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse') return;
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(() => {
            closeNavGroups(group);
            group.classList.add('is-open');
            trigger?.setAttribute('aria-expanded', 'true');
        }, 70);
    });
    group.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse') return;
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(() => {
            group.classList.remove('is-open');
            trigger?.setAttribute('aria-expanded', 'false');
        }, 160);
    });
    group.addEventListener('focusout', (event) => {
        if (!group.contains(event.relatedTarget)) {
            group.classList.remove('is-open');
            trigger?.setAttribute('aria-expanded', 'false');
        }
    });
});

document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-nav-group]')) closeNavGroups();
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const open = navGroups.find((group) => group.classList.contains('is-open'));
    if (!open) return;
    closeNavGroups();
    $('.nav-trigger', open)?.focus();
});

// Drawer mobile -------------------------------------------------------------------
const drawer = $('[data-drawer]');
const drawerBackdrop = $('.drawer-backdrop');
let drawerReturnFocus = null;

function setDrawer(open) {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    drawerBackdrop.hidden = !open;
    document.documentElement.classList.toggle('has-overlay', open);
    $$('[data-drawer-open]').forEach((button) => button.setAttribute('aria-expanded', String(open)));
    if (open) {
        drawerReturnFocus = document.activeElement;
        window.requestAnimationFrame(() => $('[data-drawer-close]', drawer)?.focus());
        $('.drawer-links .is-current', drawer)?.scrollIntoView({ block: 'center' });
    } else if (drawerReturnFocus) {
        drawerReturnFocus.focus();
        drawerReturnFocus = null;
    }
}

$$('[data-drawer-open]').forEach((button) => button.addEventListener('click', () => setDrawer(true)));
$$('[data-drawer-close]').forEach((button) => button.addEventListener('click', () => setDrawer(false)));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer?.classList.contains('is-open')) setDrawer(false);
});
desktopQuery.addEventListener('change', (event) => {
    if (event.matches) setDrawer(false);
});

/* ---- src/scripts/20-online-count.js ---- */
// Contador de jogadores online (JSON atualizado pela Action a cada 5 minutos, com cache local).

const ONLINE_CACHE_TTL = 60 * 1000;
const onlineTargets = () => $$('[data-online-count]');

function renderOnlineCount(count, status) {
    onlineTargets().forEach((target) => {
        target.dataset.status = status;
        const value = $('strong', target);
        if (value) value.textContent = count === null ? '--' : new Intl.NumberFormat('pt-BR').format(count);
        if (count !== null) target.title = `${count} jogadores online${status === 'cached' ? ' (atualizando…)' : ''}`;
    });
    document.dispatchEvent(new CustomEvent('avalorium:online', { detail: { count, status } }));
}

function parseOnlineCountFromHtml(html) {
    const match = html.match(/Players\s+Online:\s*(\d+)\s+Players\s+Online/i) || html.match(/(\d+)\s+Players\s+Online/i);
    const count = match ? Number(match[1]) : NaN;
    return Number.isFinite(count) ? count : null;
}

async function fetchOnlineCount() {
    try {
        const version = Math.floor(Date.now() / ONLINE_CACHE_TTL);
        const response = await fetch(`assets/data/online-count.json?v=${version}`, { cache: 'no-store' });
        if (response.ok) {
            const data = await response.json();
            if (Number.isFinite(data.online)) return data.online;
        }
    } catch {
        // Sem o JSON gerado, tenta a página pública do servidor.
    }
    const response = await fetch('https://avaloriumot.com/index.php/online', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const count = parseOnlineCountFromHtml(await response.text());
    if (count === null) throw new Error('Contagem não encontrada');
    return count;
}

async function refreshOnlineCount() {
    if (!onlineTargets().length) return;
    const cached = store.get('online-count');
    const fresh = cached && Number.isFinite(cached.count) && Date.now() - cached.time < ONLINE_CACHE_TTL;
    renderOnlineCount(fresh ? cached.count : null, fresh ? 'cached' : 'loading');
    try {
        const count = await fetchOnlineCount();
        renderOnlineCount(count, 'live');
        store.set('online-count', { count, time: Date.now() });
    } catch {
        renderOnlineCount(fresh ? cached.count : null, fresh ? 'cached' : 'offline');
    }
}

refreshOnlineCount();

/* ---- src/scripts/30-changelog.js ---- */
// Janela de atualizações sincronizada com o canal #atualizações do Discord.
// Não abre sozinha: quando há publicação ainda não vista, os botões mostram um indicador.

const CHANGELOG_CHANNEL = 'https://discord.com/channels/1379133420395036712/1494025735122452630';
const changelog = document.createElement('aside');
changelog.id = 'changelog-widget';
changelog.className = 'changelog-widget';
changelog.hidden = true;
changelog.setAttribute('aria-label', 'Atualizações do Avalorium');
changelog.innerHTML = `
    <div class="changelog-widget-header">
        <span class="changelog-widget-mark" aria-hidden="true">${icon('sparkle')}</span>
        <div class="changelog-widget-heading">
            <strong>Atualizações</strong>
            <small>Direto do canal #atualizações</small>
        </div>
        <button class="changelog-widget-toggle" type="button" aria-label="Fechar atualizações">${icon('close')}</button>
    </div>
    <div class="changelog-widget-body" id="changelog-widget-body">
        <div class="changelog-widget-list" aria-live="polite"><p class="changelog-widget-status">Carregando atualizações…</p></div>
        <a class="changelog-widget-discord" href="${CHANGELOG_CHANNEL}" target="_blank" rel="noopener noreferrer">Abrir canal no Discord ${icon('external')}</a>
    </div>
`;
document.body.append(changelog);

const changelogList = $('.changelog-widget-list', changelog);
const changelogDiscord = $('.changelog-widget-discord', changelog);
const changelogTriggers = () => $$('[data-changelog-open]');
let changelogLatestId = null;
let changelogReturnFocus = null;

function positionChangelog() {
    if (changelog.hidden || !siteHeader) return;
    const top = Math.ceil(siteHeader.getBoundingClientRect().bottom + 8);
    changelog.style.top = `${top}px`;
    changelog.style.maxHeight = `${Math.max(180, window.innerHeight - top - 12)}px`;
    const trigger = desktopQuery.matches ? $('.nav-changelog') : null;
    if (trigger) {
        changelog.style.right = `${Math.max(12, window.innerWidth - trigger.getBoundingClientRect().right)}px`;
    } else {
        changelog.style.removeProperty('right');
    }
}

function markChangelogSeen() {
    if (!changelogLatestId) return;
    store.set('changelog-seen', changelogLatestId);
    $$('.unread-dot').forEach((dot) => { dot.hidden = true; });
}

function setChangelogOpen(open) {
    changelog.hidden = !open;
    changelogTriggers().forEach((button) => {
        button.classList.toggle('is-active', open);
        button.setAttribute('aria-expanded', String(open));
    });
    if (open) {
        changelogReturnFocus = document.activeElement;
        positionChangelog();
        markChangelogSeen();
        $('.changelog-widget-toggle', changelog).focus({ preventScroll: true });
    } else if (changelogReturnFocus && changelog.contains(document.activeElement)) {
        changelogReturnFocus.focus();
    }
}

document.addEventListener('click', (event) => {
    if (event.target.closest('[data-changelog-open]')) {
        setChangelogOpen(changelog.hidden);
        return;
    }
    if (!changelog.hidden && !changelog.contains(event.target)) setChangelogOpen(false);
});
$('.changelog-widget-toggle', changelog).addEventListener('click', () => setChangelogOpen(false));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !changelog.hidden) setChangelogOpen(false);
});
window.addEventListener('resize', positionChangelog);

function showChangelogStatus(message) {
    const status = document.createElement('p');
    status.className = 'changelog-widget-status';
    status.textContent = message;
    changelogList.replaceChildren(status);
}

async function fetchChangelog() {
    const sources = [
        new URL('assets/data/changelog.json', document.baseURI).href,
        'https://fabiorockeiro.github.io/avaloriumwiki/assets/data/changelog.json',
    ];
    let lastError;
    for (const source of new Set(sources)) {
        try {
            const response = await fetch(source, { cache: 'no-cache' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            if (!Array.isArray(data.messages)) throw new Error('Changelog inválido');
            return data;
        } catch (error) {
            lastError = error;
        }
    }
    throw lastError;
}

async function loadChangelog() {
    try {
        const data = await fetchChangelog();
        if (!data.messages.length) {
            showChangelogStatus('As atualizações ainda não foram sincronizadas. Veja o canal no Discord.');
            return;
        }

        const channelUrl = /^https:\/\/discord\.com\/channels\/\d+\/\d+$/.test(data.channelUrl || '') ? data.channelUrl : null;
        if (channelUrl) changelogDiscord.href = channelUrl;

        changelogLatestId = data.messages[0].id;
        const unread = store.get('changelog-seen') !== changelogLatestId;
        $$('.unread-dot').forEach((dot) => { dot.hidden = !unread; });
        document.dispatchEvent(new CustomEvent('avalorium:changelog', { detail: { latest: data.messages[0], unread } }));

        const renderer = window.AvaloriumDiscordChangelog;
        if (!renderer) throw new Error('Renderizador do changelog indisponível');
        const groups = renderer.groupByDate(data.messages.slice(0, 12));
        const picker = document.createElement('div');
        picker.className = 'changelog-widget-date-picker';
        picker.innerHTML = '<label for="changelog-date-select">Publicações de</label><select id="changelog-date-select"></select>';
        const select = $('select', picker);
        groups.forEach((group) => {
            const option = document.createElement('option');
            option.value = group.key;
            option.textContent = `${group.label} · ${group.messages.length} ${group.messages.length === 1 ? 'publicação' : 'publicações'}`;
            select.append(option);
        });
        changelogList.before(picker);
        const showDate = () => {
            const selected = groups.find((group) => group.key === select.value) || groups[0];
            changelogList.replaceChildren(...selected.messages.map((message) => renderer.renderEntry(message, channelUrl)));
            changelogList.scrollTop = 0;
        };
        select.addEventListener('change', showDate);
        showDate();
    } catch {
        showChangelogStatus('Não foi possível carregar as atualizações. Veja as novidades no canal do Discord.');
    }
}

loadChangelog();

/* ---- src/scripts/40-command-palette.js ---- */
// Busca instantânea (Ctrl+K ou /): páginas da wiki, seções da página atual e páginas recentes.

const RECENT_LIMIT = 5;

if (currentEntry) {
    const recent = store.get('recent', []).filter((url) => url !== currentEntry.url);
    store.set('recent', [currentEntry.url, ...recent].slice(0, RECENT_LIMIT));
}

const palette = document.createElement('div');
palette.className = 'palette';
palette.hidden = true;
palette.innerHTML = `
    <div class="palette-backdrop" data-palette-close></div>
    <div class="palette-panel" role="dialog" aria-modal="true" aria-label="Buscar na wiki">
        <div class="palette-input-row">
            ${icon('search')}
            <input class="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-results" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Buscar sistemas, hunts, itens ou comandos…">
            <button class="palette-close" type="button" data-palette-close aria-label="Fechar busca"><kbd>Esc</kbd></button>
        </div>
        <div class="palette-results" id="palette-results" role="listbox" aria-label="Resultados"></div>
        <footer class="palette-foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> navegar</span>
            <span><kbd>↵</kbd> abrir</span>
            <span><kbd>Ctrl</kbd><kbd>↵</kbd> nova aba</span>
            <a class="palette-all" href="search.html">Ver todos os resultados ${icon('arrowRight')}</a>
        </footer>
    </div>
`;
document.body.append(palette);

const paletteInput = $('.palette-input', palette);
const paletteResults = $('.palette-results', palette);
const paletteAll = $('.palette-all', palette);
let paletteItems = [];
let paletteActive = 0;
let paletteReturnFocus = null;

/** Seções da página atual (títulos com âncora) para pular direto ao conteúdo. */
function pageSections() {
    const main = $('#conteudo');
    if (!main) return [];
    return $$('h2, h3', main)
        .map((heading) => {
            const target = heading.id ? heading : heading.closest('[id]');
            if (!target || target === main || !target.id) return null;
            return { title: heading.textContent.replace(/\s+/g, ' ').trim(), hash: `#${target.id}`, level: heading.tagName };
        })
        .filter((item, index, list) => item && item.title && list.findIndex((other) => other?.hash === item.hash) === index);
}

function scorePage(page, tokens) {
    const title = normalizeText(page.title);
    const fields = {
        keywords: normalizeText(page.keywords),
        description: normalizeText(page.description),
        meta: normalizeText(`${page.meta || ''} ${page.section.title}`),
    };
    let score = 0;
    for (const token of tokens) {
        if (title.startsWith(token)) score += 40;
        else if (title.split(/[^a-z0-9]+/).some((word) => word.startsWith(token))) score += 28;
        else if (title.includes(token)) score += 20;
        else if (fields.keywords.includes(token)) score += 9;
        else if (fields.description.includes(token)) score += 6;
        else if (fields.meta.includes(token)) score += 4;
        else return 0;
    }
    return score;
}

/** Busca usada pela paleta e pela página search.html (window.AvaloriumSearch). */
function searchPages(query, limit = Infinity) {
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) return { tokens, results: [] };
    const results = allPages
        .map((page, order) => ({ page, order, score: scorePage(page, tokens) }))
        .filter((result) => result.score > 0)
        .sort((a, b) => b.score - a.score || a.order - b.order)
        .slice(0, limit)
        .map((result) => result.page);
    return { tokens, results };
}

function highlight(text, tokens) {
    const safe = escapeHtml(text);
    if (!tokens.length) return safe;
    const plain = normalizeText(text);
    const ranges = [];
    tokens.forEach((token) => {
        let from = 0;
        while (token && (from = plain.indexOf(token, from)) !== -1) {
            ranges.push([from, from + token.length]);
            from += token.length;
        }
    });
    if (!ranges.length || safe.length !== text.length) return safe;
    ranges.sort((a, b) => a[0] - b[0]);
    let output = '';
    let cursor = 0;
    for (const [start, end] of ranges) {
        if (start < cursor) continue;
        output += safe.slice(cursor, start) + `<mark>${safe.slice(start, end)}</mark>`;
        cursor = end;
    }
    return output + safe.slice(cursor);
}

function pageOption(page, tokens) {
    return {
        href: page.url,
        html: `<img src="${escapeHtml(thumbFor(page))}" alt="" width="36" height="36" loading="lazy">
            <span class="palette-option-copy"><strong>${highlight(page.title, tokens)}</strong><small>${escapeHtml(page.meta || page.description)}</small></span>
            <span class="palette-option-tag">${escapeHtml(page.section.title)}</span>`,
    };
}

function renderPalette() {
    const query = paletteInput.value.trim();
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    const groups = [];

    if (tokens.length) {
        const sections = pageSections()
            .filter((section) => tokens.every((token) => normalizeText(section.title).includes(token)))
            .slice(0, 4)
            .map((section) => ({
                href: section.hash,
                html: `<span class="palette-option-icon">${icon('hash')}</span><span class="palette-option-copy"><strong>${highlight(section.title, tokens)}</strong><small>Seção desta página</small></span>`,
            }));
        if (sections.length) groups.push({ label: 'Nesta página', items: sections });

        const pages = searchPages(query, 8).results.map((page) => pageOption(page, tokens));
        if (pages.length) groups.push({ label: 'Páginas', items: pages });
    } else {
        const recent = store.get('recent', [])
            .map((url) => allPages.find((page) => page.url === url))
            .filter((page) => page && page.url !== currentPage)
            .slice(0, 4);
        if (recent.length) groups.push({ label: 'Vistos recentemente', items: recent.map((page) => pageOption(page, [])) });
        const suggestions = allPages.filter((page) => !recent.includes(page) && page.url !== currentPage).slice(0, 6);
        groups.push({ label: 'Sugestões', items: suggestions.map((page) => pageOption(page, [])) });
    }

    paletteAll.href = query ? `search.html?q=${encodeURIComponent(query)}` : 'search.html';
    paletteItems = groups.flatMap((group) => group.items);
    paletteActive = 0;

    if (!paletteItems.length) {
        paletteResults.innerHTML = `<div class="palette-empty">${icon('search')}<strong>Nada encontrado para “${escapeHtml(query)}”</strong><p>Tente o nome de um sistema, boss, item ou comando, como “divergence” ou “stamina”.</p></div>`;
        paletteInput.removeAttribute('aria-activedescendant');
        return;
    }

    let index = 0;
    paletteResults.innerHTML = groups.map((group) => `
        <div class="palette-group" role="group" aria-label="${escapeHtml(group.label)}">
            <p class="palette-group-label" aria-hidden="true">${escapeHtml(group.label)}</p>
            ${group.items.map((item) => {
        const id = `palette-option-${index}`;
        const html = `<a class="palette-option" id="${id}" role="option" href="${escapeHtml(item.href)}" data-index="${index}" tabindex="-1">${item.html}</a>`;
        index += 1;
        return html;
    }).join('')}
        </div>`).join('');
    setPaletteActive(0);
}

function setPaletteActive(index) {
    const options = $$('.palette-option', paletteResults);
    if (!options.length) return;
    paletteActive = (index + options.length) % options.length;
    options.forEach((option, optionIndex) => option.setAttribute('aria-selected', String(optionIndex === paletteActive)));
    const active = options[paletteActive];
    paletteInput.setAttribute('aria-activedescendant', active.id);
    active.scrollIntoView({ block: 'nearest' });
}

function openPalette(initialQuery = '') {
    if (!palette.hidden) return;
    paletteReturnFocus = document.activeElement;
    palette.hidden = false;
    document.documentElement.classList.add('has-overlay');
    paletteInput.value = initialQuery;
    renderPalette();
    window.requestAnimationFrame(() => {
        palette.classList.add('is-open');
        paletteInput.focus();
        paletteInput.setSelectionRange(paletteInput.value.length, paletteInput.value.length);
    });
}

function closePalette() {
    if (palette.hidden) return;
    palette.classList.remove('is-open');
    palette.hidden = true;
    document.documentElement.classList.remove('has-overlay');
    if (paletteReturnFocus?.matches?.('[data-palette-trigger]')) paletteReturnFocus.blur();
    else paletteReturnFocus?.focus?.();
}

function followOption(option, newTab) {
    if (!option) return;
    const href = option.getAttribute('href');
    if (href.startsWith('#')) {
        closePalette();
        const target = document.getElementById(href.slice(1));
        target?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        history.replaceState(null, '', href);
        return;
    }
    if (newTab) window.open(href, '_blank', 'noopener');
    else window.location.href = href;
}

paletteInput.addEventListener('input', renderPalette);
paletteInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setPaletteActive(paletteActive + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
        event.preventDefault();
        const option = $(`.palette-option[data-index="${paletteActive}"]`, paletteResults);
        if (option) followOption(option, event.ctrlKey || event.metaKey);
        else if (paletteInput.value.trim()) window.location.href = paletteAll.href;
    } else if (event.key === 'Tab') {
        event.preventDefault();
        setPaletteActive(paletteActive + (event.shiftKey ? -1 : 1));
    }
});
paletteResults.addEventListener('pointermove', (event) => {
    const option = event.target.closest('.palette-option');
    if (option && Number(option.dataset.index) !== paletteActive) setPaletteActive(Number(option.dataset.index));
});
paletteResults.addEventListener('click', (event) => {
    const option = event.target.closest('.palette-option');
    if (!option || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    followOption(option, false);
});
$$('[data-palette-close]', palette).forEach((element) => element.addEventListener('click', closePalette));

document.addEventListener('keydown', (event) => {
    const typing = event.target.closest?.('input, textarea, select, [contenteditable="true"]');
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (palette.hidden) openPalette();
        else closePalette();
    } else if (event.key === '/' && !typing && palette.hidden) {
        event.preventDefault();
        openPalette();
    } else if (event.key === 'Escape' && !palette.hidden) {
        closePalette();
    }
});

document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-palette-open]');
    if (!opener) return;
    event.preventDefault();
    if (drawer?.classList.contains('is-open')) setDrawer(false);
    openPalette();
});

$$('[data-palette-trigger]').forEach((input) => {
    input.addEventListener('focus', () => openPalette(input.value));
    input.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        openPalette(input.value);
    });
});

window.AvaloriumSearch = Object.freeze({
    search: searchPages,
    highlight,
    thumbFor,
    open: openPalette,
    pages: allPages,
});

const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
if (isMac) $$('.header-search-kbd span:first-child, .palette-foot kbd, [data-kbd-mod]').forEach((key) => {
    if (key.textContent === 'Ctrl') key.textContent = '⌘';
});

/* ---- src/scripts/50-page-ui.js ---- */
// Recursos de leitura comuns a todas as páginas.

// Progresso de leitura e "voltar ao topo" -------------------------------------------
const readingProgress = document.createElement('div');
readingProgress.className = 'reading-progress';
readingProgress.setAttribute('aria-hidden', 'true');
document.body.prepend(readingProgress);

const backToTop = document.createElement('button');
backToTop.type = 'button';
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Voltar ao topo');
backToTop.dataset.scrollTop = '';
backToTop.tabIndex = -1;
backToTop.innerHTML = icon('arrowUp');
document.body.append(backToTop);

let scrollTicking = false;
function onScrollFrame() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
    readingProgress.style.setProperty('--reading-progress', progress.toFixed(4));
    const visible = window.scrollY > 600;
    backToTop.classList.toggle('is-visible', visible);
    backToTop.tabIndex = visible ? 0 : -1;
    scrollTicking = false;
}
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(onScrollFrame);
}, { passive: true });
window.addEventListener('resize', onScrollFrame);
onScrollFrame();

document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-scroll-top]')) return;
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    $('.skip-link')?.focus({ preventScroll: true });
});

// Barras de capítulos: destaca a seção visível --------------------------------------
const sectionNavLinks = $$('.cv-section-nav a[href^="#"], .system-section-nav a[href^="#"], .content-guide > nav a[href^="#"]');
if (sectionNavLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map(sectionNavLinks.map((link) => [decodeURIComponent(link.hash.slice(1)), link]));
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) visible.set(entry.target.id, entry.target.getBoundingClientRect().top);
            else visible.delete(entry.target.id);
        });
        const [id] = [...visible.entries()].sort((a, b) => a[1] - b[1])[0] || [];
        if (!id) return;
        sectionNavLinks.forEach((link) => link.removeAttribute('aria-current'));
        const link = byId.get(id);
        if (!link) return;
        link.setAttribute('aria-current', 'true');
        const bar = link.parentElement;
        if (bar && bar.scrollWidth > bar.clientWidth) {
            bar.scrollTo({ left: link.offsetLeft - bar.clientWidth / 2 + link.offsetWidth / 2, behavior: scrollBehavior() });
        }
    }, { rootMargin: '-30% 0px -55% 0px' });
    byId.forEach((link, id) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}

// Links diretos para seções (copiar e compartilhar) -------------------------------
function anchorTargetFor(heading) {
    if (heading.id) return heading;
    const section = heading.closest('section[id], article[id], div[id]');
    if (!section || section.id === 'conteudo') return null;
    // Só usa o id do contêiner quando este título é o primeiro título dele.
    return $(':is(h2, h3)', section) === heading ? section : null;
}

$$('#conteudo :is(h2, h3)').forEach((heading) => {
    const target = anchorTargetFor(heading);
    if (!target || heading.querySelector('.heading-anchor') || heading.closest('nav, .palette, [data-no-anchor]')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'heading-anchor';
    button.setAttribute('aria-label', `Copiar link da seção ${heading.textContent.trim()}`);
    button.innerHTML = icon('link');
    button.addEventListener('click', async () => {
        const url = `${window.location.href.split('#')[0]}#${target.id}`;
        history.replaceState(null, '', `#${target.id}`);
        try {
            await navigator.clipboard.writeText(url);
            toast('Link da seção copiado');
        } catch {
            toast('Link da seção no endereço do navegador', 'link');
        }
    });
    heading.append(button);
});

// Tabelas e blocos com rolagem horizontal: sombra indicando que há mais conteúdo ------
function markScrollable(element) {
    const update = () => {
        const scrollable = element.scrollWidth - element.clientWidth > 4;
        element.classList.toggle('is-scrollable', scrollable);
        element.classList.toggle('is-at-start', element.scrollLeft <= 2);
        element.classList.toggle('is-at-end', element.scrollLeft + element.clientWidth >= element.scrollWidth - 2);
    };
    element.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(element);
    update();
}

$$('#conteudo table').forEach((table) => {
    const parent = table.parentElement;
    if (!parent || parent.dataset.scrollHint) return;
    const style = getComputedStyle(parent);
    if (!/(auto|scroll)/.test(style.overflowX)) return;
    parent.dataset.scrollHint = '';
    markScrollable(parent);
});

// Links externos no conteúdo abrem em nova aba com indicação acessível ---------------
$$('#conteudo a[href^="http"]').forEach((link) => {
    if (link.host === window.location.host) return;
    link.target = '_blank';
    link.rel = 'noopener';
    if (!link.querySelector('img, svg') && !link.querySelector('.sr-only')) {
        link.insertAdjacentHTML('beforeend', '<span class="sr-only"> (abre em nova aba)</span>');
    }
});

/* ---- src/scripts/60-content-widgets.js ---- */
// Componentes usados dentro do conteúdo das páginas (ativados por atributos data-*).

// Filtro de cards/linhas: <input data-filter-input> + itens [data-filter-row] -----------
$$('[data-filter-input]').forEach((input) => {
    const panel = input.closest('.tool-panel');
    const scope = (panel && panel.nextElementSibling) || $('[data-filter-scope]');
    if (!scope) return;
    const rows = $$('[data-filter-row]', scope);
    const empty = document.createElement('p');
    empty.className = 'filter-empty';
    empty.hidden = true;
    scope.after(empty);

    input.addEventListener('input', () => {
        const query = normalizeText(input.value.trim());
        let shown = 0;
        rows.forEach((row) => {
            const text = normalizeText(row.getAttribute('data-filter-text') || row.textContent);
            const match = !query || text.includes(query);
            row.classList.toggle('is-hidden', !match);
            if (match) shown += 1;
        });
        empty.hidden = shown > 0;
        empty.textContent = `Nenhum resultado para “${input.value.trim()}”. Tente outro termo.`;
    });
});

// Lightbox: [data-image-lightbox="url"] ---------------------------------------------
const lightboxTriggers = $$('[data-image-lightbox]');
if (lightboxTriggers.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Imagem ampliada');
    lightbox.innerHTML = `
        <button class="image-lightbox-backdrop" type="button" data-lightbox-close aria-label="Fechar imagem ampliada"></button>
        <figure class="image-lightbox-panel">
            <button class="image-lightbox-close" type="button" data-lightbox-close aria-label="Fechar imagem ampliada">${icon('close')}</button>
            <img alt="">
            <figcaption></figcaption>
        </figure>`;
    document.body.append(lightbox);
    const image = $('img', lightbox);
    const caption = $('figcaption', lightbox);
    let returnFocus = null;

    const close = () => {
        if (lightbox.hidden) return;
        lightbox.classList.remove('is-open');
        lightbox.hidden = true;
        image.removeAttribute('src');
        document.documentElement.classList.remove('has-overlay');
        returnFocus?.focus();
    };

    $$('[data-lightbox-close]', lightbox).forEach((button) => button.addEventListener('click', close));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') close();
    });

    lightboxTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            const source = $('img', trigger);
            const src = trigger.getAttribute('data-image-lightbox') || source?.currentSrc || source?.src;
            if (!src) return;
            const alt = trigger.getAttribute('data-image-lightbox-alt') || source?.alt || '';
            returnFocus = trigger;
            image.src = src;
            image.alt = alt || 'Imagem ampliada';
            caption.textContent = alt;
            caption.hidden = !alt;
            lightbox.hidden = false;
            document.documentElement.classList.add('has-overlay');
            window.requestAnimationFrame(() => lightbox.classList.add('is-open'));
            $('.image-lightbox-close', lightbox).focus();
        });
    });
}

// Lista de comandos: "!comando - descrição" vira chip copiável + descrição -------------
$$('[data-command-list] li').forEach((item) => {
    const separatorIndex = item.textContent.indexOf(' - ');
    if (separatorIndex < 0) return;
    const command = item.textContent.slice(0, separatorIndex).trim();
    const description = item.textContent.slice(separatorIndex + 3).trim();
    // "!party / !pt" -> copia só a primeira forma
    const copyValue = command.split('/')[0].trim();

    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'command-chip';
    chip.title = `Copiar ${copyValue}`;
    chip.innerHTML = `<code>${escapeHtml(command)}</code>${icon('copy')}`;
    chip.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(copyValue);
            chip.classList.add('is-copied');
            setTimeout(() => chip.classList.remove('is-copied'), 1200);
            toast(`${copyValue} copiado`, 'check');
        } catch {
            toast('Não foi possível copiar. Selecione o comando manualmente.', 'alert');
        }
    });
    const text = document.createElement('span');
    text.className = 'command-desc';
    text.textContent = description;
    item.classList.add('command-item');
    item.replaceChildren(chip, text);
});

// Seções recolhíveis genéricas: [data-section-toggle] dentro de .menu-section ----------
$$('[data-section-toggle]').forEach((button) => {
    button.addEventListener('click', () => button.closest('.menu-section')?.classList.toggle('is-open'));
});

// Carrossel: [data-carousel] com track, setas e pontos ---------------------------------
$$('[data-carousel]').forEach((carousel) => {
    const track = $('[data-carousel-track]', carousel);
    const slides = track ? Array.from(track.children) : [];
    const dots = $$('[data-carousel-dot]', carousel);
    if (!track || !slides.length) return;
    let current = 0;
    track.style.width = `${slides.length * 100}%`;
    slides.forEach((slide) => {
        slide.style.flexBasis = `${100 / slides.length}%`;
        slide.style.width = `${100 / slides.length}%`;
    });
    const show = (index) => {
        current = (index + slides.length) % slides.length;
        track.style.transform = `translateX(-${current * (100 / slides.length)}%)`;
        slides.forEach((slide, slideIndex) => slide.setAttribute('aria-hidden', String(slideIndex !== current)));
        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle('is-active', dotIndex === current);
            dot.setAttribute('aria-current', String(dotIndex === current));
        });
    };
    $('[data-carousel-prev]', carousel)?.addEventListener('click', () => show(current - 1));
    $('[data-carousel-next]', carousel)?.addEventListener('click', () => show(current + 1));
    dots.forEach((dot, dotIndex) => dot.addEventListener('click', () => show(dotIndex)));
    carousel.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
    show(0);
});

/* ---- src/scripts/70-home.js ---- */
// Página inicial: destaque da última atualização do Discord.

const latestUpdate = $('[data-latest-update]');

/** "02 dez" no fuso do navegador. */
function formatShortDate(date) {
    const parts = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).formatToParts(date);
    const day = parts.find((part) => part.type === 'day')?.value || '';
    const month = (parts.find((part) => part.type === 'month')?.value || '').replace('.', '');
    return `${day} ${month}`;
}
if (latestUpdate) {
    document.addEventListener('avalorium:changelog', (event) => {
        const { latest, unread } = event.detail;
        const date = new Date(latest.timestamp);
        const title = String(latest.title || 'Nova atualização')
            .replace(/\p{Extended_Pictographic}️?/gu, '')
            .replace(/\s+/g, ' ')
            .trim();
        $('[data-latest-update-date]', latestUpdate).textContent = Number.isNaN(date.getTime())
            ? 'Recente'
            : formatShortDate(date);
        // Rótulo curto e estável; o título completo fica na dica do botão.
        $('[data-latest-update-title]', latestUpdate).textContent = unread ? 'nova atualização' : 'última atualização';
        $('button', latestUpdate)?.setAttribute('title', `${title} — ver changelog`);
        latestUpdate.classList.toggle('is-unread', unread);
        latestUpdate.hidden = false;
    });
}

const guideCount = $('[data-guide-count]');
if (guideCount) guideCount.textContent = String(allPages.length);

// Cards de sistemas com inclinação 3D que segue o cursor (só mouse; respeita movimento reduzido).
const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion.matches;
if (canTilt) {
    $$('.system-tile').forEach((tile) => {
        let frame = 0;
        tile.addEventListener('pointermove', (event) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const rect = tile.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                tile.style.setProperty('--rx', `${((0.5 - y) * 16).toFixed(2)}deg`);
                tile.style.setProperty('--ry', `${((x - 0.5) * 18).toFixed(2)}deg`);
                tile.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
                tile.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
                tile.classList.add('is-tilting');
            });
        });
        tile.addEventListener('pointerleave', () => {
            cancelAnimationFrame(frame);
            tile.classList.remove('is-tilting');
            ['--rx', '--ry', '--mx', '--my'].forEach((name) => tile.style.removeProperty(name));
        });
    });
}

})();
