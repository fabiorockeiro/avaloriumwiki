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
