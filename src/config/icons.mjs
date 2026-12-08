// Biblioteca única de ícones de interface (24×24, traço 1.8).
// O build usa estes ícones nos templates e também os injeta no JavaScript (window.AvaloriumIcons).
// Ícones de marca (discord etc.) usam preenchimento para ficarem reconhecíveis em tamanhos pequenos.

const stroke = (paths) => ({ type: 'stroke', paths });
const fill = (paths) => ({ type: 'fill', paths });

export const icons = {
    menu: stroke('<path d="M4 6h16M4 12h16M4 18h10"/>'),
    search: stroke('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    close: stroke('<path d="M18 6 6 18M6 6l12 12"/>'),
    chevronDown: stroke('<path d="m6 9 6 6 6-6"/>'),
    chevronRight: stroke('<path d="m9 6 6 6-6 6"/>'),
    chevronLeft: stroke('<path d="m15 6-6 6 6 6"/>'),
    arrowRight: stroke('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
    arrowUp: stroke('<path d="m18 15-6-6-6 6"/>'),
    external: stroke('<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    download: stroke('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>'),
    gem: stroke('<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12"/>'),
    userPlus: stroke('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>'),
    systems: stroke('<path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><path d="m5 5 4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>'),
    info: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    hunt: stroke('<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l3 3M19 13l2-2"/>'),
    code: stroke('<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/><path d="m13 4-2 16"/>'),
    sparkle: fill('<path d="M12 2c.6 4.6 2.9 7.2 8 8-5.1.8-7.4 3.4-8 8-.6-4.6-2.9-7.2-8-8 5.1-.8 7.4-3.4 8-8Z"/><path d="M19 15c.3 2 1.1 3 3 3.5-1.9.5-2.7 1.5-3 3.5-.3-2-1.1-3-3-3.5 1.9-.5 2.7-1.5 3-3.5Z" opacity=".6"/>'),
    link: stroke('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    list: stroke('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>'),
    clock: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    history: stroke('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>'),
    hash: stroke('<path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18"/>'),
    file: stroke('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5"/>'),
    enter: stroke('<path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="m9 11-4 4 4 4"/>'),
    copy: stroke('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
    check: stroke('<path d="m5 12 5 5L20 7"/>'),
    alert: stroke('<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>'),
    lightbulb: stroke('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>'),
    discord: fill('<path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.37-.44.86-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12l.37-.3a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08.01l.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .04-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.94 2.42-2.16 2.42Z"/>'),
    instagram: stroke('<rect width="16" height="16" x="4" y="4" rx="4.5"/><circle cx="12" cy="12" r="3.4"/><path d="M16.8 7.2h.01"/>'),
    youtube: stroke('<path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8Z"/><path d="m10 15 5-3-5-3v6Z"/>'),
    whatsapp: stroke('<path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2l-4.5 1.3Z"/><path d="M9 8.5c.3 3.4 2.9 6.1 6.5 6.6l1-1.6-2-1-1 .9c-1.2-.5-2.1-1.4-2.6-2.6l.9-1-1-2L9 8.5Z"/>'),
};

export function svgIcon(name, { className = 'ui-icon', label = '' } = {}) {
    const icon = icons[name];
    if (!icon) throw new Error(`Ícone desconhecido: ${name}`);
    const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
    const paint = icon.type === 'fill'
        ? 'fill="currentColor"'
        : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    return `<svg class="${className}" viewBox="0 0 24 24" ${a11y} focusable="false" ${paint}>${icon.paths}</svg>`;
}
