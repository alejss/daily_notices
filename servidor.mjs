// Servidor local del Resumen de Noticias.
// Sirve esta carpeta en http://localhost:8787 y expone POST /actualizar,
// que lanza una corrida manual del resumen con el CLI de Claude Code.
// Solo escucha en 127.0.0.1 y solo acepta peticiones que vienen de su propia página.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const PUERTO = 8787;
const LOG = path.join(RAIZ, 'datos', 'ultima-corrida.log');
const CLAUDE = process.env.CLAUDE_BIN || '/opt/homebrew/bin/claude';
const ORIGENES = new Set([`http://localhost:${PUERTO}`, `http://127.0.0.1:${PUERTO}`]);

const PROMPT = `Corrida manual pedida desde el botón de la página.
Lee completo ${path.join(RAIZ, 'INSTRUCCIONES.md')} y síguelo al pie de la letra.
Trabaja con rutas absolutas dentro de ${RAIZ}.`;

const HERRAMIENTAS = [
  'Read', 'Write', 'Edit', 'Glob', 'Grep', 'WebSearch', 'WebFetch',
  'Bash(curl:*)', 'Bash(node:*)', 'Bash(ls:*)', 'Bash(date:*)', 'Bash(cat:*)',
  'mcp__claude-in-chrome',
];

let estado = { corriendo: false, inicio: null, fin: null, codigo: null };

function actualizar() {
  if (estado.corriendo) return false;
  estado = { corriendo: true, inicio: new Date().toISOString(), fin: null, codigo: null };
  const log = fs.createWriteStream(LOG);
  log.write(`Inicio: ${estado.inicio}\n\n`);
  const hijo = spawn(CLAUDE, [
    '-p', PROMPT,
    '--chrome',
    '--permission-mode', 'acceptEdits',
    '--allowedTools', ...HERRAMIENTAS,
  ], { cwd: RAIZ, env: process.env, stdio: ['ignore', 'pipe', 'pipe'] });
  hijo.stdout.pipe(log, { end: false });
  hijo.stderr.pipe(log, { end: false });
  const terminar = codigo => {
    estado = { ...estado, corriendo: false, fin: new Date().toISOString(), codigo };
    log.end(`\nFin: ${estado.fin} (código ${codigo})\n`);
  };
  hijo.on('close', terminar);
  hijo.on('error', e => { log.write(`Error: ${e.message}\n`); terminar(-1); });
  return true;
}

// ---- Marcas: noticias leídas y guardadas (datos/marcas.json) ----
const F_MARCAS = path.join(RAIZ, 'datos', 'marcas.json');
const VACIO = () => ({ leidas: {}, guardadas: {}, totales: {} });
function leerMarcas() { try { return { ...VACIO(), ...JSON.parse(fs.readFileSync(F_MARCAS, 'utf8')) }; } catch { return VACIO(); } }
function guardarMarcas(m) { const tmp = F_MARCAS + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(m, null, 2)); fs.renameSync(tmp, F_MARCAS); }
const texto = (v, max = 500) => String(v ?? '').slice(0, max);
function aplicarMarca(m, { tipo, id, valor, meta, archivo, total }) {
  if (tipo === 'total') { m.totales[texto(archivo, 200)] = Number(total) || 0; return m; }
  if (!id || typeof id !== 'string' || id.length > 200) throw new Error('id inválido');
  if (tipo === 'leida') { if (valor) m.leidas[id] = new Date().toISOString(); else delete m.leidas[id]; return m; }
  if (tipo === 'guardada') {
    if (valor) m.guardadas[id] = {
      titulo: texto(meta?.titulo, 300), tema: texto(meta?.tema, 60), archivo: texto(meta?.archivo, 200),
      fecha: texto(meta?.fecha, 60), extracto: texto(meta?.extracto, 600), guardada: new Date().toISOString(),
      clase: meta?.clase === 'aprender' ? 'aprender' : 'noticia',
      enlaces: (Array.isArray(meta?.enlaces) ? meta.enlaces : []).slice(0, 8)
        .map(l => ({ nombre: texto(l?.nombre, 80), url: texto(l?.url, 500) }))
        .filter(l => /^https?:\/\//.test(l.url)),
      buscar: (Array.isArray(meta?.buscar) ? meta.buscar : []).slice(0, 5).map(s => texto(s, 120)),
    };
    else delete m.guardadas[id];
    return m;
  }
  throw new Error('tipo inválido');
}

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.md': 'text/markdown; charset=utf-8', '.log': 'text/plain; charset=utf-8' };

http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PUERTO}`);

  if (url.pathname === '/actualizar' && req.method === 'POST') {
    if (!ORIGENES.has(req.headers.origin)) { res.writeHead(403).end('Origen no permitido'); return; }
    const ok = actualizar();
    res.writeHead(ok ? 202 : 409, { 'content-type': 'application/json' }).end(JSON.stringify(estado));
    return;
  }
  if (url.pathname === '/marcas' && req.method === 'GET') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(leerMarcas()));
    return;
  }
  if (url.pathname === '/marcas' && req.method === 'POST') {
    if (!ORIGENES.has(req.headers.origin)) { res.writeHead(403).end('Origen no permitido'); return; }
    let cuerpo = '';
    req.on('data', d => { cuerpo += d; if (cuerpo.length > 100_000) req.destroy(); });
    req.on('end', () => {
      try {
        const marcas = aplicarMarca(leerMarcas(), JSON.parse(cuerpo));
        guardarMarcas(marcas);
        res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(marcas));
      } catch (e) { res.writeHead(400).end(String(e.message)); }
    });
    return;
  }
  if (url.pathname === '/estado') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(estado));
    return;
  }

  const archivo = path.normalize(path.join(RAIZ, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname)));
  if (!archivo.startsWith(RAIZ + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(archivo, (err, datos) => {
    if (err) { res.writeHead(404).end('No encontrado'); return; }
    res.writeHead(200, { 'content-type': TIPOS[path.extname(archivo)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(datos);
  });
}).listen(PUERTO, '127.0.0.1', () => console.log(`Resumen de Noticias en http://localhost:${PUERTO}`));
