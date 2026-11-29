// Ficha de proceso: captura los pasos del estado actual, calcula las métricas del módulo 5,
// genera el diagrama de carriles en Mermaid y exporta la ficha en Markdown o JSON.
(() => {
  'use strict';
  const { $, $$, almacen, copiar, descargar, formato } = window.MP;

  const form = $('#ficha');
  if (!form) return;

  const CAMPOS = ['nombre', 'disparador', 'resultado', 'dueno', 'cliente', 'volumen', 'costoHora', 'alcance', 'reglas', 'excepciones', 'dolores', 'fuenteDatos', 'confianza'];
  const VALORES = { '': 'Sin clasificar', cliente: 'Valor para el cliente', negocio: 'Necesario para el negocio', ninguno: 'Sin valor' };

  const EJEMPLO = {
    nombre: 'Despachar un pedido (caso Circuito)',
    disparador: 'El pedido queda pagado en Shopify',
    resultado: 'El cliente recibe el número de guía',
    dueno: 'Andrés, líder de operaciones',
    cliente: 'El comprador',
    volumen: 1200,
    costoHora: 20000,
    alcance: 'Incluye pedidos de la tienda en línea con despacho nacional. Excluye devoluciones, garantías y ventas cerradas por WhatsApp.',
    reglas: 'Si el pago está pendiente, se verifica en Wompi antes de alistar.\nSi la dirección está incompleta, se escribe al cliente y el pedido espera.',
    excepciones: 'Dirección incompleta: 6 % de los pedidos; la resuelve Andrés por WhatsApp.\nFactura con error de digitación: 3 %; la corrige Sofía.',
    dolores: '«La hoja de pedidos existe porque la bodega no tiene usuario de Shopify».\n«Facturo mirando el correo del pedido en otra ventana».',
    fuenteDatos: 'Tiempos estimados en taller con Andrés y Sofía. El 6 % de direcciones incompletas salió de contar una semana de la hoja.',
    confianza: 'media',
    pasos: [
      { paso: 'Copiar el pedido del correo a la hoja «Pedidos del día»', rol: 'Operaciones', sistema: 'Gmail, Sheets', trabajo: 2, espera: 40, calidad: 97, casos: 100, tipo: 'admin', valor: 'ninguno' },
      { paso: 'Verificar el pago en Wompi', rol: 'Operaciones', sistema: 'Wompi', trabajo: 1, espera: 30, calidad: 99, casos: 20, tipo: 'admin', valor: 'negocio' },
      { paso: 'Digitar la factura electrónica en Siigo', rol: 'Contabilidad', sistema: 'Siigo', trabajo: 3, espera: 240, calidad: 97, casos: 100, tipo: 'admin', valor: 'negocio' },
      { paso: 'Alistar y empacar', rol: 'Bodega', sistema: 'Sheets', trabajo: 4, espera: 60, calidad: 98, casos: 100, tipo: 'fisico', valor: 'cliente' },
      { paso: 'Generar la guía en la web del agregador', rol: 'Operaciones', sistema: 'Agregador de envíos', trabajo: 2.5, espera: 30, calidad: 94, casos: 100, tipo: 'admin', valor: 'cliente' },
      { paso: 'Pegar la guía en Shopify y marcar enviado', rol: 'Operaciones', sistema: 'Shopify', trabajo: 1, espera: 10, calidad: 99, casos: 100, tipo: 'admin', valor: 'ninguno' },
      { paso: 'Avisar al cliente por WhatsApp con la guía', rol: 'Atención al cliente', sistema: 'WhatsApp', trabajo: 1.5, espera: 60, calidad: 98, casos: 100, tipo: 'admin', valor: 'cliente' },
    ],
    retrabajo: [
      { que: 'Corregir facturas con error de digitación', casos: 36, minutos: 15 },
      { que: 'Pedir al cliente la dirección completa', casos: 72, minutos: 6 },
    ],
  };

  const nueva = () => ({ id: 'f' + Date.now().toString(36), nombre: '', pasos: [], retrabajo: [], volumen: '', costoHora: '' });

  let estado = almacen.leer('fichas', { actual: null, lista: [] });
  if (!Array.isArray(estado.lista)) estado = { actual: null, lista: [] };
  if (!estado.lista.length) {
    const f = nueva();
    estado.lista.push(f);
    estado.actual = f.id;
  }
  const actual = () => estado.lista.find((f) => f.id === estado.actual) || estado.lista[0];

  const num = (v) => {
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : 0;
  };

  // ---------- cálculo ----------
  function calcular(f) {
    const pasos = f.pasos.filter((p) => (p.paso || '').trim());
    let trabajo = 0;
    let trabajoAdmin = 0;
    let espera = 0;
    let calidad = 1;
    pasos.forEach((p) => {
      const parte = p.casos === '' || p.casos === undefined ? 1 : num(p.casos) / 100;
      const t = num(p.trabajo) * parte;
      trabajo += t;
      if (p.tipo !== 'fisico') trabajoAdmin += t;
      espera += num(p.espera) * parte;
      if (p.calidad !== '' && p.calidad !== undefined && num(p.calidad) > 0) calidad *= Math.min(num(p.calidad), 100) / 100;
    });
    const volumen = num(f.volumen);
    const costoHora = num(f.costoHora);
    const horasBase = (trabajoAdmin * volumen) / 60;
    const horasFisicas = ((trabajo - trabajoAdmin) * volumen) / 60;
    const horasRetrabajo = f.retrabajo.reduce((s, r) => s + (num(r.casos) * num(r.minutos)) / 60, 0);
    const horasAdmin = horasBase + horasRetrabajo;
    const lead = trabajo + espera;
    const roles = [...new Set(pasos.map((p) => (p.rol || '').trim()).filter(Boolean))];
    const sistemas = [...new Set(pasos.flatMap((p) => (p.sistema || '').split(',').map((s) => s.trim())).filter(Boolean))];
    let traspasos = 0;
    for (let i = 1; i < pasos.length; i++) if ((pasos[i].rol || '').trim() && (pasos[i].rol || '').trim() !== (pasos[i - 1].rol || '').trim()) traspasos += 1;
    return { pasos, trabajo, trabajoAdmin, espera, lead, calidad, volumen, costoHora, horasBase, horasFisicas, horasRetrabajo, horasAdmin, roles, sistemas, traspasos, razon: lead > 0 ? trabajo / lead : 0, costoMes: horasAdmin * costoHora };
  }

  function lectura(f, c) {
    const notas = [];
    if (!c.pasos.length) return ['Agrega pasos con sus tiempos para ver la lectura.'];
    const conEspera = [...c.pasos].sort((a, b) => num(b.espera) - num(a.espera))[0];
    if (conEspera && num(conEspera.espera) > 0) {
      const parte = c.espera > 0 ? (num(conEspera.espera) * (num(conEspera.casos || 100) / 100)) / c.espera : 0;
      notas.push(`La mayor espera está antes de «${conEspera.paso}»: ${formato.numero(num(conEspera.espera))} min (${formato.numero(parte * 100)} % de toda la espera). Ahí está la cola; pregunta por qué el caso se queda quieto.`);
    }
    if (c.lead > 0 && c.razon < 0.1) notas.push(`Solo el ${formato.numero(c.razon * 100, 1)} % del tiempo total es trabajo. Acelerar los pasos casi no acorta el proceso: lo que pesa son las esperas entre personas.`);
    const peor = [...c.pasos].filter((p) => num(p.calidad) > 0).sort((a, b) => num(a.calidad) - num(b.calidad))[0];
    if (peor && num(peor.calidad) < 97) notas.push(`El paso que más falla es «${peor.paso}» (${formato.numero(num(peor.calidad))} % completo y correcto). Busca la causa aguas arriba antes de automatizarlo.`);
    if (c.pasos.length > 1 && c.calidad < 0.9) notas.push(`Solo el ${formato.numero(c.calidad * 100)} % de los casos recorre el proceso sin tropiezos: ${formato.numero((1 - c.calidad) * 100)} de cada 100 necesitan corrección o aclaración en algún punto.`);
    if (c.traspasos >= 3) notas.push(`Hay ${c.traspasos} traspasos entre roles. Cada uno es un punto donde el caso espera o pierde información.`);
    if (c.sistemas.length >= 3) notas.push(`El proceso toca ${c.sistemas.length} sistemas (${c.sistemas.join(', ')}). Revisa qué dato se copia a mano de uno a otro.`);
    const sinValor = c.pasos.filter((p) => p.valor === 'ninguno');
    if (sinValor.length) notas.push(`${sinValor.length === 1 ? 'Marcaste un paso' : `Marcaste ${sinValor.length} pasos`} sin valor (${sinValor.map((p) => `«${String(p.paso).replace(/[«»]/g, '"')}»`).join(', ')}). Antes de automatizarlos, intenta eliminarlos.`);
    if (c.horasRetrabajo > 0 && c.horasAdmin > 0) notas.push(`El retrabajo suma ${formato.numero(c.horasRetrabajo, 1)} horas al mes, el ${formato.numero((c.horasRetrabajo / c.horasAdmin) * 100)} % del trabajo administrativo.`);
    if (!c.volumen) notas.push('Falta el volumen mensual: sin él no hay horas ni costo. Si nadie lo sabe, cuéntalo durante una semana.');
    if (f.confianza === 'baja') notas.push('La confianza en los datos es baja. Contrasta los tiempos con otra fuente antes de armar el caso de negocio.');
    return notas.length ? notas : ['No hay alertas con estos datos. Verifica que los tiempos de espera estén registrados.'];
  }

  // ---------- Mermaid ----------
  const limpio = (s, max = 58) => {
    const t = String(s || '').replace(/["«»<>&{}[\]()|#;`]/g, ' ').replace(/\s+/g, ' ').trim();
    return t.length > max ? t.slice(0, max - 1).trim() + '…' : t;
  };

  function mermaid(f, c) {
    if (!c.pasos.length) return '';
    const lineas = ['flowchart LR'];
    const porRol = new Map();
    c.pasos.forEach((p, i) => {
      const rol = (p.rol || '').trim() || 'Sin rol';
      if (!porRol.has(rol)) porRol.set(rol, []);
      porRol.get(rol).push(`    s${i + 1}["${i + 1}. ${limpio(p.paso)}"]`);
    });
    lineas.push(`  ini(["${limpio(f.disparador || 'Inicio')}"])`);
    let n = 0;
    porRol.forEach((nodos, rol) => {
      lineas.push(`  subgraph r${n++}["${limpio(rol, 40)}"]`, ...nodos, '  end');
    });
    lineas.push(`  fin(["${limpio(f.resultado || 'Fin')}"])`);
    lineas.push(`  ini --> s1`);
    for (let i = 1; i < c.pasos.length; i++) lineas.push(`  s${i} --> s${i + 1}`);
    lineas.push(`  s${c.pasos.length} --> fin`);
    return lineas.join('\n');
  }

  // ---------- Markdown ----------
  function markdown(f, c) {
    const celda = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\n/g, ' ');
    const lineas = [
      `# Ficha de proceso: ${f.nombre || 'sin nombre'}`,
      '',
      `- **Empieza cuando:** ${f.disparador || ''}`,
      `- **Termina cuando:** ${f.resultado || ''}`,
      `- **Dueño:** ${f.dueno || ''}`,
      `- **Quién recibe el resultado:** ${f.cliente || ''}`,
      `- **Casos al mes:** ${f.volumen || ''}`,
      `- **Alcance:** ${celda(f.alcance)}`,
      `- **Confianza en los datos:** ${f.confianza || 'sin definir'}. ${celda(f.fuenteDatos)}`,
      '',
      '## Pasos del estado actual',
      '',
      '| # | Paso | Rol | Sistema | Trabajo (min) | Espera antes (min) | % completo y correcto | % de casos | Tipo | Valor |',
      '|---|---|---|---|---|---|---|---|---|---|',
      ...c.pasos.map((p, i) => `| ${i + 1} | ${celda(p.paso)} | ${celda(p.rol)} | ${celda(p.sistema)} | ${celda(p.trabajo)} | ${celda(p.espera)} | ${celda(p.calidad)} | ${celda(p.casos === '' || p.casos === undefined ? 100 : p.casos)} | ${p.tipo === 'fisico' ? 'Físico' : 'Administrativo'} | ${VALORES[p.valor || '']} |`),
      '',
    ];
    if (f.retrabajo.length) {
      lineas.push('## Retrabajo', '', '| Qué se repite o corrige | Casos al mes | Minutos por caso |', '|---|---|---|', ...f.retrabajo.map((r) => `| ${celda(r.que)} | ${celda(r.casos)} | ${celda(r.minutos)} |`), '');
    }
    lineas.push(
      '## Línea base',
      '',
      `- Trabajo por caso: ${formato.numero(c.trabajo, 1)} min (${formato.numero(c.trabajoAdmin, 1)} administrativos)`,
      `- Tiempo total por caso (lead time): ${formato.numero(c.lead)} min (${formato.numero(c.lead / 60, 1)} h)`,
      `- Razón de actividad: ${formato.numero(c.razon * 100, 1)} %`,
      `- % completo y correcto acumulado: ${formato.numero(c.calidad * 100)} %`,
      `- Horas administrativas al mes: ${formato.numero(c.horasAdmin, 1)} (${formato.numero(c.horasBase, 1)} de trabajo + ${formato.numero(c.horasRetrabajo, 1)} de retrabajo)`,
      `- Costo administrativo al mes: ${formato.pesos(c.costoMes)}`,
      '',
      '## Lectura',
      '',
      ...lectura(f, c).map((n) => `- ${n}`),
      ''
    );
    const bloque = (titulo, texto) => {
      if ((texto || '').trim()) lineas.push(`## ${titulo}`, '', ...texto.trim().split('\n').map((l) => `- ${l.trim()}`), '');
    };
    bloque('Decisiones y reglas', f.reglas);
    bloque('Excepciones', f.excepciones);
    bloque('Dolores y atajos', f.dolores);
    const diagrama = mermaid(f, c);
    if (diagrama) lineas.push('## Diagrama de carriles', '', '```mermaid', diagrama, '```', '');
    return lineas.join('\n');
  }

  // ---------- interfaz ----------
  const cuerpoPasos = $('#ficha-pasos tbody');
  const cuerpoRetrabajo = $('#ficha-retrabajo tbody');
  const selector = $('#ficha-selector');
  const estadoTexto = $('#ficha-estado');

  const entrada = (tipo, valor, etiqueta, clave, extra = '') =>
    `<input type="${tipo}" value="${String(valor ?? '').replace(/"/g, '&quot;')}" aria-label="${etiqueta}" data-clave="${clave}" ${extra}>`;

  function filaPaso(p, i, total) {
    const tr = document.createElement('tr');
    tr.dataset.indice = i;
    tr.innerHTML = `
      <td class="num-celda">${i + 1}</td>
      <td>${entrada('text', p.paso, `Paso ${i + 1}: qué se hace`, 'paso', 'placeholder="Verbo + objeto"')}</td>
      <td>${entrada('text', p.rol, `Paso ${i + 1}: rol`, 'rol')}</td>
      <td>${entrada('text', p.sistema, `Paso ${i + 1}: sistema`, 'sistema')}</td>
      <td>${entrada('number', p.trabajo, `Paso ${i + 1}: minutos de trabajo`, 'trabajo', 'min="0" step="0.1" inputmode="decimal"')}</td>
      <td>${entrada('number', p.espera, `Paso ${i + 1}: minutos de espera antes`, 'espera', 'min="0" step="1" inputmode="decimal"')}</td>
      <td>${entrada('number', p.calidad, `Paso ${i + 1}: porcentaje completo y correcto`, 'calidad', 'min="0" max="100" step="1" inputmode="decimal"')}</td>
      <td>${entrada('number', p.casos === undefined ? 100 : p.casos, `Paso ${i + 1}: porcentaje de casos que pasan por aquí`, 'casos', 'min="0" max="100" step="1" inputmode="decimal"')}</td>
      <td><select aria-label="Paso ${i + 1}: tipo de trabajo" data-clave="tipo"><option value="admin"${p.tipo !== 'fisico' ? ' selected' : ''}>Administrativo</option><option value="fisico"${p.tipo === 'fisico' ? ' selected' : ''}>Físico</option></select></td>
      <td><select aria-label="Paso ${i + 1}: valor" data-clave="valor">${Object.entries(VALORES).map(([k, v]) => `<option value="${k}"${(p.valor || '') === k ? ' selected' : ''}>${v}</option>`).join('')}</select></td>
      <td><div class="fila-botones">
        <button class="boton boton-secundario boton-chico" type="button" data-accion="subir" aria-label="Subir el paso ${i + 1}"${i === 0 ? ' disabled' : ''}>Subir</button>
        <button class="boton boton-secundario boton-chico" type="button" data-accion="bajar" aria-label="Bajar el paso ${i + 1}"${i === total - 1 ? ' disabled' : ''}>Bajar</button>
        <button class="boton boton-secundario boton-chico" type="button" data-accion="quitar" aria-label="Quitar el paso ${i + 1}">Quitar</button>
      </div></td>`;
    return tr;
  }

  function filaRetrabajo(r, i) {
    const tr = document.createElement('tr');
    tr.dataset.indice = i;
    tr.innerHTML = `
      <td>${entrada('text', r.que, `Retrabajo ${i + 1}: qué se repite`, 'que')}</td>
      <td>${entrada('number', r.casos, `Retrabajo ${i + 1}: casos al mes`, 'casos', 'min="0" step="1" inputmode="numeric"')}</td>
      <td>${entrada('number', r.minutos, `Retrabajo ${i + 1}: minutos por caso`, 'minutos', 'min="0" step="1" inputmode="decimal"')}</td>
      <td><button class="boton boton-secundario boton-chico" type="button" data-accion="quitar" aria-label="Quitar el retrabajo ${i + 1}">Quitar</button></td>`;
    return tr;
  }

  function pintarSelector() {
    selector.innerHTML = estado.lista.map((f) => `<option value="${f.id}"${f.id === estado.actual ? ' selected' : ''}>${(f.nombre || 'Proceso sin nombre').replace(/</g, '&lt;')}</option>`).join('');
  }

  function pintarTablas() {
    const f = actual();
    cuerpoPasos.replaceChildren(...f.pasos.map((p, i) => filaPaso(p, i, f.pasos.length)));
    cuerpoRetrabajo.replaceChildren(...f.retrabajo.map(filaRetrabajo));
  }

  function pintarFormulario() {
    const f = actual();
    CAMPOS.forEach((c) => {
      if (form.elements[c]) form.elements[c].value = f[c] ?? '';
    });
    pintarTablas();
    pintarSelector();
    pintarResultados();
  }

  let temporizador = null;
  let ultimoDiagrama = '';

  function pintarResultados() {
    const f = actual();
    const c = calcular(f);
    const cifra = (dt, dd, nota = '') => `<div class="cifra"><dt>${dt}</dt><dd>${dd}${nota ? ` <small>${nota}</small>` : ''}</dd></div>`;
    $('#ficha-cifras').innerHTML = [
      cifra('Trabajo por caso', formato.numero(c.trabajo, 1), 'min'),
      cifra('Tiempo total por caso', c.lead >= 120 ? formato.numero(c.lead / 60, 1) : formato.numero(c.lead), c.lead >= 120 ? 'horas' : 'min'),
      cifra('Razón de actividad', formato.numero(c.razon * 100, 1), '%'),
      cifra('Completo y correcto, acumulado', formato.numero(c.calidad * 100), '%'),
      cifra('Horas administrativas al mes', formato.numero(c.horasAdmin, 1), c.horasRetrabajo ? `incluye ${formato.numero(c.horasRetrabajo, 1)} de retrabajo` : ''),
      cifra('Costo administrativo al mes', formato.pesos(c.costoMes)),
    ].join('');
    $('#ficha-lectura').innerHTML = lectura(f, c).map((n) => `<li>${n.replace(/</g, '&lt;')}</li>`).join('');

    const codigo = mermaid(f, c);
    $('#ficha-mermaid').textContent = codigo;
    const lienzo = $('#ficha-diagrama');
    if (!codigo) {
      lienzo.textContent = 'El diagrama aparece cuando hay al menos un paso.';
      ultimoDiagrama = '';
      return;
    }
    if (codigo === ultimoDiagrama) return;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      ultimoDiagrama = codigo;
      if (window.MPDiagramas) window.MPDiagramas.dibujarEn(lienzo, codigo);
    }, 500);
  }

  function guardar(mensaje) {
    const ok = almacen.guardar('fichas', estado);
    estadoTexto.textContent = ok ? mensaje || 'Guardado en este navegador.' : 'No se pudo guardar en este navegador. Descarga el .json para no perder la ficha.';
  }

  // Campos generales
  form.addEventListener('input', (e) => {
    const f = actual();
    const t = e.target;
    if (t.name && CAMPOS.includes(t.name)) {
      f[t.name] = t.value;
      if (t.name === 'nombre') pintarSelector();
    } else if (t.dataset.clave) {
      const tr = t.closest('tr');
      const tabla = t.closest('table').id === 'ficha-pasos' ? f.pasos : f.retrabajo;
      tabla[Number(tr.dataset.indice)][t.dataset.clave] = t.value;
    }
    guardar();
    pintarResultados();
  });

  form.addEventListener('click', (e) => {
    const boton = e.target.closest('button[data-accion]');
    if (!boton) return;
    const f = actual();
    const tr = boton.closest('tr');
    const i = Number(tr.dataset.indice);
    const esPaso = boton.closest('table').id === 'ficha-pasos';
    const lista = esPaso ? f.pasos : f.retrabajo;
    const accion = boton.dataset.accion;
    if (accion === 'quitar') lista.splice(i, 1);
    if (accion === 'subir' && i > 0) [lista[i - 1], lista[i]] = [lista[i], lista[i - 1]];
    if (accion === 'bajar' && i < lista.length - 1) [lista[i + 1], lista[i]] = [lista[i], lista[i + 1]];
    guardar();
    pintarTablas();
    pintarResultados();
    const destino = accion === 'quitar' ? (esPaso ? $('#ficha-agregar-paso') : $('#ficha-agregar-retrabajo')) : $(`tr[data-indice="${accion === 'subir' ? i - 1 : i + 1}"] button[data-accion="${accion}"]:not(:disabled)`, cuerpoPasos) || $(`tr[data-indice="${accion === 'subir' ? i - 1 : i + 1}"] input`, cuerpoPasos);
    if (destino) destino.focus();
  });

  $('#ficha-agregar-paso').addEventListener('click', () => {
    const f = actual();
    const anterior = f.pasos[f.pasos.length - 1];
    f.pasos.push({ paso: '', rol: anterior ? anterior.rol : '', sistema: '', trabajo: '', espera: '', calidad: '', casos: 100, tipo: 'admin', valor: '' });
    guardar();
    pintarTablas();
    $(`tr:last-child input`, cuerpoPasos).focus();
  });

  $('#ficha-agregar-retrabajo').addEventListener('click', () => {
    actual().retrabajo.push({ que: '', casos: '', minutos: '' });
    guardar();
    pintarTablas();
    $(`tr:last-child input`, cuerpoRetrabajo).focus();
  });

  selector.addEventListener('change', () => {
    estado.actual = selector.value;
    guardar('Proceso abierto.');
    pintarFormulario();
  });

  $('#ficha-nueva').addEventListener('click', () => {
    const f = nueva();
    estado.lista.push(f);
    estado.actual = f.id;
    guardar('Proceso nuevo creado.');
    pintarFormulario();
    form.elements.nombre.focus();
  });

  $('#ficha-ejemplo').addEventListener('click', () => {
    const f = { ...JSON.parse(JSON.stringify(EJEMPLO)), id: 'f' + Date.now().toString(36) };
    estado.lista.push(f);
    estado.actual = f.id;
    guardar('Ejemplo de Circuito cargado como un proceso nuevo. Circuito es una empresa ficticia.');
    pintarFormulario();
  });

  $('#ficha-borrar').addEventListener('click', () => {
    const f = actual();
    if (!window.confirm(`¿Eliminar «${f.nombre || 'Proceso sin nombre'}» de este navegador? No se puede deshacer.`)) return;
    estado.lista = estado.lista.filter((x) => x.id !== f.id);
    if (!estado.lista.length) estado.lista.push(nueva());
    estado.actual = estado.lista[0].id;
    guardar('Proceso eliminado.');
    pintarFormulario();
  });

  const nombreArchivo = () =>
    'ficha-' +
    ((actual().nombre || 'proceso')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'proceso');

  $('#ficha-copiar-md').addEventListener('click', (e) => copiar(markdown(actual(), calcular(actual())), e.currentTarget));
  $('#ficha-descargar-md').addEventListener('click', () => descargar(nombreArchivo() + '.md', markdown(actual(), calcular(actual())), 'text/markdown'));
  $('#ficha-descargar-json').addEventListener('click', () => descargar(nombreArchivo() + '.json', JSON.stringify(actual(), null, 2), 'application/json'));
  $('#ficha-abrir').addEventListener('change', async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    try {
      const f = JSON.parse(await archivo.text());
      if (!f || typeof f !== 'object' || !Array.isArray(f.pasos)) throw new Error('formato');
      f.id = 'f' + Date.now().toString(36);
      f.retrabajo = Array.isArray(f.retrabajo) ? f.retrabajo : [];
      estado.lista.push(f);
      estado.actual = f.id;
      guardar('Ficha abierta desde el archivo.');
      pintarFormulario();
    } catch {
      estadoTexto.textContent = 'Ese archivo no es una ficha exportada por esta herramienta. Abre un .json descargado desde aquí.';
    }
    e.target.value = '';
  });

  document.addEventListener('mp:tema', () => {
    ultimoDiagrama = '';
    pintarResultados();
  });

  pintarFormulario();
})();
