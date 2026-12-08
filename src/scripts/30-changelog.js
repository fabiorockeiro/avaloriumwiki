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
