#!/usr/bin/env node
/**
 * Servidor de desenvolvimento da wiki.
 *
 *   npm run dev            -> http://localhost:5173
 *   npm run dev -- 8080    -> porta personalizada
 *
 * - Serve a raiz do projeto como o GitHub Pages faria.
 * - Ao alterar src/** ou assets/js/data/pages.js, roda o build automaticamente.
 * - Qualquer alteração em HTML/CSS/JS/mídia recarrega o navegador (live reload).
 *   CSS é trocado sem recarregar a página inteira.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.argv[2] || process.env.PORT || 5173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

const IGNORED = /(^|[\\/])(\.git|node_modules|\.claude)([\\/]|$)/;

/* ---------- live reload (Server-Sent Events) ---------- */
const clients = new Set();
function broadcast(type) {
  for (const res of clients) res.write(`data: ${type}\n\n`);
}

const RELOAD_SNIPPET = `
<script>
(() => {
  const es = new EventSource('/__live');
  es.onmessage = (e) => {
    if (e.data === 'css') {
      document.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
        const url = new URL(link.href);
        if (url.origin !== location.origin) return;
        url.searchParams.set('live', Date.now());
        link.href = url.href;
      });
    } else if (e.data === 'reload') {
      sessionStorage.setItem('__live_scroll', String(scrollY));
      location.reload();
    }
  };
  const y = sessionStorage.getItem('__live_scroll');
  if (y !== null) {
    sessionStorage.removeItem('__live_scroll');
    addEventListener('load', () => scrollTo(0, Number(y)));
  }
})();
</script>`;

/* ---------- build ---------- */
let building = false;
let pendingBuild = false;

function runBuild() {
  if (building) { pendingBuild = true; return; }
  building = true;
  const started = Date.now();
  const child = spawn(process.execPath, [path.join(root, 'scripts', 'build.mjs')], { cwd: root });
  let output = '';
  child.stdout.on('data', (d) => { output += d; });
  child.stderr.on('data', (d) => { output += d; });
  child.on('close', (code) => {
    building = false;
    if (code === 0) {
      log(`build ok (${Date.now() - started}ms)`);
    } else {
      log(`build FALHOU:\n${output}`);
    }
    if (pendingBuild) { pendingBuild = false; runBuild(); }
  });
}

/* ---------- watch ---------- */
const timers = new Map();
function debounce(key, fn, ms = 120) {
  clearTimeout(timers.get(key));
  timers.set(key, setTimeout(fn, ms));
}

fs.watch(root, { recursive: true }, (_event, file) => {
  if (!file || IGNORED.test(file)) return;
  const rel = file.split(path.sep).join('/');

  if (rel.startsWith('src/') || rel === 'assets/js/data/pages.js' || rel.startsWith('scripts/lib/') || rel === 'scripts/build.mjs') {
    debounce('build', runBuild, 150);
    if (rel !== 'assets/js/data/pages.js') return;
  }

  if (rel.endsWith('.css')) {
    debounce('css', () => broadcast('css'));
  } else if (/\.(html|js|webp|png|jpe?g|gif|svg)$/i.test(rel)) {
    debounce('reload', () => broadcast('reload'), 200);
  }
});

/* ---------- server ---------- */
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/__live') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write(': conectado\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const file = path.join(root, pathname);

  if (!file.startsWith(root) || IGNORED.test(path.relative(root, file))) {
    res.writeHead(403).end('Proibido');
    return;
  }

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) {
      const notFound = path.join(root, '404.html');
      if (fs.existsSync(notFound)) {
        const html = fs.readFileSync(notFound, 'utf8').replace('</body>', `${RELOAD_SNIPPET}</body>`);
        res.writeHead(404, { 'Content-Type': MIME['.html'] }).end(html);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404');
      }
      log(`404 ${pathname}`);
      return;
    }

    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-store' };

    if (ext === '.html') {
      const html = fs.readFileSync(file, 'utf8').replace('</body>', `${RELOAD_SNIPPET}</body>`);
      res.writeHead(200, headers).end(html);
      return;
    }

    res.writeHead(200, { ...headers, 'Content-Length': stat.size });
    fs.createReadStream(file).pipe(res);
  });
});

function log(msg) {
  const t = new Date().toLocaleTimeString('pt-BR');
  console.log(`[${t}] ${msg}`);
}

server.listen(port, () => {
  log(`Avalorium Wiki em http://localhost:${port}  (live reload ativo — Ctrl+C para sair)`);
  runBuild();
});
