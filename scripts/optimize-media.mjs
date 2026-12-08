// Gera versões leves das imagens pesadas da wiki, preservando animações (GIF → WebP animado).
//
//   npm run media            gera apenas o que falta ou está desatualizado
//   npm run media -- --force regera tudo
//
// Os originais nunca são alterados. As versões geradas ficam versionadas no Git,
// então o GitHub Pages não precisa executar este script.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { loadPages, pageSlug, root } from './lib/wiki-data.mjs';

const force = process.argv.includes('--force');

// Imagens de marca e destaques usados em várias páginas.
const jobs = [
    { src: 'assets/media/brand/avalorium-logo.png', out: 'assets/media/brand/avalorium-logo.webp', width: 600 },
    { src: 'assets/media/brand/avalorium-wordmark.png', out: 'assets/media/brand/avalorium-wordmark.webp', width: 1400 },
    { src: 'assets/media/brand/fenrir-guardian-clean-v2.png', out: 'assets/media/brand/fenrir-guardian.webp', width: 720 },
    { src: 'assets/media/brand/Background site.jpg', out: 'assets/media/brand/background.webp', width: 1920, quality: 70 },
    { src: 'assets/media/menu/sistema-de-craft.gif', out: 'assets/media/menu/sistema-de-craft.webp', width: 320 },
    { src: 'assets/media/menu/dark-totem-daily.gif', out: 'assets/media/menu/dark-totem-daily.webp', width: 320 },
];

// Miniaturas dos ícones de cada página (menus, home, busca e paleta de comandos).
// Ícones pequenos e leves continuam sendo usados no original.
const THUMB_SIZE = 128;
const THUMB_MIN_BYTES = 120 * 1024;

for (const page of loadPages().all) {
    const src = page.image;
    const stat = fs.statSync(path.join(root, src));
    if (stat.size < THUMB_MIN_BYTES) continue;
    jobs.push({ src, out: `assets/media/thumbs/${pageSlug(page.url)}.webp`, width: THUMB_SIZE, height: THUMB_SIZE, fit: 'contain' });
}

let generated = 0;
let savedBytes = 0;

for (const job of jobs) {
    const src = path.join(root, job.src);
    const out = path.join(root, job.out);
    if (!force && fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;

    fs.mkdirSync(path.dirname(out), { recursive: true });
    const meta = await sharp(src, { animated: true }).metadata();
    const frames = meta.pages || 1;
    const resize = {
        width: Math.min(job.width, meta.width),
        height: job.height,
        fit: job.fit || 'inside',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
        withoutEnlargement: true,
    };
    const webp = { quality: job.quality || 82, alphaQuality: 90, effort: 5, loop: 0, smartSubsample: true };

    if (frames > 1) {
        // O resize do sharp achata GIFs animados grandes; por isso cada quadro é redimensionado e
        // a animação é remontada com os tempos originais. Quadros idênticos são fundidos pelo WebP.
        const buffers = [];
        for (let page = 0; page < frames; page += 1) {
            buffers.push(await sharp(src, { page, pages: 1 }).resize(resize).png().toBuffer());
        }
        await sharp(buffers, { join: { animated: true } }).webp({ ...webp, delay: meta.delay }).toFile(out);
    } else {
        await sharp(src).resize(resize).webp(webp).toFile(out);
    }

    const before = fs.statSync(src).size;
    const after = fs.statSync(out).size;
    if (after >= before) {
        // Sem ganho: mantém o original como referência.
        fs.rmSync(out);
        console.log(`${job.src}  mantido (a versão WebP não ficou menor)`);
        continue;
    }
    savedBytes += before - after;
    generated += 1;
    const info = frames > 1 ? `, ${frames} quadros` : '';
    console.log(`${job.out}  ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB${info}`);
}

console.log(generated
    ? `\n${generated} imagem(ns) otimizada(s); ${(savedBytes / 1048576).toFixed(1)} MB a menos por carregamento.`
    : 'Mídia otimizada já está em dia.');
