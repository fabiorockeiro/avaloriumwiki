// Configuração global da wiki. Alterações aqui valem para todas as páginas após `npm run build`.
export const site = {
    name: 'Avalorium OT Wiki',
    shortName: 'Avalorium Wiki',
    // URL pública (GitHub Pages). Usada nas tags Open Graph e canonical.
    baseUrl: 'https://fabiorockeiro.github.io/avaloriumwiki/',
    themeColor: '#05070d',
    ogImage: 'assets/media/brand/og-cover.jpg',
    credit: 'Fábio Rockeiro',
};

export const links = {
    createAccount: 'https://avaloriumot.com/index.php/account/create',
    download: 'https://avaloriumot.com/index.php/downloads',
    donate: 'https://avaloriumot.com/index.php/account/donate',
    website: 'https://avaloriumot.com/',
    changelogChannel: 'https://discord.com/channels/1379133420395036712/1494025735122452630',
};

export const socials = [
    { id: 'discord', label: 'Discord', url: 'https://discord.gg/thQYPvRzn' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/avaloriumot/' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@AvaloriumOtserver' },
    { id: 'whatsapp', label: 'WhatsApp', url: 'https://chat.whatsapp.com/K5eYBL6mgwsEB2O9ZFkyDP' },
];

// Páginas antigas que só redirecionam; ficam fora de menus, paginação e sitemap.
export const legacyRedirects = {
    'category-sistemas-do-servidor.html': 'index.html',
    'category-guias-e-utilidades.html': 'comandos-do-servidor.html',
    'category-scripts-zerobot.html': 'fabio-rockeiro-scripts.html',
    'spell-badge-upgrade.html': 'character-upgrades.html',
};
