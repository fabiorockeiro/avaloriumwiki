// Página de busca (search.html): resultados ao vivo agrupados por seção.
// Usa a mesma busca da paleta (window.AvaloriumSearch, definida em wiki.js).
(function () {
    'use strict';

    const api = window.AvaloriumSearch;
    const form = document.querySelector('[data-search-form]');
    const input = form?.querySelector('input[name="q"]');
    const summary = document.querySelector('[data-search-summary]');
    const output = document.querySelector('[data-search-results]');
    if (!api || !form || !input || !output) return;

    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[char]);

    function renderGroups(pages, tokens) {
        const groups = new Map();
        pages.forEach((page) => {
            if (!groups.has(page.section.title)) groups.set(page.section.title, []);
            groups.get(page.section.title).push(page);
        });
        output.innerHTML = [...groups].map(([title, items]) => `
            <section class="search-group" aria-label="${escapeHtml(title)}">
                <h2>${escapeHtml(title)} <span>${items.length}</span></h2>
                <div class="search-results">${items.map((page) => `
                    <a class="search-result" href="${escapeHtml(page.url)}">
                        <span class="search-result-icon"><img src="${escapeHtml(api.thumbFor(page))}" alt="" width="48" height="48" loading="lazy"></span>
                        <span><strong>${api.highlight(page.title, tokens)}</strong><small>${escapeHtml(page.description)}</small></span>
                    </a>`).join('')}
                </div>
            </section>`).join('');
    }

    function render(query) {
        const { tokens, results } = api.search(query);
        if (!tokens.length) {
            // Sem busca: mostra o índice completo da wiki.
            const pages = api.pages || [];
            summary.textContent = `${pages.length} guias publicados. Digite para filtrar por sistema, boss, item ou comando.`;
            renderGroups(pages, []);
            return;
        }
        summary.textContent = results.length
            ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} para “${query}”`
            : `Nenhum resultado para “${query}”`;

        if (!results.length) {
            output.innerHTML = `<div class="search-empty"><strong>Nada encontrado</strong><p>Confira a grafia ou tente um termo mais curto, como “stone”, “boss” ou “craft”.</p></div>`;
            return;
        }

        renderGroups(results, tokens);
    }

    const initial = new URLSearchParams(window.location.search).get('q') || '';
    input.value = initial;
    document.querySelectorAll('[data-palette-trigger]').forEach((field) => { field.value = initial; });
    render(initial);

    input.addEventListener('input', () => {
        const query = input.value.trim();
        const url = new URL(window.location.href);
        if (query) url.searchParams.set('q', query);
        else url.searchParams.delete('q');
        history.replaceState(null, '', url);
        render(query);
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        output.querySelector('a')?.focus();
    });
    if (!initial) input.focus();
})();
