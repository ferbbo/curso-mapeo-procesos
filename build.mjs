// Generador del sitio. Sin dependencias: `node build.mjs` produce `dist/`.
// Lee los fragmentos de src/modulos y src/paginas, los envuelve en la plantilla
// y valida que respeten docs/GUIA-DE-CONTENIDO.md.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = new URL('.', import.meta.url).pathname;
const SRC = join(RAIZ, 'src');
const DIST = join(RAIZ, 'dist');
const ESTRICTO = process.argv.includes('--estricto');

const SITIO = {
  nombre: 'Del mapa al piloto',
  descripcion: 'Curso para mapear los procesos de una empresa y decidir qué automatizar con software o con inteligencia artificial.',
};

const GRUPOS = [
  { titulo: 'Antes de empezar', modulos: ['00', '01'] },
  { titulo: 'Fase 1: entender', modulos: ['02', '03', '04', '05'] },
  { titulo: 'Fase 2: decidir', modulos: ['06', '07', '08'] },
  { titulo: 'Fase 3: construir', modulos: ['09', '10', '11'] },
  { titulo: 'Práctica', modulos: ['12', '13'] },
];

const CLASES_PERMITIDAS = new Set([
  'entrada', 'aviso', 'aviso-clave', 'aviso-cuidado', 'aviso-ejemplo', 'aviso-nota', 'aviso-titulo',
  'adhesivo', 'adhesivo-titulo', 'mermaid', 'preguntas', 'para-que', 'ejercicio', 'quiz', 'q',
  'q-texto', 'q-porque', 'fuentes',
]);

const avisos = [];
const avisar = (archivo, mensaje) => avisos.push(`${archivo}: ${mensaje}`);

// ---------- utilidades ----------

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const sinEtiquetas = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

function leerFragmento(ruta, archivo) {
  const crudo = readFileSync(ruta, 'utf8');
  const m = crudo.match(/^\s*<!--meta\s*([\s\S]*?)-->/);
  if (!m) throw new Error(`${archivo}: falta el bloque <!--meta … -->`);
  let meta;
  try {
    meta = JSON.parse(m[1]);
  } catch (e) {
    throw new Error(`${archivo}: el JSON del bloque meta no es válido (${e.message})`);
  }
  return { meta, cuerpo: crudo.slice(m[0].length).trim() };
}

// Pone id a los h2, envuelve tablas y bloques de código, y devuelve el índice de la página.
function procesar(cuerpo, archivo, { validar }) {
  const indice = [];
  const usados = new Set();

  let html = cuerpo.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (_, attrs = '', interior) => {
    let id = slug(interior) || 'seccion';
    let n = 2;
    while (usados.has(id)) id = `${slug(interior)}-${n++}`;
    usados.add(id);
    indice.push({ id, texto: sinEtiquetas(interior) });
    return `<h2 id="${id}"${attrs || ''}>${interior}</h2>`;
  });

  html = html.replace(/<table[\s\S]*?<\/table>/g, (t) => `<div class="tabla-scroll" tabindex="0" role="region" aria-label="Tabla (desliza para ver más columnas)">${t}</div>`);

  html = html.replace(/<pre>\s*<code/g, '<div class="bloque-codigo"><pre><code').replace(/<\/code>\s*<\/pre>/g, '</code></pre></div>');

  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" rel="noopener"');

  if (validar) validarModulo(cuerpo, archivo);
  return { html, indice };
}

function validarModulo(cuerpo, archivo) {
  for (const m of cuerpo.matchAll(/class="([^"]+)"/g)) {
    for (const c of m[1].split(/\s+/)) {
      if (c && !CLASES_PERMITIDAS.has(c) && !c.startsWith('lang-')) avisar(archivo, `clase no permitida «${c}»`);
    }
  }
  if (/<h1[\s>]/.test(cuerpo)) avisar(archivo, 'no debe llevar <h1>');
  if (/\sstyle="/.test(cuerpo)) avisar(archivo, 'no debe llevar estilos en línea');
  if (/<script[\s>]/.test(cuerpo)) avisar(archivo, 'no debe llevar <script>');

  const preguntas = [...cuerpo.matchAll(/<div class="q" data-correcta="([^"]+)">([\s\S]*?)<\/div>/g)];
  if (preguntas.length !== 5) avisar(archivo, `el quiz tiene ${preguntas.length} preguntas (deben ser 5)`);
  for (const [, correcta, interior] of preguntas) {
    const opciones = [...interior.matchAll(/data-op="([^"]+)"/g)].map((x) => x[1]);
    if (!opciones.includes(correcta)) avisar(archivo, `quiz: data-correcta="${correcta}" no existe entre las opciones`);
    if (!/class="q-porque"/.test(interior)) avisar(archivo, 'quiz: falta la explicación (q-porque)');
  }

  for (const [, diagrama] of cuerpo.matchAll(/<pre class="mermaid">([\s\S]*?)<\/pre>/g)) {
    const primera = diagrama.trim().split('\n')[0].trim();
    if (!/^(flowchart (LR|TD)|sequenceDiagram)$/.test(primera)) avisar(archivo, `Mermaid: tipo no permitido «${primera}»`);
    if (/\b(style|classDef)\b/.test(diagrama)) avisar(archivo, 'Mermaid: no se permiten style ni classDef');
  }
  if (!/class="fuentes"/.test(cuerpo)) avisar(archivo, 'falta la sección de fuentes');

  for (const [, href] of cuerpo.matchAll(/href="([^"#]+)(?:#[^"]*)?"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    enlacesInternos.push({ archivo, href });
  }
}

const enlacesInternos = [];

// ---------- carga ----------

const modulos = readdirSync(join(SRC, 'modulos'))
  .filter((f) => f.endsWith('.html'))
  .sort()
  .map((f) => {
    const { meta, cuerpo } = leerFragmento(join(SRC, 'modulos', f), f);
    const base = f.replace(/\.html$/, '');
    return { num: base.slice(0, 2), base, salida: `modulo-${base}.html`, meta, cuerpo, archivo: f };
  });

const paginas = readdirSync(join(SRC, 'paginas'))
  .filter((f) => f.endsWith('.html'))
  .sort()
  .map((f) => {
    const { meta, cuerpo } = leerFragmento(join(SRC, 'paginas', f), f);
    return { salida: f, meta, cuerpo, archivo: f };
  });

const datos = {};
if (existsSync(join(SRC, 'data'))) {
  for (const f of readdirSync(join(SRC, 'data')).filter((x) => x.endsWith('.json'))) {
    try {
      datos[f.replace(/\.json$/, '')] = JSON.parse(readFileSync(join(SRC, 'data', f), 'utf8'));
    } catch (e) {
      avisar(f, `JSON no válido (${e.message})`);
    }
  }
}

const plantillas = existsSync(join(RAIZ, 'plantillas')) ? readdirSync(join(RAIZ, 'plantillas')).filter((f) => /\.(md|csv)$/.test(f)).sort() : [];
datos.plantillas = plantillas.map((f) => {
  const texto = readFileSync(join(RAIZ, 'plantillas', f), 'utf8');
  const titulo = f.endsWith('.md') ? (texto.match(/^#\s+(.+)$/m) || [])[1] : null;
  const nombre = f.replace(/^\d+-/, '').replace(/\.(md|csv)$/, '').replace(/-/g, ' ').replace(/\blinea\b/, 'línea');
  return { archivo: f, titulo: titulo || nombre.charAt(0).toUpperCase() + nombre.slice(1), tipo: f.split('.').pop() };
});
datos.modulos = modulos.map((m) => ({ num: m.num, titulo: m.meta.titulo, href: m.salida }));

const porNum = Object.fromEntries(modulos.map((m) => [m.num, m]));
const herramientas = paginas.filter((p) => p.meta.grupo === 'herramientas').sort((a, b) => a.meta.orden - b.meta.orden);
const referencia = paginas.filter((p) => p.meta.grupo === 'referencia').sort((a, b) => a.meta.orden - b.meta.orden);

// ---------- plantilla ----------

const ICONOS = {
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  sol: '<svg class="icono-sol" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  luna: '<svg class="icono-luna" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  // Marca: un nodo de inicio, una tarea y un rombo de decisión
  marca: '<svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="4" cy="10" r="3"/><path d="M7 10h3"/><rect x="10" y="5" width="9" height="10" rx="1.5"/><path d="M19 10h3"/><path d="M27 4l6 6-6 6-6-6z"/></svg>',
};

function navegacion(actual) {
  const item = (href, etiqueta, num) =>
    `<li${num ? ` data-modulo="${num}"` : ''}><a href="${href}"${href === actual ? ' aria-current="page"' : ''}>${num ? `<span class="num">${num}</span>` : ''}${esc(etiqueta)}</a></li>`;

  const grupos = GRUPOS.map((g) => {
    const items = g.modulos.filter((n) => porNum[n]).map((n) => item(porNum[n].salida, porNum[n].meta.titulo, n));
    if (!items.length) return '';
    return `<div class="indice-grupo"><p class="indice-titulo">${esc(g.titulo)}</p><ul class="indice-flujo">${items.join('')}</ul></div>`;
  }).join('');

  const lista = (titulo, ps) =>
    ps.length ? `<div class="indice-grupo"><p class="indice-titulo">${titulo}</p><ul>${ps.map((p) => item(p.salida, p.meta.navegacion || p.meta.titulo)).join('')}</ul></div>` : '';

  return `<div class="indice-grupo"><ul>${item('index.html', 'Inicio')}</ul></div>${grupos}${lista('Herramientas', herramientas)}${lista('Referencia', referencia)}`;
}

function documento({ salida, titulo, descripcion, cuerpo, claseBody, scripts = [], datosPagina = [] }) {
  const tituloCompleto = salida === 'index.html' ? `${SITIO.nombre}: mapeo de procesos y automatización` : `${titulo} | ${SITIO.nombre}`;
  const incrustados = datosPagina
    .map((clave) => `<script type="application/json" id="datos-${clave}">${JSON.stringify(datos[clave] ?? []).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tituloCompleto)}</title>
<meta name="description" content="${esc(descripcion || SITIO.descripcion)}">
<meta name="color-scheme" content="light dark">
<script>try{var t=localStorage.getItem('mp:tema');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="preload" href="assets/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/literata-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/styles.css">
<link rel="icon" href="assets/icono.svg" type="image/svg+xml">
</head>
<body class="${claseBody}">
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="barra">
  <button class="boton-icono boton-menu" type="button" aria-controls="indice" aria-expanded="false" aria-label="Abrir el contenido del curso">${ICONOS.menu}</button>
  <a class="marca" href="index.html">${ICONOS.marca}<span>${SITIO.nombre}</span></a>
  <span class="barra-progreso"><span id="progreso-texto"></span><progress id="progreso-barra" max="${modulos.length}" value="0" aria-label="Módulos completados"></progress></span>
  <button class="boton-icono boton-tema" type="button" aria-label="Cambiar entre tema claro y oscuro">${ICONOS.sol}${ICONOS.luna}</button>
</header>
<button class="velo" type="button" tabindex="-1" aria-hidden="true"></button>
<div class="marco">
  <nav class="indice" id="indice" aria-label="Contenido del curso">${navegacion(salida)}</nav>
  <main id="contenido">
${cuerpo}
  </main>
</div>
<footer class="pie"><p>${SITIO.nombre}. Curso abierto: el contenido, las plantillas y la investigación están en <a href="https://github.com/ferbbo/curso-mapeo-procesos">el repositorio</a>. Precios y productos verificados al 29 de noviembre de 2026.</p></footer>
<script type="application/json" id="datos-modulos">${JSON.stringify(datos.modulos)}</script>
${incrustados}
<script src="assets/app.js" defer></script>
${scripts.map((s) => `<script src="assets/${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}

function paginaModulo(m, i) {
  const { html, indice } = procesar(m.cuerpo, m.archivo, { validar: true });
  const ant = modulos[i - 1];
  const sig = modulos[i + 1];
  const objetivos = (m.meta.objetivos || []).map((o) => `<li>${esc(o)}</li>`).join('');
  if (!m.meta.titulo || !m.meta.resumen || !m.meta.duracion) avisar(m.archivo, 'meta incompleto (titulo, resumen, duracion)');

  const cuerpo = `<article class="hoja" data-modulo="${m.num}">
  <header class="cabecera">
    ${m.meta.paso ? `<p class="paso">${esc(m.meta.paso)}</p>` : ''}
    <h1>${esc(m.meta.titulo)}</h1>
    <p class="resumen">${esc(m.meta.resumen)}</p>
    <p class="datos">${m.num === '00' ? 'Introducción' : `Módulo ${Number(m.num)} de ${modulos.length - 1}`}, ${esc(m.meta.duracion)} de lectura y práctica</p>
    ${objetivos ? `<div class="objetivos"><h2>Al terminar podrás</h2><ul>${objetivos}</ul></div>` : ''}
  </header>
  <div class="columnas">
    <div class="prosa">
${html}
    </div>
    <nav class="en-pagina" aria-label="En esta página"><h2>En esta página</h2><ol>${indice.map((x) => `<li><a href="#${x.id}">${esc(x.texto)}</a></li>`).join('')}</ol></nav>
  </div>
  <footer class="cierre">
    <button class="boton" type="button" id="marcar-hecho" aria-pressed="false">Marcar el módulo como completado</button>
    <nav class="vecinos" aria-label="Módulo anterior y siguiente">
      ${ant ? `<a class="ant" href="${ant.salida}"><small>Anterior</small>${esc(ant.meta.titulo)}</a>` : ''}
      ${sig ? `<a class="sig" href="${sig.salida}"><small>Siguiente</small>${esc(sig.meta.titulo)}</a>` : ''}
    </nav>
  </footer>
</article>`;

  return documento({
    salida: m.salida,
    titulo: m.meta.titulo,
    descripcion: m.meta.resumen,
    cuerpo,
    claseBody: 'con-indice modulo',
    scripts: /class="mermaid"/.test(m.cuerpo) ? ['diagramas.js'] : [],
  });
}

// Listas que se generan desde los datos: plantillas, prompts y glosario.
function rellenar(cuerpo) {
  const sinAcentos = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  return cuerpo
    .replace('<!--PLANTILLAS-->', () =>
      datos.plantillas
        .map(
          (t, i) =>
            `<li><a href="plantillas/${t.archivo}" download><span class="num">${String(i + 1).padStart(2, '0')}</span><span class="titulo">${esc(t.titulo)}<small>${esc(t.archivo)}</small></span><span class="extra">Descargar .${t.tipo}</span></a></li>`
        )
        .join('')
    )
    .replace('<!--PROMPTS-->', () =>
      (datos.prompts || [])
        .map(
          (p) => `<article class="prompt">
  <h3>${esc(p.titulo)}</h3>
  <p><strong>${esc(p.paso)}.</strong> ${esc(p.cuando)}</p>
  <pre><code>${esc(p.prompt)}</code></pre>
  <p><strong>Valida a mano:</strong> ${esc(p.cuidado)}</p>
</article>`
        )
        .join('\n')
    )
    .replace('<!--GLOSARIO-->', () =>
      (datos.glosario || [])
        .map((g) => {
          const m = porNum[g.modulo];
          return `<div data-buscar="${esc(sinAcentos(`${g.termino} ${g.en || ''} ${g.definicion}`))}"><dt>${esc(g.termino)}${g.en ? `<small>${esc(g.en)}</small>` : ''}</dt><dd>${esc(g.definicion)}${m ? ` <a href="${m.salida}">Módulo ${Number(g.modulo)}</a>` : ''}</dd></div>`;
        })
        .join('\n')
    );
}

function paginaSuelta(p) {
  const esInicio = p.salida === 'index.html';
  let cuerpo = p.cuerpo;
  if (esInicio) {
    const fila = (m) =>
      `<li data-modulo="${m.num}"><a href="${m.salida}"><span class="num">${m.num}</span><span class="titulo">${esc(m.meta.titulo)}<small>${esc(m.meta.resumen)}</small></span><span class="extra" data-duracion="${esc(m.meta.duracion)}">${esc(m.meta.duracion)}</span></a></li>`;
    cuerpo = cuerpo.replace('<!--LISTA_MODULOS-->', GRUPOS.map((g) => g.modulos.filter((n) => porNum[n]).map((n) => fila(porNum[n])).join('')).join(''));
    cuerpo = cuerpo.replace(
      '<!--LISTA_HERRAMIENTAS-->',
      [...herramientas, ...referencia]
        .map((h, i) => `<li><a href="${h.salida}"><span class="num">${String.fromCharCode(65 + i)}</span><span class="titulo">${esc(h.meta.titulo)}<small>${esc(h.meta.resumen)}</small></span></a></li>`)
        .join('')
    );
    cuerpo = cuerpo.replace(/<!--HREF:(\d\d)-->/g, (_, n) => (porNum[n] ? porNum[n].salida : '#'));
    return documento({ salida: p.salida, titulo: p.meta.titulo, descripcion: p.meta.resumen, cuerpo: `<div class="hoja">${cuerpo}</div>`, claseBody: 'inicio', scripts: p.meta.scripts || [], datosPagina: p.meta.datos || [] });
  }
  cuerpo = rellenar(cuerpo);
  const { html } = procesar(cuerpo, p.archivo, { validar: false });
  const envoltura = `<article class="hoja">
  <header class="cabecera">
    <h1>${esc(p.meta.titulo)}</h1>
    <p class="resumen">${esc(p.meta.resumen)}</p>
  </header>
  <div class="${p.meta.grupo === 'herramientas' || p.meta.clase === 'herramienta' ? 'herramienta' : 'prosa'}">
${html}
  </div>
</article>`;
  return documento({
    salida: p.salida,
    titulo: p.meta.titulo,
    descripcion: p.meta.resumen,
    cuerpo: envoltura,
    claseBody: 'con-indice',
    scripts: p.meta.scripts || [],
    datosPagina: p.meta.datos || [],
  });
}

// ---------- salida ----------

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync(join(SRC, 'assets'), join(DIST, 'assets'), { recursive: true });
if (plantillas.length) cpSync(join(RAIZ, 'plantillas'), join(DIST, 'plantillas'), { recursive: true });
writeFileSync(join(DIST, '.nojekyll'), '');

modulos.forEach((m, i) => writeFileSync(join(DIST, m.salida), paginaModulo(m, i)));
paginas.forEach((p) => writeFileSync(join(DIST, p.salida), paginaSuelta(p)));

writeFileSync(
  join(DIST, '404.html'),
  documento({
    salida: '404.html',
    titulo: 'Página no encontrada',
    cuerpo: '<article class="hoja"><header class="cabecera"><h1>Esta página no existe</h1><p class="resumen">El enlace está roto o la página cambió de nombre. Vuelve al <a href="index.html">inicio del curso</a> y entra desde el contenido.</p></header></article>',
    claseBody: 'con-indice',
  })
);

const existentes = new Set(readdirSync(DIST));
for (const { archivo, href } of enlacesInternos) {
  const destino = href.split('/')[0] === 'plantillas' ? null : href;
  if (destino && !existentes.has(destino)) avisar(archivo, `enlace interno roto → ${href}`);
  if (!destino && !existsSync(join(DIST, href))) avisar(archivo, `enlace interno roto → ${href}`);
}

console.log(`Sitio generado: ${modulos.length} módulos, ${paginas.length} páginas, ${plantillas.length} plantillas → dist/`);
if (avisos.length) {
  console.log(`\n${avisos.length} aviso(s) de validación:`);
  for (const a of avisos) console.log('  - ' + a);
  if (ESTRICTO) process.exit(1);
}
