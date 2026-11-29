// Banco de preguntas: filtra, selecciona y exporta el guion de una entrevista.
(() => {
  'use strict';
  const { $, $$, almacen, datos, copiar, descargar } = window.MP;
  const lista = $('#banco-lista');
  if (!lista) return;

  const preguntas = datos('preguntas');
  const PARA = { operador: 'Para quien ejecuta', dueno: 'Para el dueño del proceso', ambos: 'Para ambos' };
  const bloques = [...new Set(preguntas.map((p) => p.bloque))];
  let elegidas = new Set(almacen.leer('guion', []));

  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const plano = (s) =>
    String(s ?? '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();

  const selBloque = $('#banco-bloque');
  bloques.forEach((b) => selBloque.insertAdjacentHTML('beforeend', `<option value="${esc(b)}">${esc(b)}</option>`));

  if (!preguntas.length) {
    lista.innerHTML = '<p class="estado">El banco de preguntas no está disponible en esta página. Recárgala o consulta el módulo 3.</p>';
    return;
  }

  function pintarBarra() {
    const n = elegidas.size;
    $('#banco-barra').hidden = n === 0;
    $('#banco-seleccion').textContent = n === 1 ? '1 pregunta en tu guion' : `${n} preguntas en tu guion`;
  }

  function pintar() {
    const texto = plano($('#banco-buscar').value.trim());
    const bloque = selBloque.value;
    const para = $('#banco-para').value;
    const visibles = preguntas.filter(
      (p) => (!bloque || p.bloque === bloque) && (!para || p.para === para || p.para === 'ambos') && (!texto || plano(p.pregunta + ' ' + p.revela + ' ' + p.bloque).includes(texto))
    );
    $('#banco-conteo').textContent = visibles.length === preguntas.length ? `${preguntas.length} preguntas en ${bloques.length} bloques.` : `${visibles.length} de ${preguntas.length} preguntas.`;
    const html = bloques
      .map((b) => {
        const delBloque = visibles.filter((p) => p.bloque === b);
        if (!delBloque.length) return '';
        const items = delBloque
          .map(
            (p) => `<li class="tarjeta">
              <input type="checkbox" id="q-${p.id}" value="${p.id}"${elegidas.has(p.id) ? ' checked' : ''}>
              <label for="q-${p.id}">
                <span class="texto">${esc(p.pregunta)}</span>
                <span class="nota">${esc(p.revela)}</span>
                <span class="meta">${PARA[p.para] || ''}${p.fuente ? ', fuente: ' + esc(p.fuente) : ''}</span>
              </label>
            </li>`
          )
          .join('');
        return `<h2>${esc(b)}</h2><ul class="tarjetas">${items}</ul>`;
      })
      .join('');
    lista.innerHTML = html || '<p class="estado">Ninguna pregunta coincide con esos filtros. Borra la búsqueda o cambia de bloque.</p>';
    pintarBarra();
  }

  function guion() {
    const lineas = [
      '# Guion de entrevista',
      '',
      '- Proceso:',
      '- Persona y rol:',
      '- Fecha:',
      '',
      '> Apertura: «Quiero entender cómo se hace hoy este trabajo, con sus atajos y sus problemas. No estoy evaluando a nadie: evalúo el proceso. Lo que me cuentes lo resumo por temas.»',
      '',
    ];
    bloques.forEach((b) => {
      const delBloque = preguntas.filter((p) => p.bloque === b && elegidas.has(p.id));
      if (!delBloque.length) return;
      lineas.push(`## ${b}`, '');
      delBloque.forEach((p) => lineas.push(`- [ ] ${p.pregunta}`, `  - Busca: ${p.revela}`, '  - Respuesta:', ''));
    });
    lineas.push('## Cierre', '', '- [ ] Te repito lo que entendí: … ¿Así es? ¿Qué me faltó?', '- [ ] ¿Con quién más debo hablar?', '');
    return lineas.join('\n');
  }

  lista.addEventListener('change', (e) => {
    if (e.target.type !== 'checkbox') return;
    if (e.target.checked) elegidas.add(e.target.value);
    else elegidas.delete(e.target.value);
    almacen.guardar('guion', [...elegidas]);
    pintarBarra();
  });
  ['#banco-buscar', '#banco-bloque', '#banco-para'].forEach((s) => $(s).addEventListener('input', pintar));
  $('#banco-copiar').addEventListener('click', (e) => copiar(guion(), e.currentTarget));
  $('#banco-descargar').addEventListener('click', () => descargar('guion-de-entrevista.md', guion(), 'text/markdown'));
  $('#banco-vaciar').addEventListener('click', () => {
    elegidas = new Set();
    almacen.guardar('guion', []);
    $$('input[type="checkbox"]', lista).forEach((c) => (c.checked = false));
    pintarBarra();
    $('#banco-buscar').focus();
  });

  pintar();
})();
