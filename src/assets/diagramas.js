// Dibuja los diagramas Mermaid con los colores del sitio y los vuelve a dibujar al cambiar de tema.
// Mermaid (3,5 MB) se carga solo cuando hay algo que dibujar.
(() => {
  'use strict';

  const token = (nombre) => getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();
  let carga = null;
  let contador = 0;

  function cargar() {
    if (carga) return carga;
    carga = new Promise((resolver, rechazar) => {
      const guion = document.createElement('script');
      guion.src = 'assets/vendor/mermaid.min.js';
      guion.onload = () => {
        const fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        fuentes.then(() => resolver(window.mermaid));
      };
      guion.onerror = () => rechazar(new Error('No se pudo cargar Mermaid'));
      document.head.append(guion);
    });
    return carga;
  }

  function configurar() {
    const tinta = token('--tinta');
    const papel = token('--papel');
    const superficie = token('--superficie');
    const linea = token('--linea');
    const suave = token('--marcador-suave');
    const hundido = token('--hundido');
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: 'Bricolage, system-ui, sans-serif',
      flowchart: { useMaxWidth: false, htmlLabels: true, curve: 'basis', padding: 10, nodeSpacing: 36, rankSpacing: 44, diagramPadding: 8 },
      sequence: { useMaxWidth: false, mirrorActors: false },
      themeVariables: {
        fontFamily: 'Bricolage, system-ui, sans-serif',
        fontSize: '14px',
        background: superficie,
        primaryColor: papel,
        primaryTextColor: tinta,
        primaryBorderColor: tinta,
        secondaryColor: suave,
        secondaryTextColor: tinta,
        secondaryBorderColor: tinta,
        tertiaryColor: hundido,
        tertiaryTextColor: tinta,
        tertiaryBorderColor: linea,
        lineColor: tinta,
        textColor: tinta,
        mainBkg: papel,
        nodeBorder: tinta,
        clusterBkg: hundido,
        clusterBorder: linea,
        titleColor: tinta,
        edgeLabelBackground: superficie,
        actorBkg: papel,
        actorBorder: tinta,
        actorTextColor: tinta,
        actorLineColor: token('--tinta-suave'),
        signalColor: tinta,
        signalTextColor: tinta,
        labelBoxBkgColor: suave,
        labelBoxBorderColor: tinta,
        labelTextColor: tinta,
        loopTextColor: tinta,
        noteBkgColor: token('--adhesivo'),
        noteTextColor: token('--adhesivo-tinta'),
        noteBorderColor: token('--adhesivo-tinta'),
        activationBkgColor: suave,
        activationBorderColor: tinta,
      },
    });
  }

  // Tamaño: el diagrama llena el ancho disponible, pero nunca se encoge por debajo
  // del 70 % de su tamaño natural (ahí el texto deja de leerse); si no cabe, se desliza.
  function ajustar(bloque, dibujo) {
    const natural = dibujo.viewBox && dibujo.viewBox.baseVal ? dibujo.viewBox.baseVal.width : 0;
    if (!natural) return;
    const estilo = getComputedStyle(bloque);
    const disponible = bloque.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight);
    const ancho = Math.min(natural, Math.max(disponible, natural * 0.7));
    dibujo.removeAttribute('height');
    dibujo.style.maxWidth = 'none';
    dibujo.style.width = Math.round(ancho) + 'px';
    dibujo.style.height = 'auto';
  }

  // Dibuja `fuente` dentro de `bloque`. Devuelve true si salió bien.
  async function dibujarEn(bloque, fuente) {
    await cargar();
    configurar();
    const id = `diagrama-${Date.now()}-${contador++}`;
    bloque.dataset.fuente = fuente;
    try {
      const { svg } = await window.mermaid.render(id, fuente);
      bloque.innerHTML = svg;
      bloque.dataset.listo = '';
      bloque.removeAttribute('data-error');
      const figura = bloque.closest('figure');
      const pie = figura && figura.querySelector('figcaption');
      const dibujo = bloque.querySelector('svg');
      if (dibujo) {
        ajustar(bloque, dibujo);
        dibujo.setAttribute('role', 'img');
        if (pie) dibujo.setAttribute('aria-label', pie.textContent.trim());
      }
      bloque.setAttribute('tabindex', '0');
      return true;
    } catch (error) {
      bloque.textContent = fuente;
      bloque.removeAttribute('data-listo');
      bloque.dataset.error = String(error && error.message ? error.message : error);
      document.getElementById('d' + id)?.remove();
      return false;
    }
  }

  async function dibujarTodos() {
    const bloques = [...document.querySelectorAll('pre.mermaid')];
    for (const bloque of bloques) {
      const fuente = bloque.dataset.fuente || bloque.textContent.trim();
      if (fuente) await dibujarEn(bloque, fuente);
    }
    document.documentElement.dataset.diagramas = 'listos';
  }

  window.MPDiagramas = { dibujarEn, dibujarTodos };

  if (document.querySelector('pre.mermaid')) dibujarTodos();
  else document.documentElement.dataset.diagramas = 'listos';

  document.addEventListener('mp:tema', () => {
    if (window.mermaid) dibujarTodos();
  });
})();
