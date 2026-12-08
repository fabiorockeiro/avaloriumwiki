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
