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
