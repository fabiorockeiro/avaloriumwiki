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
