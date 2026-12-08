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
