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
