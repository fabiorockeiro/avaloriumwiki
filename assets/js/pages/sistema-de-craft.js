// Sistema de Craft: ícones de materiais e atributos, seções recolhíveis no celular,
// sprites de trinkets por vocação e imagens das armas Ancient Void.
// Carregado somente por sistema-de-craft.html.
(function () {
    'use strict';

    const craftMaterialIcons = [
        { pattern: /\bironblood backpack\b/i, image: 'assets/media/craft-utilities/ironblood.png' },
        { pattern: /\bpoison backpack\b/i, image: 'assets/media/craft-utilities/poison.png' },
        { pattern: /\blothlorien backpack\b/i, image: 'assets/media/craft-utilities/lothlorien.png' },
        { pattern: /\bcorrupted backpack\b/i, image: 'assets/media/craft-utilities/corrupted.png' },
        { pattern: /\bgold tokens?\b/i, image: 'assets/media/items-wiki/Craft/Gold_Token.gif' },
        { pattern: /\b\d+\s*k{2,3}s?\b|\bcrystal coins?\b/i, image: 'assets/media/items-wiki/Craft/Crystal_Coin.gif' },
        { pattern: /\bsilver tokens?\b/i, image: 'assets/media/items-wiki/Craft/Silver_Token.gif' },
        { pattern: /\bwarzone tokens?\b/i, image: 'assets/media/items-wiki/Craft/expert wz token.gif' },
        { pattern: /\bdivergence tokens?\b/i, image: 'assets/media/items-wiki/Others/divergence token.gif' },
        { pattern: /\bboss tokens?\b/i, image: 'assets/media/items-wiki/Others/boss token.gif' },
        { pattern: /\bhard task tokens?\b/i, image: 'assets/media/items-wiki/Others/task token.gif' },
        { pattern: /\btask tokens?\b/i, image: 'assets/media/items-wiki/Others/task token.gif' },
        { pattern: /\bmajor crystalline tokens?\b/i, image: 'assets/media/items-wiki/Craft/Major_Crystalline_Token.gif' },
        { pattern: /\bgreater fragments?\b/i, image: 'assets/media/craft-progression/fragments/greater-fragment.gif' },
        { pattern: /\blesser fragments?\b/i, image: 'assets/media/craft-progression/fragments/lesser-fragment.gif' },
        { pattern: /\bexalted cores?\b/i, image: 'assets/media/craft-progression/materials/exalted-core.gif' },
        { pattern: /\bpiece of massacre.+shell\b/i, image: 'assets/media/craft-progression/materials/piece-of-massacres-shell.gif' },
        { pattern: /\bmr\. punish.+handcuffs\b/i, image: 'assets/media/craft-progression/materials/mr-punishs-handcuffs.gif' },
        { pattern: /\bdracola.+eye\b/i, image: 'assets/media/craft-progression/materials/dracolas-eye.gif' },
        { pattern: /\bhandmaiden.+protector\b/i, image: 'assets/media/craft-progression/materials/handmaidens-protector.gif' },
        { pattern: /\bimperor.+trident\b/i, image: 'assets/media/craft-progression/materials/imperors-trident.gif' },
        { pattern: /\bplasmother.+remains\b/i, image: 'assets/media/craft-progression/materials/plasmothers-remains.gif' },
        { pattern: /\bcountess sorrow.+frozen tear\b/i, image: 'assets/media/craft-progression/materials/countess-sorrows-frozen-tear.gif' },
        { pattern: /\bdemonic essence\b/i, image: 'assets/media/craft-progression/materials/demonic-essence.gif' },
        { pattern: /\btainted hearts?\b/i, image: 'assets/media/items-wiki/Craft/Tainted_Heart.gif' },
        { pattern: /\bdarklight hearts?\b/i, image: 'assets/media/items-wiki/Craft/Darklight_Heart.gif' },
        { pattern: /\bthe essence of murcion\b/i, image: 'assets/media/items-wiki/Craft/the essence of Murcion.gif' },
        { pattern: /\bthe essence of ichgahal\b/i, image: 'assets/media/items-wiki/Craft/the essence of Ichgahal.gif' },
        { pattern: /\bthe essence of vemiath\b/i, image: 'assets/media/items-wiki/Craft/the essence of Vemiath.gif' },
        { pattern: /\bthe essence of chagorz\b/i, image: 'assets/media/items-wiki/Craft/the essence of Chagorz.gif' },
        { pattern: /\bchalice of energy\b/i, image: 'assets/media/items-wiki/Craft/energy chalice.gif' },
        { pattern: /\bchalice of death\b/i, image: 'assets/media/items-wiki/Craft/deathchalice.gif.gif' },
        { pattern: /\bchalice of earth\b/i, image: 'assets/media/items-wiki/Craft/earthchalice.gif' },
        { pattern: /\bchalice of ice\b/i, image: 'assets/media/items-wiki/Craft/icechalice.gif' },
        { pattern: /\bchalice of holy\b/i, image: 'assets/media/items-wiki/Craft/holychalice.gif' },
        { pattern: /\bchalice of physical\b/i, image: 'assets/media/items-wiki/Craft/physicalchalice.gif' },
        { pattern: /\bchalice of fire\b/i, image: 'assets/media/items-wiki/Craft/firechalice.gif' },
        { pattern: /\bprecious metal bars?\b/i, image: 'assets/media/items-wiki/Craft/precious metal bar.gif' },
        { pattern: /\bprecious gold bars?\b/i, image: 'assets/media/items-wiki/Craft/precious gold bar.gif' },
        { pattern: /\belemental cores?\b/i, image: 'assets/media/items-wiki/Craft/elemental_core.gif' },
        { pattern: /\bsanguine upgrade\b/i, image: 'assets/media/items-wiki/Craft/sanguine upgrade.gif' },
        { pattern: /\bupgrade stones? lvl 1\b/i, image: 'assets/media/items-wiki/Craft/upgrade stone lvl 1.gif' },
        { pattern: /\bupgrade stones? lvl 2\b/i, image: 'assets/media/items-wiki/Craft/upgrade stone lvl 2.gif' },
        { pattern: /\bupgrade stones? lvl 3\b/i, image: 'assets/media/items-wiki/Craft/upgrade stone lvl 3.gif' },
        { pattern: /\bupgrade stones? lvl 4\b/i, image: 'assets/media/items-wiki/Craft/upgrade stone lvl 4.gif' },
        { pattern: /\bburningfrost sigil\b/i, image: 'assets/media/items-wiki/Craft/burningfrost sigil.gif' },
        { pattern: /\bpoisonstorm sigil\b/i, image: 'assets/media/items-wiki/Craft/poisonstorm sigil.gif' },
        { pattern: /\bsaintdying sigil\b/i, image: 'assets/media/items-wiki/Craft/saintdying sigil.gif' },
        { pattern: /\bburningfrost pendulet\b/i, image: 'assets/media/items-wiki/Craft/burningfrost pendulet.gif' },
        { pattern: /\bpoisonstorm pendulet\b/i, image: 'assets/media/items-wiki/Craft/poisonstorm pendulet.gif' },
        { pattern: /\bsaintdying pendulet\b/i, image: 'assets/media/items-wiki/Craft/saintdying pendulet.gif' },
        { pattern: /\bdamage ring of fire\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-fire.gif' },
        { pattern: /\bdamage ring of ice\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-ice.gif' },
        { pattern: /\bdamage ring of earth\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-earth.gif' },
        { pattern: /\bdamage ring of energy\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-energy.gif' },
        { pattern: /\bdamage ring of holy\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-holy.gif' },
        { pattern: /\bdamage ring of death\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-death.gif' },
        { pattern: /\bdamage ring of physical\b/i, image: 'assets/media/accessory-craft/damage/damage-ring-physical.gif' },
        { pattern: /\bdamage amulet of fire\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-fire.gif' },
        { pattern: /\bdamage amulet of ice\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-ice.gif' },
        { pattern: /\bdamage amulet of earth\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-earth.gif' },
        { pattern: /\bdamage amulet of energy\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-energy.gif' },
        { pattern: /\bdamage amulet of holy\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-holy.gif' },
        { pattern: /\bdamage amulet of death\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-death.gif' },
        { pattern: /\bdamage amulet of physical\b/i, image: 'assets/media/accessory-craft/damage/damage-amulet-physical.gif' },
        { pattern: /\bdefense ring of death\b/i, image: 'assets/media/items-wiki/Craft/defring1.gif' },
        { pattern: /\bdefense ring of energy\b/i, image: 'assets/media/items-wiki/Craft/defring2.gif' },
        { pattern: /\bdefense ring of holy\b/i, image: 'assets/media/items-wiki/Craft/defring3.gif' },
        { pattern: /\bdefense ring of ice\b/i, image: 'assets/media/items-wiki/Craft/defring4.gif' },
        { pattern: /\bdefense ring of fire\b/i, image: 'assets/media/items-wiki/Craft/defring5.gif' },
        { pattern: /\bdefense ring of earth\b/i, image: 'assets/media/items-wiki/Craft/defring6.gif' },
        { pattern: /\bdefense amulet of fire\b/i, image: 'assets/media/items-wiki/Craft/defamulet3.gif' },
        { pattern: /\bdefense amulet of holy\b/i, image: 'assets/media/items-wiki/Craft/defamulet4.gif' },
        { pattern: /\bdefense amulet of energy\b/i, image: 'assets/media/items-wiki/Craft/defamulet5.gif' },
        { pattern: /\bdefense amulet of death\b/i, image: 'assets/media/items-wiki/Craft/defamuletdeath.gif' },
        { pattern: /\bdefense amulet of earth\b/i, image: 'assets/media/items-wiki/Craft/defamuletearth.gif' },
        { pattern: /\bdefense amulet of ice\b/i, image: 'assets/media/items-wiki/Craft/defamuletice.gif' },
    ];


    function getCraftMaterialIcon(material) {
        const icon = craftMaterialIcons.find((item) => item.pattern.test(material));
        return icon ? icon.image : '';
    }

    const craftSectionLinks = [...document.querySelectorAll('.cv-section-nav a[href^="#"]')];
    const craftCollapsibleSections = [...document.querySelectorAll('[data-craft-collapse]')];
    const craftMobile = window.matchMedia('(max-width: 700px)');

    function setCraftSectionExpanded(section, expanded) {
        const heading = section.querySelector(':scope > :is(.cv-heading,.ct-heading,.cu-heading)');
        const button = heading?.querySelector('.craft-collapse-toggle');
        section.classList.toggle('is-collapsed', craftMobile.matches && !expanded);
        [...section.children].forEach((child) => {
            if (child !== heading) child.hidden = craftMobile.matches && !expanded;
        });
        if (button) button.setAttribute('aria-expanded', String(!craftMobile.matches || expanded));
    }

    function revealCraftTarget(target) {
        const section = target?.closest('[data-craft-collapse]');
        if (section) setCraftSectionExpanded(section, true);
    }

    craftCollapsibleSections.forEach((section, index) => {
        const heading = section.querySelector(':scope > :is(.cv-heading,.ct-heading,.cu-heading)');
        if (!heading) return;
        const title = heading.querySelector('h2')?.textContent.trim() || 'seção';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'craft-collapse-toggle';
        button.setAttribute('aria-label', `Alternar ${title}`);
        button.addEventListener('click', () => {
            setCraftSectionExpanded(section, button.getAttribute('aria-expanded') !== 'true');
        });
        heading.append(button);
        const hashTarget = location.hash ? section.querySelector(location.hash) : null;
        setCraftSectionExpanded(section, index === 0 || section.matches(location.hash || ':not(*)') || Boolean(hashTarget));
    });

    craftMobile.addEventListener('change', () => {
        craftCollapsibleSections.forEach((section, index) => setCraftSectionExpanded(section, index === 0));
    });

    craftSectionLinks.forEach((link) => {
        link.addEventListener('click', () => revealCraftTarget(document.querySelector(link.hash)));
    });

    window.addEventListener('hashchange', () => {
        if (location.hash) revealCraftTarget(document.querySelector(location.hash));
    });


    const craftAttributeSvgIcons = {
        shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="icon-base" d="M12 2.8 4 6v6.1c0 4.1 3.8 7.1 8 9.1 4.2-2 8-5 8-9.1V6l-8-3.2Z"/><path d="m8.5 12 2.3 2.4 4.8-5"/></svg>',
        weapon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 17.5-8-8L3 6V3h3l3.5 3.5 8 8"/><path d="m13 19 6-6M16 16l3 3"/></svg>',
        target: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
        life: '<svg class="icon-life" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8S5.3 10.8 5.3 15a6.7 6.7 0 0 0 13.4 0c0-4.2-6.7-12.2-6.7-12.2Z"/></svg>',
        mana: '<svg class="icon-mana" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8S5.3 10.8 5.3 15a6.7 6.7 0 0 0 13.4 0c0-4.2-6.7-12.2-6.7-12.2Z"/></svg>',
        magic: '<svg class="icon-magic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 11-11 2 2L6 22 4 20Z"/><path d="m18 2 .7 2.3L21 5l-2.3.7L18 8l-.7-2.3L15 5l2.3-.7L18 2Z"/><path d="M9 3v3M7.5 4.5h3M20 13v2M19 14h2"/></svg>',
        range: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
        deathAttack: '<svg class="icon-death-attack" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 11.2a6.5 6.5 0 1 1 13 0c0 2.4-1.1 4.3-3 5.5V21h-7v-4.3c-1.9-1.2-3-3.1-3-5.5Z"/><circle cx="9.3" cy="11.2" r="1.35"/><circle cx="14.7" cy="11.2" r="1.35"/><path d="m12 13.2-1 1.6h2l-1-1.6ZM9.5 18h5M11 18v3m2-3v3"/></svg>',
    };

    const elementColors = {
        fire: '#ff7048', energy: '#b069ff', death: '#eef2f7', earth: '#55c878',
        ice: '#70dcff', holy: '#ffd86b', physical: '#b8c0cc',
    };

    function getElementName(text) {
        return Object.keys(elementColors).find((element) => new RegExp(`\\b${element}\\b`, 'i').test(text)) || '';
    }

    function getElementSymbol(element) {
        const symbols = {
            fire: '<path d="M12 2.5c1.4 4.2 5.2 5.5 5.2 10.3A5.3 5.3 0 0 1 6.6 13c0-2.4 1.3-4.2 3.1-6l.5 4.1c2.1-2.3 2.5-5.2 1.8-8.6Z"/>',
            energy: '<path d="m13 2-7 12h5l-1 8 8-13h-5V2Z"/>',
            death: '<path d="M6 12a6 6 0 1 1 12 0v5H6v-5Z"/><circle cx="9.5" cy="11.5" r="1.2"/><circle cx="14.5" cy="11.5" r="1.2"/><path d="M10 17v-2m4 2v-2"/>',
            earth: '<path d="M20 3C9 3 3 9 6 17c8 3 14-4 14-14Z"/><path class="icon-cut" d="m4 21 11-11"/>',
            ice: '<path class="icon-cut" d="M12 2v20M3.5 7l17 10M3.5 17l17-10M9 4.5 12 7l3-2.5M9 19.5l3-2.5 3 2.5"/>',
            holy: '<circle cx="12" cy="12" r="4"/><path class="icon-cut" d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3"/>',
            physical: '<path d="M7 11V6a2 2 0 0 1 4 0v5-7a2 2 0 0 1 4 0v7-5a2 2 0 0 1 4 0v9l-4 6H9l-5-8a2 2 0 0 1 3-2Z"/>',
        };
        return symbols[element] || symbols.physical;
    }

    function getElementIcon(element, variant = 'plain') {
        const color = elementColors[element] || elementColors.physical;
        const symbol = getElementSymbol(element);
        if (variant === 'shield') {
            return `<svg class="icon-element icon-shield" style="--icon-color:${color}" viewBox="0 0 24 24" aria-hidden="true"><path class="icon-base" d="M12 2.5 4 5.8v6c0 4.2 3.8 7.3 8 9.4 4.2-2.1 8-5.2 8-9.4v-6l-8-3.3Z"/><g transform="translate(6 6) scale(.5)">${symbol}</g></svg>`;
        }
        return `<svg class="icon-element" style="--icon-color:${color}" viewBox="0 0 24 24" aria-hidden="true">${symbol}</svg>`;
    }

    document.querySelectorAll('.ac-family').forEach((family) => {
        family.open = true;
        family.querySelector('summary')?.addEventListener('click', (event) => event.preventDefault());
        family.querySelectorAll('.ac-element-name[data-element]').forEach((label) => {
            const icon = document.createElement('span');
            icon.className = 'ac-element-icon';
            icon.innerHTML = label.dataset.element === 'death'
                ? craftAttributeSvgIcons.deathAttack
                : getElementIcon(label.dataset.element);
            label.prepend(icon);
        });
    });

    function getMagicElementIcon(element) {
        return `<span class="icon-magic-up">${getElementIcon(element)}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5"/></svg></span>`;
    }

    function getCraftAttributeIcon(label, value) {
        const element = getElementName(`${label} ${value}`);
        if (/prote/i.test(label)) return element ? getElementIcon(element, 'shield') : craftAttributeSvgIcons.shield;
        if (/magic level/i.test(label) && element) return getMagicElementIcon(element);
        if (/ataque/i.test(label) && element === 'death') return craftAttributeSvgIcons.deathAttack;
        if ((/ataque|bond/i.test(label) || element) && element) return getElementIcon(element);
        if (/defesa|shield|dodge/i.test(label)) return craftAttributeSvgIcons.shield;
        if (/life leech/i.test(label)) return craftAttributeSvgIcons.life;
        if (/mana leech/i.test(label)) return craftAttributeSvgIcons.mana;
        if (/critical|hit|fatal/i.test(label)) return craftAttributeSvgIcons.target;
        if (/alcance|momentum/i.test(label)) return craftAttributeSvgIcons.range;
        if (/magic|mantra|transcendence/i.test(label)) return craftAttributeSvgIcons.magic;
        return craftAttributeSvgIcons.weapon;
    }

    document.querySelectorAll('.cv-attributes > div').forEach((attribute) => {
        const label = attribute.querySelector('dt');
        const value = attribute.querySelector('dd');
        if (!label || !value || label.querySelector('.cv-attribute-icon')) return;

        const icon = document.createElement('span');
        icon.className = 'cv-attribute-icon';
        icon.innerHTML = getCraftAttributeIcon(label.textContent.trim(), value.textContent.trim());
        label.prepend(icon);
    });

    document.querySelectorAll('#atributos-trinkets .ct-comparison tbody th[scope="row"]').forEach((label) => {
        if (label.querySelector('.cv-attribute-icon')) return;
        const text = label.textContent.trim();
        const values = [...label.parentElement.querySelectorAll('td')].map((cell) => cell.textContent.trim()).join(' ');
        const wrapper = document.createElement('span');
        wrapper.className = 'ct-attribute-label';
        const icon = document.createElement('span');
        icon.className = 'cv-attribute-icon';
        icon.innerHTML = getCraftAttributeIcon(text, values);
        const name = document.createElement('span');
        name.textContent = text;
        wrapper.append(icon, name);
        label.replaceChildren(wrapper);
    });

    const trinketVocationSprites = {
        monk: ['monk-v1.gif', 'monk-v2.gif', 'monk-v3.gif'],
        knight: ['knight-v1.gif', 'knight-v2.gif', 'knight-v3.gif'],
        paladin: ['paladin-v1.gif', 'paladin-v2.gif', 'paladin-v3.gif'],
        sorcerer: ['sorcerer-v1.gif', 'sorcerer-v2.gif', 'sorcerer-v3.gif'],
        druid: ['druid-v1.gif', 'druid-v2.gif', 'druid-v3.gif'],
    };

    Object.entries(trinketVocationSprites).forEach(([vocation, sprites]) => {
        const summary = document.querySelector(`#trinket-${vocation} > summary`);
        const version = summary?.querySelector('.ct-version-tag');
        if (!summary || !version || summary.querySelector('.ct-trinket-sprites')) return;
        const group = document.createElement('span');
        group.className = `ct-trinket-sprites ct-trinket-sprites--${vocation}`;
        group.setAttribute('aria-label', `Trinkets ${vocation} v1, v2 e v3`);
        sprites.forEach((sprite, index) => {
            const item = document.createElement('span');
            item.className = 'ct-trinket-version';
            const label = document.createElement('small');
            label.textContent = `v${index + 1}`;
            const image = document.createElement('img');
            image.src = `assets/media/trinket-craft/vocations/${sprite}`;
            image.alt = `Trinket ${vocation} v${index + 1}`;
            image.width = 44;
            image.height = 44;
            image.loading = 'lazy';
            item.append(label, image);
            group.append(item);
        });
        summary.insertBefore(group, version);
    });

    const ancientWeaponImages = {
        'Ancient Void Razor': 'ancient-void-razor.gif',
        'Ancient Void Hatchet': 'ancient-void-hatchet.gif',
        'Ancient Void Battleaxe': 'ancient-void-battleaxe.gif',
        'Ancient Void Cudgel': 'ancient-void-cudgel.gif',
        'Ancient Void Bludgeon': 'ancient-void-bludgeon.gif',
        'Ancient Void Bow': 'ancient-void-bow.gif',
        'Ancient Void Crossbow': 'ancient-void-crossbow.gif',
        'Ancient Void Rod': 'ancient-void-rod.gif',
        'Ancient Void Coil': 'ancient-void-coil.gif',
        'Ancient Void Claws': 'ancient-void-claws.gif',
    };

    document.querySelectorAll('.cv-weapon > header').forEach((header) => {
        const title = header.querySelector('h4');
        const filename = title ? ancientWeaponImages[title.textContent.trim()] : '';
        if (!filename || header.querySelector('.cv-weapon-image')) return;

        const image = document.createElement('img');
        image.className = 'cv-weapon-image';
        image.src = `assets/media/craft-progression/ancient-items/${filename}`;
        image.alt = '';
        image.width = 56;
        image.height = 56;
        image.loading = 'lazy';
        header.append(image);
    });


    // Preserve ingredient links and quantities when decorating the newer recipe lists.
    document.querySelectorAll('.craft-progression-page :is(.cv-materials, .ct-recipes ul) > li > :is(span, a)').forEach((label) => {
        if (label.querySelector('img')) return;
        const source = getCraftMaterialIcon(label.textContent);
        if (!source) return;
        const icon = document.createElement('img');
        icon.src = source;
        icon.alt = '';
        icon.width = 24;
        icon.height = 24;
        icon.loading = 'lazy';
        icon.className = 'craft-ingredient-icon';
        const text = document.createElement('span');
        while (label.firstChild) text.append(label.firstChild);
        label.classList.add('craft-ingredient-label');
        label.append(icon, text);
    });
})();
