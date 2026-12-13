/*
 * Fonte única das páginas publicadas na wiki.
 *
 * Menu superior, drawer mobile, home, busca (search.html) e paleta de comandos (Ctrl+K)
 * leem esta lista. Para publicar uma página nova, adicione-a na seção correta:
 *   url         arquivo .html na raiz
 *   title       nome exibido
 *   description resumo de uma frase (busca, paleta e meta description)
 *   summary     (opcional) frase curta para o card da home, sem repetir o título
 *   image       ícone/GIF do item (assets/media/...)
 *   keywords    termos extras para a busca, sem acentos
 *   meta        (opcional) detalhe curto, ex.: level e hazard da hunt
 *   badge       (opcional) "novo" ou "atualizado" para destacar no menu e na home
 */
window.AVALORIUM_WIKI = {
    sections: [
        {
            "id": "sistemas",
            "title": "Sistemas",
            "icon": "systems",
            "description": "Eventos, progressão e mecânicas exclusivas do Avalorium.",
            "pages": [
                {
                    "url": "divergence-system.html",
                    "title": "Divergence",
                    "summary": "Dungeon elemental no level 400 com tokens por faixa",
                    "description": "Divergence: level 400, Hazard 3, bosses elementais, custos e recompensas por faixa. Tokens para o Seller e craft.",
                    "image": "assets/media/menu/divergence-system.gif",
                    "keywords": "divergence dungeon boss elemental faixa tokens recompensas custo hazard 400 safezone free vip seller craft"
                },
                {
                    "url": "daily-quests.html",
                    "title": "Daily Quests",
                    "summary": "Baú diário com recompensas de raro a místico",
                    "description": "Quest diária na Quest Room: cooldown de 23 horas, dois itens por baú e recompensas comuns, raras, épicas e místicas.",
                    "image": "assets/media/daily-quests/chest-of-abundance.gif",
                    "keywords": "daily quests daily quest quest room teleport diaria recompensa comum raro epico mistico golden raid token cooldown 23 horas bau 2 itens"
                },
                {
                    "url": "golden-raid-event.html",
                    "title": "Golden Raid Event",
                    "summary": "40 bosses por dia na Mina Dourada",
                    "description": "Golden Raid Event na Mina Dourada: derrote 40 bosses por dia, resgate Golden Event Tokens e troque por Golden Raid Tokens e outras recompensas.",
                    "image": "assets/media/trinket-badges/golden-raid-token.gif",
                    "keywords": "golden raid event mina dourada minibosses mini bosses golden event token golden raid token keeper encerrar 40 bosses tokens diario reset vip free 2 horas 1 hora 30 minutos goldforge master mistress 250000 vida boosts outfits itens de house prey cards sala eventos gratuito upgrade potions spell badges"
                },
                {
                    "url": "conclave.html",
                    "title": "Conclave",
                    "summary": "Doações semanais que liberam bônus votados",
                    "description": "Evento semanal de doações em Crystal Coins para liberar e votar em bônus de EXP, loot, skills, tasks e mais.",
                    "image": "assets/media/conclave/conclave-emblem.svg",
                    "keywords": "conclave doacao doadores crystal coin gold bonus convocacao deliberacao proclamacao consagracao task board bestiary skill training exp event loot monster stamina regen protecao morte exaltation forge boss drop votar"
                },
                {
                    "url": "tasks-system.html",
                    "title": "Tasks",
                    "summary": "Bounty e Weekly Tasks com baús e talismã",
                    "description": "Bounty Tasks, baús por dificuldade, bônus do Bounty Talisman e Weekly Tasks para trocar pontos na Hunting Task Shop.",
                    "image": "assets/media/items-wiki/portables/portable task book.gif",
                    "keywords": "tasks task board bounty talisman weekly hunting task shop beginner adept expert master bau recompensa bonus outfit montaria semanal kill delivery"
                },
                {
                    "url": "outfit-mount-bonus.html",
                    "title": "Outfit & Mount Bônus",
                    "summary": "Cosmetic Mastery com outfits e montarias",
                    "description": "Obtenha outfits e montarias no mapa global, quests, Store e Hunting Task Shop. Use !outfitbonus para investir em Cosmetic Mastery.",
                    "image": "assets/media/menu/outfits.gif",
                    "keywords": "outfit mount bonus cosmetic mastery outfitbonus masterycosmetic pontos montarias addons addon box mount box free store tibia coins hunting task points skills elemental damage defense stats"
                },
                {
                    "url": "stones-guia-completo.html",
                    "title": "Rarity & Elemental Stones",
                    "summary": "Raridade, slots e pedras elementais",
                    "description": "Identificação progressiva, slots, ferramentas e bônus das elemental stones.",
                    "image": "assets/media/menu/stones-guia-completo.gif",
                    "keywords": "rarity elemental stones system raridade rare epic legendary mystic slots identification potion progressivo chance remover rarity mystic hammer precious metal gold bar elemental core bags hunts divergence store inbox"
                },
                {
                    "url": "reliquary-system.html",
                    "title": "Reliquary",
                    "summary": "81 níveis de progressão com Kron Cubes",
                    "description": "Progressao com 81 niveis, itens, gold e Kron Cubes por faixa.",
                    "image": "assets/media/reliquary/arcane-kube.png",
                    "keywords": "reliquary relicary kron cube arcane empowered ascended inicial intermediario avancado bonus permanente hp mana loot treino xp skills enchanted dodge"
                },
                {
                    "url": "sistema-de-craft.html",
                    "title": "Sistema de Craft",
                    "summary": "Receitas, trinkets, anéis e amuletos",
                    "description": "Receitas e materiais de upgrades, trinkets, anéis, amuletos, Ironblood Backpack e utilitários. Itens T1 level 800+ em breve.",
                    "image": "assets/media/menu/sistema-de-craft.gif",
                    "keywords": "craft materiais tokens barras essencias upgrade custo sanguine grand sanguine corrupted void ancient void razor hatchet battleaxe cudgel bludgeon bow crossbow rod coil claws megalomania divergence trinket v1 v2 v3 buff stone critical stone leech stone badge slots monk knight paladin sorcerer druid rings amulets aneis amuletos burningfrost poisonstorm saintdying sigil pendulet ring amulet lords ironblood poison lothlorien corrupted backpack upgrade stone lesser greater fragment double task scroll dust bottle refill tool tier transfer T1 level 800 em breve"
                },
                {
                    "url": "upgrade-stones.html",
                    "title": "Upgrade Stones",
                    "summary": "Chances, limites e efeitos dos upgrades",
                    "description": "Chances de sucesso, limites e efeitos das Upgrade Stones em armas, wands e rods elegíveis.",
                    "image": "assets/media/items-wiki/Craft/upgrade stone lvl 1.gif",
                    "keywords": "upgrade stones pedras chances sucesso level lvl 1 2 3 4 armas wand rod aprimorar +12"
                },
                {
                    "url": "upgrade-potions.html",
                    "title": "Upgrade Potions",
                    "summary": "Upgrade Potions e Spell Badges",
                    "description": "Upgrade Potions, Spell Badges e Golden Raid Tokens no NPC Avalorium Character Upgrade.",
                    "image": "assets/media/character-upgrades/character-upgrades.gif",
                    "keywords": "upgrade potions potion reflect cura fatal momentum ruse transcendence spell badge trinket badges golden raid token miniboss hunting task shop zahir 1500 task points 40kk safezone forja tier 10 npc avalorium character upgrade"
                },
                {
                    "url": "character-upgrades.html",
                    "title": "Character Upgrades",
                    "summary": "5 bônus permanentes de até +20%",
                    "description": "Spell Heal, Potion Heal, Skill Gain, Exp Gain e Loot Gain: custos, chances, Upgrade Tokens, Upgrade Token Bag e simulador.",
                    "image": "assets/media/character-upgrades/items/upgrade-character-badges.png",
                    "keywords": "character upgrades upgrade !upgrade spell heal potion heal skill gain exp gain loot gain experiencia loot skills magic level upgrade token bag tokens troca 3:1 exalted core elemental core chance gold banco devolve divergence bau pacotes de apoio simulador badges",
                    "badge": "novo"
                },
                {
                    "url": "dark-totem-daily.html",
                    "title": "Dark Totem Daily",
                    "summary": "Boss diário das 20h com loot por dano",
                    "description": "Boss diário das 20h: loot geral, Rewards de maior dano e sorteio, e Special Invasion Map.",
                    "image": "assets/media/menu/dark-totem-daily.gif",
                    "keywords": "dark totem daily boss evento loot geral rewards top damage sorteio special invasion map mapa summon boss 5 minutos carlin thais darashia ankrahmun edron"
                },
                {
                    "url": "monster-hunter.html",
                    "title": "Monster Hunter",
                    "summary": "Caça à criatura sorteada com ranking",
                    "description": "Evento de caça com criatura sorteada, ranking por abates e recompensas especiais.",
                    "image": "assets/media/items-wiki/Consumables/more points wheel.gif",
                    "keywords": "monster hunter evento caça caca criatura sorteada ranking abates recompensa horário horario monsterhunter"
                },
                {
                    "url": "roulette-system.html",
                    "title": "Roulette",
                    "summary": "Roleta, slots e Roulette Tokens",
                    "description": "Roleta, Slot Machines, Roulette Token e recompensas da Season 1.",
                    "image": "assets/media/roulette-system/63110-roulette-token.gif",
                    "keywords": "Roulette roleta roulette machine slot machines season 1 roulette token safezone roleta classica spin turbo recompensas chance"
                },
                {
                    "url": "rune-system.html",
                    "title": "Enchanted Refil",
                    "summary": "Refils e Enchanted Tables por vocação",
                    "description": "Enchanted Tables, refils, produção por vocação e bônus de combate.",
                    "image": "assets/media/menu/rune-system.gif",
                    "keywords": "Enchanted Refil rune enchanted table refil potion ammo vocacao"
                },
                {
                    "url": "voucher-system.html",
                    "title": "Voucher",
                    "summary": "Bônus temporários de EXP, loot e skill",
                    "description": "Ative, pause e controle bônus temporários de EXP, loot, skills, bestiary, task kill e stamina protegida.",
                    "image": "assets/media/voucher-system/golden-newspaper.gif",
                    "keywords": "voucher vouchers comando !voucher exp loot skills bestiary task kill stamina protegida free vip pausar reativar tempo restante kit semanal"
                },
                {
                    "url": "hireling-enchanter.html",
                    "title": "Hireling Enchanter",
                    "summary": "Produção automática de itens enchanted",
                    "description": "Produção automática de itens enchanted, progresso offline, tiers de maestria e Workshop Slots.",
                    "image": "assets/media/hireling-enchanter/hireling-enchanter.png",
                    "keywords": "hireling enchanter enchanted produção producao offline maestria tier workshop slot house store tibia coins armazem ciclos fabricacao"
                },
                {
                    "url": "castle-war.html",
                    "title": "Castle War",
                    "summary": "Guerra diária de guilds pelo trono",
                    "description": "Evento diário de guilds pelo trono: pontuação, Blood Coins, bônus, outfit e Guildhouse PVP.",
                    "image": "assets/media/castle-war/castle-war-icon-transparent.png",
                    "keywords": "castle war guild guerra trono 21:30 100 pontos blood coin guildhouse pvp outfit castle warrior bonus experiencia loot treino"
                },
                {
                    "url": "animus-mastery-soulpit.html",
                    "title": "Animus Mastery & SoulPit",
                    "summary": "Animus Mastery, Soul Cores e SoulPit",
                    "description": "Animus, Anonymous Mastery, Soul Cores e bônus de experiência.",
                    "image": "assets/media/menu/animus-mastery-soulpit.gif",
                    "keywords": "animus mastery anonymous custom soul core soulpit soul pit prism fiendish experiencia exp customizadas obelisco void netherbound fallen usurpers true asuras sanctum firen firzen frezee exiva moe res radar portable"
                }
            ]
        },
        {
            "id": "server-info",
            "title": "Server Info",
            "icon": "info",
            "description": "Regras, comandos e utilidades do servidor.",
            "pages": [
                {
                    "url": "exalted-forge.html",
                    "title": "Tiers",
                    "summary": "Bônus por tier, fusão e convergence",
                    "description": "Bônus por tier de equipamentos e Spell Badges, fusão e convergence na forja do Avalorium.",
                    "image": "assets/media/exalted-forge/exalted-core.gif",
                    "keywords": "tiers exalted exaltation forge forja core tier fusao transferencia convergence dust onslaught ruse momentum transcendence amplification botas arma armadura capacete pernas stone badge spell badge trinket bonus dano magia"
                },
                {
                    "url": "cadeia.html",
                    "title": "Cadeia",
                    "summary": "Penas, fianças e o Jail Warden",
                    "description": "Penas administrativas, valores de fiança, Jail Warden, recursos bloqueados e comandos.",
                    "image": "assets/media/cadeia/prisoner.png",
                    "keywords": "cadeia prisao jail jailtime warnings jail warden fianca gold tibia coin tc pena cela preso"
                },
                {
                    "url": "comandos-do-servidor.html",
                    "title": "Comandos do Servidor",
                    "summary": "Todos os comandos por categoria",
                    "description": "Lista completa de comandos, organizada por categoria e função.",
                    "image": "assets/media/menu/comandos-do-servidor.gif",
                    "keywords": "commands comandos serverinfo online deposit withdraw badge vip autoloot"
                },
                {
                    "url": "stamina.html",
                    "title": "Stamina",
                    "summary": "Faixas, recuperação e Stamina Bottle",
                    "description": "Faixas de stamina, recuperação, banheiras e quest de Stamina Bottle e Extension.",
                    "image": "assets/media/items-wiki/Consumables/stamina bottler.gif",
                    "keywords": "stamina bottle bottler extension quest ticket 100kk cooldown 24h banheira bath recovery recuperacao pz house training dummy premium experiencia"
                },
                {
                    "url": "aumento-das-taints.html",
                    "title": "Aumento das Taints",
                    "summary": "Bônus de XP e loot por taint",
                    "description": "Taints de Soul War, Sanguine, Hazard, Void Hazard e Radiant: bônus de XP, loot e chance de Devoted.",
                    "image": "assets/media/taints/goshnar-taint.gif",
                    "keywords": "aumento taints soul war goshnar sanguine rotten blood bakragore hazard gnomprona void hazard radiant hunts devoted moon tainter npc experiencia loot party"
                },
                {
                    "url": "draeven.html",
                    "title": "Draeven",
                    "summary": "Quebre, compre e evolua equipamentos T1",
                    "description": "NPC Draeven: quebre equipamentos T1, compre um T1 específico com planos e evolua peças para T2.",
                    "image": "assets/media/draeven/draeven-icon.png",
                    "keywords": "dreaven draeven essence extractor BIS T1 quebrar comprar plano plan of t1 weapon plan of t1 armor set evolved magician orb precious refined bar fallen usurpers azkalon forja T2 gold tokens"
                }
            ]
        },
        {
            "id": "hunts",
            "title": "Hunt Custom",
            "icon": "hunt",
            "description": "Áreas de caça exclusivas, do level 300 ao 1.200.",
            "overview": {
                "url": "hunts-custom.html",
                "title": "Hunts Custom",
                "summary": "Índice das sete hunts exclusivas",
                "description": "Índice das sete hunts custom, com páginas individuais de acesso, criaturas, resistências e loot.",
                "image": "assets/media/hunts-custom/menu/firzen.png",
                "keywords": "hunts custom sanctum fire ice firzen frezee firen pyramid asuras true cursed blessed enrage outer void netherbound zythar fallen usurpers azkalon criaturas dano resistencias loot boss vip hazard"
            },
            "pages": [
                {
                    "url": "sanctum-of-fire-ice.html",
                    "title": "Sanctum of Fire & Ice",
                    "description": "Hunt custom de level 300 com Frezee, Firen e Firzen: dano, resistências e loot.",
                    "image": "assets/media/hunts-custom/menu/freezee.png",
                    "keywords": "sanctum fire ice elf frezee firen firzen level 300 vip hunt custom loot",
                    "meta": "Level 300 · Frezee, Firen e Firzen"
                },
                {
                    "url": "new-elfs-firzen.html",
                    "title": "New Elfs Firzen",
                    "description": "Hunt de level 800 e hazard 10 com Frezee, Firen e Firzen.",
                    "image": "assets/media/hunts-custom/menu/firzen.png",
                    "keywords": "new elfs firzen level 800 hazard 10 frezee firen vip hunt custom loot",
                    "meta": "Level 800 · Hazard 10"
                },
                {
                    "url": "pyramid-of-azhrkhal-three-asuras.html",
                    "title": "Pyramid of Azhr'khal",
                    "description": "Hunt de level 900 e hazard 10 com as três True Asuras.",
                    "image": "assets/media/hunts-custom/menu/true-cursed-asura.png",
                    "keywords": "pyramid azhr khal asuras true cursed blessed enrage level 900 hazard 10 vip hunt custom loot",
                    "meta": "Level 900 · Asuras verdadeiras"
                },
                {
                    "url": "void-corruption-depths-outer-void.html",
                    "title": "Void Corruption Depths — Outer Void",
                    "description": "Hunt de level 1.000 e hazard 12 com Ravager, Brute e Riftcaster.",
                    "image": "assets/media/hunts-custom/menu/void-demon-ravager.png",
                    "keywords": "outer void corruption depths ravager brute riftcaster level 1000 hazard 12 vip hunt custom loot",
                    "meta": "Level 1.000 · Hazard 12"
                },
                {
                    "url": "void-corruption-depths-inner-netherbound.html",
                    "title": "Void Corruption Depths — Netherbound",
                    "description": "Hunt de level 1.000 e hazard 12 com criaturas Netherbound e o boss Zy'Thar.",
                    "image": "assets/media/hunts-custom/menu/netherbound-demon.png",
                    "keywords": "netherbound void corruption depths demon dragon brain zy thar level 1000 hazard 12 vip hunt custom loot",
                    "meta": "Level 1.000 · Hazard 12 · Zy’Thar"
                },
                {
                    "url": "the-fallen-usurpers.html",
                    "title": "The Fallen Usurpers",
                    "description": "Hunt de level 1.200 e hazard 10 com os Fallen Usurpers e o boss Azkalon.",
                    "image": "assets/media/hunts-custom/menu/fallen-usurper-knight.png",
                    "keywords": "fallen usurpers knight archer warlock commander lion beast azkalon level 1200 hazard 10 vip hunt custom loot",
                    "meta": "Level 1.200 · Hazard 10 · Azkalon"
                },
                {
                    "url": "vaelor.html",
                    "title": "Vaelor",
                    "summary": "Cinco guerreiros, um por vocação",
                    "description": "Hunt custom com cinco guerreiros da ordem de Vaelor, um por vocação: dano, resistências e loot de cada criatura.",
                    "image": "assets/media/hunts-custom/vaelor/vaelor-executor.png",
                    "keywords": "vaelor executor sage arcanist disciple ranger hunt custom vip agony plasma golden mask lunar ascension orb",
                    "meta": "5 criaturas · VIP",
                    "badge": "novo"
                }
            ]
        },
        {
            "id": "scripts",
            "title": "Scripts",
            "icon": "code",
            "description": "Scripts e downloads do Fabio Rockeiro para ZeroBot.",
            "pages": [
                {
                    "url": "fabio-rockeiro-scripts.html",
                    "title": "Scripts Fabio Rockeiro",
                    "summary": "FabioRockeiroBOT e Party Plus para ZeroBot",
                    "description": "Baixe o FabioRockeiroBOT atualizado para ZeroBot e conheça o Party Plus: escolha entre Líder e Membro, adicione jogadores visíveis pelo painel e automatize convites ou aceites.",
                    "image": "assets/media/scripts-zerobot/fabio-rockeiro-bot-icon.png",
                    "keywords": "fabio rockeiro bot scripts downloads zerobot instalar rune portable runas arrow quiver flecha forja slivers exalted core dust follow reset fps x-log reconectar fungo gnoprona party plus lider membro convite aceitar jogadores visiveis fire bomb fogo no pe cooldown gif twitch live parceria discord"
                }
            ]
        }
    ],
};
