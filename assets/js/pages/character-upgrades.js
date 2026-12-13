// Character Upgrades: simulador de evolução, troca 3:1 e abertura de Upgrade Token Bags.
(() => {
    const M = 'assets/media/character-upgrades/items/';
    const KK = 1e6;
    const TIERS = {
        green: { label: 'Verde', tokens: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5], gold: [70, 90, 120, 155, 200, 260, 340, 440, 570, 740], chance: [100, 100, 95, 90, 85, 80, 70, 60, 50, 40] },
        yellow: { label: 'Amarelo', tokens: [2, 2, 3, 4, 5, 6, 7, 8, 9, 10], gold: [150, 195, 255, 330, 430, 560, 725, 940, 1220, 1590], chance: [100, 95, 90, 85, 75, 65, 55, 45, 40, 35] },
        red: { label: 'Vermelho', tokens: [3, 4, 5, 7, 8, 10, 12, 14, 17, 20], gold: [300, 390, 510, 660, 860, 1110, 1450, 1880, 2450, 3180], chance: [100, 90, 85, 75, 65, 55, 45, 35, 30, 25] },
    };
    const TYPES = [
        { key: 'spell', name: 'Spell Heal', tier: 'green', slug: 'spell-heal', desc: 'Cura das suas magias e runas de cura.' },
        { key: 'potion', name: 'Potion Heal', tier: 'green', slug: 'potion-heal', desc: 'Vida e mana das potions.' },
        { key: 'skill', name: 'Skill Gain', tier: 'yellow', slug: 'skill-gain', desc: 'Skills e magic level.' },
        { key: 'exp', name: 'Exp Gain', tier: 'red', slug: 'exp-gain', desc: 'Experiência ganha.' },
        { key: 'loot', name: 'Loot Gain', tier: 'red', slug: 'loot-gain', desc: 'Chance de loot.' },
    ];

    const q = (sel, scope = document) => scope.querySelector(sel);
    const sum = arr => arr.reduce((s, v) => s + v, 0);
    const num = (v, d = 2) => v.toLocaleString('pt-BR', { maximumFractionDigits: d });
    const gold = v => (v >= 1e9 ? num(v / 1e9, 3) + 'kkk' : v >= 1e6 ? num(v / 1e6, 1) + 'kk' : num(v));
    const pct = v => num(v, 1) + '%';
    const tokenName = t => `upgrade ${t.key} token`;
    const img = (file, alt = '', cls = 'cx-sprite', size = 32) =>
        `<img class="${cls}" src="${M}${file}.png" alt="${alt}" width="${size}" height="${size}">`;
    const tokenImg = (t, cls, size) => img(`token-${t.slug}`, tokenName(t), cls, size);
    const badgeImg = (t, cls, size) => img(`badge-${t.slug}`, '', cls, size);
    const roll = () => 1 + Math.floor(Math.random() * 100);

    // ---------- Simulador ----------
    const root = q('[data-cx-sim]');
    if (root) {
        const list = q('[data-cx-list]', root);
        const detail = q('[data-cx-detail]', root);
        const result = q('[data-cx-result]', root);
        const stats = q('[data-cx-stats]', root);
        const useExalted = q('[data-cx-exalted]', root);
        const useElemental = q('[data-cx-elemental]', root);
        const btnUpgrade = q('[data-cx-upgrade]', root);
        const btnUntil = q('[data-cx-until]', root);
        let sel = 3;
        let sim;

        const reset = () => {
            sim = { levels: [0, 0, 0, 0, 0], tries: 0, fails: 0, tokens: 0, paid: 0, back: 0, exalted: 0, elemental: 0 };
            result.textContent = '';
            result.className = 'cx-sim-result';
            render();
        };

        function render() {
            list.innerHTML = TYPES.map((t, i) => {
                const l = sim.levels[i];
                const mini = Array.from({ length: 10 }, (_, k) => `<i class="${k < l ? 'on' : ''}"></i>`).join('');
                return `<button type="button" class="cx-item cx-${t.tier}" data-i="${i}" aria-pressed="${i === sel}">${badgeImg(t)}<span><b>${t.name}<small>${l}/10 · +${l * 2}%</small></b><span class="cx-mini" aria-hidden="true">${mini}</span></span></button>`;
            }).join('');

            const t = TYPES[sel];
            const d = TIERS[t.tier];
            const l = sim.levels[sel];
            const max = l >= 10;
            const levels = d.chance.map((c, i) =>
                `<span class="${i < l ? 'done' : i === l ? 'next' : ''}" title="Nível ${i + 1}: ${d.tokens[i]} tokens + ${gold(d.gold[i] * KK)} · chance ${c}%">${(i + 1) * 2}%</span>`).join('');

            let next = '<p class="cx-max">Nível máximo alcançado (+20%).</p>';
            if (!max) {
                const base = d.chance[l];
                const chance = Math.min(100, base + (useExalted.checked && base < 100 ? 5 : 0));
                next = `<div class="cx-next">
                    <div>${tokenImg(t)}<span><b>${d.tokens[l]}x</b> ${tokenName(t)}</span></div>
                    <div>${img('gold-coin', '')}<span><b>${gold(d.gold[l] * KK)}</b> de gold</span></div>
                    <div class="cx-chance"><small>Chance nível ${l + 1}</small><strong>${chance}%</strong></div>
                </div>`;
            }
            detail.innerHTML = `<div class="cx-detail-head">${badgeImg(t, 'cx-sprite cx-x2', 64)}${tokenImg(t, 'cx-sprite cx-x2', 64)}<div><h3>${t.name}</h3><p>${t.desc} Bônus atual: <strong class="cx-green">+${l * 2}%</strong></p></div><span class="cx-cat cx-${t.tier}">Categoria: ${d.label}</span></div>
                <div class="cx-levels" aria-label="Nível ${l} de 10">${levels}</div>${next}`;

            const noCore = max || d.chance[l] >= 100;
            useExalted.disabled = useElemental.disabled = noCore;
            btnUpgrade.disabled = btnUntil.disabled = max;
            stats.innerHTML = `<span>Tentativas: <b>${sim.tries}</b></span><span>Falhas: <b class="bad">${sim.fails}</b></span><span>Tokens gastos: <b>${sim.tokens}</b></span><span>Gold gasto: <b class="gold">${gold(sim.paid - sim.back)}</b></span><span>Devolvido ao banco: <b>${gold(sim.back)}</b></span><span>Cores usados: <b>${sim.exalted} Exalted, ${sim.elemental} Elemental</b></span>`;
        }

        function attempt() {
            const t = TYPES[sel];
            const d = TIERS[t.tier];
            const l = sim.levels[sel];
            const base = d.chance[l];
            const useX = base < 100 && useExalted.checked;
            const useE = base < 100 && useElemental.checked;
            const chance = Math.min(100, base + (useX ? 5 : 0));
            const cost = d.gold[l] * KK;
            sim.tries++;
            sim.paid += cost;
            sim.exalted += useX;
            sim.elemental += useE;
            if (roll() <= chance) {
                sim.levels[sel]++;
                sim.tokens += d.tokens[l];
                return { ok: true, text: `Sucesso! ${t.name} nível ${l + 1} (+${(l + 1) * 2}%).` };
            }
            let full = roll() <= 50;
            let saved = false;
            if (!full && useE && roll() <= 25) full = saved = true;
            const refund = full ? cost : cost / 2;
            sim.fails++;
            sim.back += refund;
            return { ok: false, text: `Falhou (chance ${pct(chance)}). Tokens mantidos e ${gold(refund)} (${full ? 100 : 50}%) devolvidos ao banco.${saved ? ' O Elemental Core garantiu a devolução total!' : ''}` };
        }

        const show = (r, extra = '') => {
            result.className = `cx-sim-result ${r.ok ? 'ok' : 'bad'}`;
            result.textContent = r.text + extra;
            void result.offsetWidth;
            result.classList.add('flash');
            render();
        };

        list.addEventListener('click', event => {
            const btn = event.target.closest('[data-i]');
            if (!btn) return;
            sel = Number(btn.dataset.i);
            result.textContent = '';
            render();
            q(`[data-i="${sel}"]`, list).focus();
        });
        useExalted.addEventListener('change', render);
        btnUpgrade.addEventListener('click', () => show(attempt()));
        btnUntil.addEventListener('click', () => {
            let r;
            let n = 0;
            do { r = attempt(); n++; } while (!r.ok);
            show(r, ` Tentativas: ${n}.`);
        });
        q('[data-cx-reset]', root).addEventListener('click', reset);
        reset();
    }

    // ---------- Troca 3:1 ----------
    const from = q('[data-cx-from]');
    const to = q('[data-cx-to]');
    const times = q('[data-cx-times]');
    const out = q('[data-cx-exout]');
    if (from && to && times && out) {
        const exchange = () => {
            const a = TYPES[from.value];
            const b = TYPES[to.value];
            const n = Math.max(1, Math.min(1000, Math.floor(Number(times.value)) || 1));
            out.textContent = a === b
                ? 'Escolha dois tokens diferentes.'
                : `Você entrega ${n * 3} ${tokenName(a)} e recebe ${n} ${tokenName(b)}.`;
        };
        [from, to, times].forEach(el => el.addEventListener('input', exchange));
        exchange();
    }

    // ---------- Upgrade Token Bag ----------
    const bag = q('[data-cx-bag]');
    if (bag) {
        const drops = q('[data-cx-drops]', bag);
        const count = q('[data-cx-count]', bag);
        const total = q('[data-cx-total]', bag);
        let got = [0, 0, 0, 0, 0];
        const open = n => {
            if (!n) {
                got = [0, 0, 0, 0, 0];
                drops.innerHTML = '';
            } else {
                const last = [];
                for (let i = 0; i < n; i++) {
                    const k = Math.floor(Math.random() * 5);
                    got[k]++;
                    last.push(k);
                }
                drops.innerHTML = last.slice(-20).map(k => tokenImg(TYPES[k])).join('') + (n > 20 ? `<span>+${n - 20}</span>` : '');
            }
            const all = sum(got);
            count.innerHTML = TYPES.map((t, i) => `<div class="cx-${t.tier}">${tokenImg(t)}<b>${got[i]}</b><span>${all ? pct(got[i] * 100 / all) : '—'}</span></div>`).join('');
            total.textContent = `Bags abertas no simulador: ${all}`;
        };
        bag.querySelectorAll('[data-cx-open]').forEach(btn => btn.addEventListener('click', () => open(Number(btn.dataset.cxOpen))));
        open(0);
    }
})();
