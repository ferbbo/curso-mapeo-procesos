// Comportamiento común del sitio: tema, navegación, progreso, autoevaluaciones y utilidades.
// Todo es mejora progresiva: sin JavaScript el contenido se lee completo.
(() => {
  'use strict';

  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

  // ---------- almacenamiento local ----------
  const almacen = {
    leer(clave, porDefecto) {
      try {
        const v = localStorage.getItem('mp:' + clave);
        return v === null ? porDefecto : JSON.parse(v);
      } catch {
        return porDefecto;
      }
    },
    guardar(clave, valor) {
      try {
        localStorage.setItem('mp:' + clave, JSON.stringify(valor));
        return true;
      } catch {
        return false;
      }
    },
  };

  const datos = (id) => {
    const nodo = document.getElementById('datos-' + id);
    if (!nodo) return [];
    try {
      return JSON.parse(nodo.textContent);
    } catch {
      return [];
    }
  };

  async function copiar(texto, boton) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(texto);
      ok = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      area.remove();
    }
    if (boton) {
      const original = boton.dataset.original || boton.textContent;
      boton.dataset.original = original;
      boton.textContent = ok ? 'Copiado' : 'No se pudo copiar';
      setTimeout(() => (boton.textContent = original), 1800);
    }
    return ok;
  }

  function descargar(nombre, contenido, tipo = 'text/plain') {
    const blob = new Blob([contenido], { type: tipo + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const formato = {
    numero: (n, dec = 0) => (Number.isFinite(n) ? n.toLocaleString('es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : '—'),
    pesos: (n) => (Number.isFinite(n) ? '$' + Math.round(n).toLocaleString('es-CO') : '—'),
  };

  window.MP = { $, $$, almacen, datos, copiar, descargar, formato };

  // ---------- tema ----------
  const botonTema = $('.boton-tema');
  if (botonTema) {
    botonTema.addEventListener('click', () => {
      const raiz = document.documentElement;
      const oscuroActual = raiz.dataset.theme ? raiz.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      const nuevo = oscuroActual ? 'light' : 'dark';
      raiz.dataset.theme = nuevo;
      try {
        localStorage.setItem('mp:tema', nuevo);
      } catch {}
      document.dispatchEvent(new CustomEvent('mp:tema', { detail: nuevo }));
    });
  }

  // ---------- navegación (cajón) ----------
  const indice = $('#indice');
  const botonMenu = $('.boton-menu');
  const velo = $('.velo');
  if (indice && botonMenu) {
    const abrir = (abierto) => {
      indice.dataset.abierto = String(abierto);
      if (velo) velo.dataset.abierto = String(abierto);
      botonMenu.setAttribute('aria-expanded', String(abierto));
      botonMenu.setAttribute('aria-label', abierto ? 'Cerrar el contenido del curso' : 'Abrir el contenido del curso');
      if (abierto) {
        const actual = $('a[aria-current="page"]', indice) || $('a', indice);
        if (actual) actual.focus();
      }
    };
    botonMenu.addEventListener('click', () => abrir(indice.dataset.abierto !== 'true'));
    if (velo) velo.addEventListener('click', () => abrir(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && indice.dataset.abierto === 'true') {
        abrir(false);
        botonMenu.focus();
      }
    });
    const actual = $('a[aria-current="page"]', indice);
    if (actual && actual.scrollIntoView) actual.scrollIntoView({ block: 'center' });
  }

  // ---------- progreso ----------
  const progreso = almacen.leer('progreso', { hechos: {}, quiz: {} });
  progreso.hechos = progreso.hechos || {};
  progreso.quiz = progreso.quiz || {};
  const modulos = datos('modulos');

  function pintarProgreso() {
    const total = modulos.length;
    const hechos = modulos.filter((m) => progreso.hechos[m.num]).length;
    const texto = $('#progreso-texto');
    const barra = $('#progreso-barra');
    if (texto) texto.textContent = hechos ? `${hechos} de ${total} módulos` : '';
    if (barra) {
      barra.value = hechos;
      barra.hidden = !hechos;
    }
    $$('[data-modulo]').forEach((nodo) => {
      if (nodo.tagName !== 'LI') return;
      const hecho = Boolean(progreso.hechos[nodo.dataset.modulo]);
      nodo.dataset.hecho = String(hecho);
      const extra = $('.extra', nodo);
      if (extra) extra.textContent = hecho ? 'Completado' : extra.dataset.duracion;
      const enlace = $('a', nodo);
      if (enlace && nodo.closest('.indice')) {
        let marca = $('.solo-lector', enlace);
        if (hecho && !marca) {
          marca = document.createElement('span');
          marca.className = 'solo-lector';
          marca.textContent = ' (completado)';
          enlace.append(marca);
        } else if (!hecho && marca) marca.remove();
      }
    });
    const resumen = $('#resumen-progreso');
    if (resumen) {
      const siguiente = modulos.find((m) => !progreso.hechos[m.num]);
      if (hechos && siguiente) {
        resumen.hidden = false;
        resumen.innerHTML = `Llevas ${hechos} de ${total} módulos. <a href="${siguiente.href}">Sigue con «${siguiente.titulo}»</a>.`;
      } else if (hechos && !siguiente) {
        resumen.hidden = false;
        resumen.textContent = `Completaste los ${total} módulos.`;
      }
    }
  }

  const articulo = $('article[data-modulo]');
  const botonHecho = $('#marcar-hecho');
  if (articulo && botonHecho) {
    const num = articulo.dataset.modulo;
    const pintar = () => {
      const hecho = Boolean(progreso.hechos[num]);
      botonHecho.setAttribute('aria-pressed', String(hecho));
      botonHecho.textContent = hecho ? 'Módulo completado (pulsa para desmarcar)' : 'Marcar el módulo como completado';
    };
    botonHecho.addEventListener('click', () => {
      if (progreso.hechos[num]) delete progreso.hechos[num];
      else progreso.hechos[num] = true;
      almacen.guardar('progreso', progreso);
      pintar();
      pintarProgreso();
    });
    pintar();
  }
  pintarProgreso();

  // ---------- autoevaluación ----------
  $$('.quiz').forEach((quiz) => {
    const preguntas = $$('.q', quiz);
    if (!preguntas.length) return;
    quiz.dataset.activo = '';
    let respondidas = 0;
    let aciertos = 0;
    const resultado = document.createElement('p');
    resultado.className = 'quiz-resultado';
    resultado.setAttribute('role', 'status');
    quiz.append(resultado);

    preguntas.forEach((q, i) => {
      const correcta = q.dataset.correcta;
      const porque = $('.q-porque', q);
      const enunciado = $('.q-texto', q);
      const lista = $('ul', q);
      if (!lista) return;
      if (enunciado) enunciado.id = enunciado.id || `q-${i + 1}-texto`;
      lista.setAttribute('role', 'group');
      if (enunciado) lista.setAttribute('aria-labelledby', enunciado.id);

      const botones = $$('li', lista).map((li) => {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'opcion';
        boton.dataset.op = li.dataset.op;
        const letra = document.createElement('span');
        letra.className = 'letra';
        letra.textContent = (li.dataset.op || '').toUpperCase() + '.';
        const texto = document.createElement('span');
        texto.innerHTML = li.innerHTML;
        const veredicto = document.createElement('span');
        veredicto.className = 'veredicto';
        boton.append(letra, texto, veredicto);
        li.textContent = '';
        li.append(boton);
        return boton;
      });

      botones.forEach((boton) => {
        boton.addEventListener('click', () => {
          const acerto = boton.dataset.op === correcta;
          botones.forEach((b) => {
            b.disabled = true;
            if (b.dataset.op === correcta) {
              b.dataset.estado = 'bien';
              $('.veredicto', b).textContent = 'Correcta';
            }
          });
          if (!acerto) {
            boton.dataset.estado = 'mal';
            $('.veredicto', boton).textContent = 'Tu respuesta';
          }
          if (porque) {
            porque.dataset.visible = '';
            porque.setAttribute('role', 'status');
          }
          respondidas += 1;
          if (acerto) aciertos += 1;
          if (respondidas === preguntas.length) {
            resultado.textContent = `Resultado: ${aciertos} de ${preguntas.length}. ${aciertos >= 4 ? 'Puedes seguir con el siguiente módulo.' : 'Repasa las secciones de las preguntas que fallaste antes de seguir.'}`;
            if (articulo) {
              const num = articulo.dataset.modulo;
              progreso.quiz[num] = Math.max(progreso.quiz[num] || 0, aciertos);
              almacen.guardar('progreso', progreso);
            }
          }
        });
      });
    });
  });

  // ---------- copiar código ----------
  $$('.bloque-codigo').forEach((bloque) => {
    const codigo = $('code', bloque);
    if (!codigo) return;
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'boton boton-secundario boton-chico copiar';
    boton.textContent = 'Copiar';
    boton.addEventListener('click', () => copiar(codigo.textContent, boton));
    bloque.prepend(boton);
  });

  // ---------- índice de la página: resaltar la sección visible ----------
  const enlaces = $$('.en-pagina a');
  if (enlaces.length && 'IntersectionObserver' in window) {
    const porId = new Map(enlaces.map((a) => [a.getAttribute('href').slice(1), a]));
    const visibles = new Set();
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target.id) : visibles.delete(e.target.id)));
        const primero = [...porId.keys()].find((id) => visibles.has(id));
        if (primero) enlaces.forEach((a) => (a.dataset.activo = String(a === porId.get(primero))));
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    porId.forEach((_, id) => {
      const h = document.getElementById(id);
      if (h) observador.observe(h);
    });
  }
})();
