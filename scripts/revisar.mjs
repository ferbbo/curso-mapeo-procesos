// Revisión en navegador del sitio ya generado (dist/). Uso: node scripts/revisar.mjs [carpeta-de-capturas]
// Requiere Playwright instalado en el entorno (no es dependencia del sitio).
// Comprueba en cada página: errores de consola, diagramas Mermaid que no se dibujan
// y desborde horizontal en móvil. Con una carpeta, guarda capturas a 1440 y 390 px.

import { createServer } from 'node:http';
import { readFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const DIST = new URL('../dist/', import.meta.url).pathname;
const capturas = process.argv[2];
const soloPaginas = process.argv.slice(3);
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.md': 'text/markdown', '.csv': 'text/csv' };

const servidor = createServer((req, res) => {
  const ruta = join(DIST, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
  if (!ruta.startsWith(DIST) || !existsSync(ruta)) {
    res.writeHead(404).end('no');
    return;
  }
  res.writeHead(200, { 'content-type': TIPOS[extname(ruta)] || 'application/octet-stream' }).end(readFileSync(ruta));
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${servidor.address().port}/`;

const paginas = readdirSync(DIST).filter((f) => f.endsWith('.html') && (!soloPaginas.length || soloPaginas.includes(f)));
const navegador = await chromium.launch();
const problemas = [];
if (capturas) mkdirSync(capturas, { recursive: true });

for (const [nombre, ancho, alto] of [['escritorio', 1440, 900], ['movil', 390, 844]]) {
  const contexto = await navegador.newContext({ viewport: { width: ancho, height: alto }, deviceScaleFactor: 1 });
  const pagina = await contexto.newPage();
  for (const archivo of paginas) {
    const errores = [];
    const alError = (e) => errores.push(String(e.message || e));
    const alConsola = (m) => m.type() === 'error' && errores.push(m.text());
    pagina.on('pageerror', alError);
    pagina.on('console', alConsola);
    await pagina.goto(base + archivo, { waitUntil: 'load' });
    if (await pagina.locator('pre.mermaid').count()) {
      await pagina.waitForFunction(() => document.documentElement.dataset.diagramas === 'listos', null, { timeout: 60000 }).catch(() => errores.push('los diagramas no terminaron de dibujarse'));
    }
    const fallidos = await pagina.$$eval('pre.mermaid[data-error]', (ns) => ns.map((n) => n.dataset.error.split('\n')[0] + ' | ' + n.dataset.fuente.split('\n').slice(0, 2).join(' / ')));
    fallidos.forEach((f) => errores.push('Mermaid: ' + f));
    const desborde = await pagina.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (desborde > 1) errores.push(`desborde horizontal de ${desborde}px a ${ancho}px`);
    errores.forEach((e) => problemas.push(`[${nombre}] ${archivo}: ${e}`));
    if (capturas) await pagina.screenshot({ path: join(capturas, `${archivo.replace('.html', '')}-${nombre}.png`), fullPage: false });
    pagina.off('pageerror', alError);
    pagina.off('console', alConsola);
  }
  await contexto.close();
}

await navegador.close();
servidor.close();
console.log(`${paginas.length} páginas revisadas a 1440 y 390 px.`);
if (problemas.length) {
  console.log(`${problemas.length} problema(s):`);
  problemas.forEach((p) => console.log('  - ' + p));
  process.exit(1);
}
console.log('Sin problemas.');
