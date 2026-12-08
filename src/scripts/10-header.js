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
