// Matriz de oportunidades (paso 7): puntaje, beneficio, recuperación, ROI y orden recomendado.
(() => {
  'use strict';
  const { $, almacen, copiar, descargar, formato } = window.MP;
  const cuerpo = $('#matriz-tabla tbody');
  if (!cuerpo) return;

  const TIPOS = {
    1: 'Eliminar o simplificar',
    2: 'Funcionalidad nativa',
    3: 'Comprar un SaaS',
    4: 'Integración o workflow',
    5: 'RPA o pantalla',
    6: 'IA como paso',
    7: 'Agente de IA',
    8: 'Software a medida',
    0: 'No hacer por ahora',
  };
  const ORDEN_TIPOS = ['1', '2', '3', '4', '5', '6', '7', '8', '0'];

  // Caso Circuito (empresa ficticia, cifras ilustrativas). Coincide con el módulo 12.
  const EJEMPLO = window.MP_EJEMPLO_MATRIZ || {
    costoHora: 20000,
    filas: [
      { nombre: 'Crear la factura en Siigo desde el pedido pagado', tipo: '4', horas: 69, automatizable: 90, construccion: 4500000, mensual: 150000, valor: 5, factibilidad: 3, riesgo: 3, adopcion: 5, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Eliminar la hoja «Pedidos del día»', tipo: '1', horas: 40, automatizable: 100, construccion: 800000, mensual: 100000, valor: 4, factibilidad: 5, riesgo: 5, adopcion: 3, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Validar la dirección y generar la guía por API', tipo: '4', horas: 77.2, automatizable: 85, construccion: 6000000, mensual: 250000, valor: 5, factibilidad: 4, riesgo: 3, adopcion: 4, confianza: 'media', semaforo: 'verde' },
      { nombre: 'Aviso de despacho automático', tipo: '2', horas: 30, automatizable: 90, construccion: 200000, mensual: 0, valor: 3, factibilidad: 5, riesgo: 4, adopcion: 4, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Responder «¿dónde está mi pedido?»', tipo: '6', horas: 27, automatizable: 60, construccion: 5000000, mensual: 400000, valor: 3, factibilidad: 2, riesgo: 2, adopcion: 3, confianza: 'baja', semaforo: 'amarillo' },
      { nombre: 'Asistir garantías con aprobación humana', tipo: '6', horas: 19, automatizable: 40, construccion: 3000000, mensual: 150000, valor: 2, factibilidad: 3, riesgo: 3, adopcion: 3, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Conciliación automática de pagos', tipo: '4', horas: 13, automatizable: 70, construccion: 1200000, mensual: 50000, valor: 2, factibilidad: 3, riesgo: 4, adopcion: 4, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Reporte semanal programado', tipo: '2', horas: 11, automatizable: 90, construccion: 200000, mensual: 0, valor: 2, factibilidad: 5, riesgo: 5, adopcion: 4, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Borrador de ficha de producto con revisión', tipo: '6', horas: 20, automatizable: 50, construccion: 1500000, mensual: 100000, valor: 2, factibilidad: 4, riesgo: 3, adopcion: 4, confianza: 'alta', semaforo: 'verde' },
      { nombre: 'Agente autónomo de ventas por WhatsApp', tipo: '0', horas: 110, automatizable: 30, construccion: 20000000, mensual: 1500000, valor: 5, factibilidad: 1, riesgo: 1, adopcion: 2, confianza: 'baja', semaforo: 'rojo' },
      { nombre: 'Alerta de punto de reorden', tipo: '4', horas: 13, automatizable: 50, construccion: 1000000, mensual: 50000, valor: 2, factibilidad: 2, riesgo: 4, adopcion: 4, confianza: 'media', semaforo: 'amarillo' },
    ],
  };

  let estado = almacen.leer('matriz', { costoHora: '', filas: [] });
  if (!estado || !Array.isArray(estado.filas)) estado = { costoHora: '', filas: [] };

  const num = (v) => {
    const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
    return Number.isFinite(n) ? n : 0;
  };
  const nota = (v) => Math.min(5, Math.max(1, Math.round(num(v)) || 1));
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  function calcular() {
    const costoHora = num(estado.costoHora);
    return estado.filas.map((f, i) => {
      const valor = nota(f.valor);
      const factibilidad = nota(f.factibilidad);
      const riesgo = nota(f.riesgo);
      const adopcion = nota(f.adopcion);
      const facilidad = (factibilidad + riesgo + adopcion) / 3;
      const beneficio = num(f.horas) * (num(f.automatizable) / 100) * costoHora;
      const mensual = num(f.mensual);
      const construccion = num(f.construccion);
      const neto = beneficio - mensual;
      const costoAno = construccion + 12 * mensual;
      const fuera = f.tipo === '0' || f.semaforo === 'rojo';
      const cuadrante = valor >= 3 ? (facilidad >= 3 ? 'Hacer ahora' : 'Planear') : facilidad >= 3 ? 'Relleno' : 'Descartar';
      const observaciones = [];
      if (f.tipo === '0') observaciones.push('En la lista de «no hacer por ahora»');
      if (f.semaforo === 'rojo') observaciones.push('Semáforo en rojo: primero los datos');
      if (f.semaforo === 'amarillo') observaciones.push('Semáforo en amarillo: suma el tiempo de limpieza');
      if (f.confianza === 'baja') observaciones.push('Confianza baja: mide antes de decidir');
      if (!fuera && beneficio > 0 && neto <= 0) observaciones.push('Operarla cuesta más de lo que ahorra');
      if (!fuera && costoHora > 0 && !num(f.horas)) observaciones.push('Faltan las horas en juego');
      return {
        ...f,
        i,
        id: 'O' + (i + 1),
        valor,
        factibilidad,
        riesgo,
        adopcion,
        facilidad,
        puntaje: valor * factibilidad * riesgo * adopcion,
        beneficio,
        neto,
        construccion,
        payback: neto > 0 && construccion > 0 ? construccion / neto : neto > 0 ? 0 : null,
        roi: costoAno > 0 ? (12 * beneficio - costoAno) / costoAno : null,
        fuera,
        cuadrante: fuera ? 'Ahora no' : cuadrante,
        observaciones,
      };
    });
  }

  const ordenar = (filas) => [...filas].sort((a, b) => Number(a.fuera) - Number(b.fuera) || b.puntaje - a.puntaje || b.neto - a.neto);

  // ---------- tabla editable ----------
  const entrada = (tipo, valor, etiqueta, clave, extra = '') => `<input type="${tipo}" value="${esc(valor)}" aria-label="${etiqueta}" data-clave="${clave}" ${extra}>`;
  const selector = (opciones, valor, etiqueta, clave) =>
    `<select aria-label="${etiqueta}" data-clave="${clave}">${opciones.map(([k, v]) => `<option value="${k}"${String(valor ?? '') === String(k) ? ' selected' : ''}>${v}</option>`).join('')}</select>`;
  const NOTAS = [1, 2, 3, 4, 5].map((n) => [n, n]);

  function pintarTabla() {
    cuerpo.innerHTML = estado.filas
      .map((f, i) => {
        const id = 'O' + (i + 1);
        return `<tr data-indice="${i}">
        <td>${id}</td>
        <td>${entrada('text', f.nombre, `${id}: nombre de la oportunidad`, 'nombre')}</td>
        <td>${selector(ORDEN_TIPOS.map((k) => [k, TIPOS[k]]), f.tipo, `${id}: tipo de solución`, 'tipo')}</td>
        <td>${entrada('number', f.horas, `${id}: horas al mes en juego`, 'horas', 'min="0" step="0.1" inputmode="decimal"')}</td>
        <td>${entrada('number', f.automatizable, `${id}: porcentaje automatizable`, 'automatizable', 'min="0" max="100" step="1" inputmode="decimal"')}</td>
        <td>${entrada('number', f.construccion, `${id}: costo de construir`, 'construccion', 'min="0" step="1000" inputmode="numeric"')}</td>
        <td>${entrada('number', f.mensual, `${id}: costo mensual de operar`, 'mensual', 'min="0" step="1000" inputmode="numeric"')}</td>
        <td>${selector(NOTAS, nota(f.valor), `${id}: valor`, 'valor')}</td>
        <td>${selector(NOTAS, nota(f.factibilidad), `${id}: factibilidad`, 'factibilidad')}</td>
        <td>${selector(NOTAS, nota(f.riesgo), `${id}: riesgo, 5 es riesgo bajo`, 'riesgo')}</td>
        <td>${selector(NOTAS, nota(f.adopcion), `${id}: adopción`, 'adopcion')}</td>
        <td>${selector([['', 'Sin definir'], ['alta', 'Alta'], ['media', 'Media'], ['baja', 'Baja']], f.confianza, `${id}: confianza del dato`, 'confianza')}</td>
        <td>${selector([['', 'Sin definir'], ['verde', 'Verde'], ['amarillo', 'Amarillo'], ['rojo', 'Rojo']], f.semaforo, `${id}: semáforo de datos`, 'semaforo')}</td>
        <td><button class="boton boton-secundario boton-chico" type="button" data-accion="quitar" aria-label="Quitar ${id}">Quitar</button></td>
      </tr>`;
      })
      .join('');
    if (!estado.filas.length) cuerpo.innerHTML = '<tr><td colspan="14">Aún no hay oportunidades. Agrega una, tráelas desde la escalera o carga el ejemplo de Circuito.</td></tr>';
  }

  // ---------- gráfica ----------
  function pintarGrafica(filas) {
    const zona = $('#matriz-grafica');
    const W = 680;
    const H = 440;
    const m = { izq: 56, der: 24, sup: 20, inf: 52 };
    const x = (v) => m.izq + ((v - 0.5) / 5) * (W - m.izq - m.der);
    const y = (v) => H - m.inf - ((v - 0.5) / 5) * (H - m.sup - m.inf);

    // Separa los puntos que caen en la misma coordenada
    const grupos = new Map();
    filas.forEach((f) => {
      const k = `${f.facilidad.toFixed(2)}|${f.valor}`;
      if (!grupos.has(k)) grupos.set(k, []);
      grupos.get(k).push(f);
    });
    const puntos = [];
    grupos.forEach((g) => {
      g.forEach((f, j) => {
        const ang = (2 * Math.PI * j) / g.length;
        const r = g.length > 1 ? 13 : 0;
        puntos.push({ f, cx: x(f.facilidad) + r * Math.cos(ang), cy: y(f.valor) + r * Math.sin(ang) });
      });
    });

    const marcas = [1, 2, 3, 4, 5];
    const svg = `<svg class="matriz-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Matriz de valor frente a facilidad con ${filas.length} oportunidades">
      <line class="guia" x1="${x(3)}" y1="${m.sup}" x2="${x(3)}" y2="${H - m.inf}"/>
      <line class="guia" x1="${m.izq}" y1="${y(3)}" x2="${W - m.der}" y2="${y(3)}"/>
      <line class="eje" x1="${m.izq}" y1="${H - m.inf}" x2="${W - m.der}" y2="${H - m.inf}"/>
      <line class="eje" x1="${m.izq}" y1="${m.sup}" x2="${m.izq}" y2="${H - m.inf}"/>
      ${marcas.map((v) => `<text class="rotulo" x="${x(v)}" y="${H - m.inf + 18}" text-anchor="middle">${v}</text><text class="rotulo" x="${m.izq - 10}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
      <text class="rotulo" x="${(m.izq + W - m.der) / 2}" y="${H - 10}" text-anchor="middle">Facilidad (factibilidad, riesgo y adopción)</text>
      <text class="rotulo" transform="translate(16 ${(m.sup + H - m.inf) / 2}) rotate(-90)" text-anchor="middle">Valor</text>
      <text class="cuadrante" x="${W - m.der - 8}" y="${m.sup + 18}" text-anchor="end">Hacer ahora</text>
      <text class="cuadrante" x="${m.izq + 8}" y="${m.sup + 18}">Planear</text>
      <text class="cuadrante" x="${W - m.der - 8}" y="${H - m.inf - 10}" text-anchor="end">Relleno</text>
      <text class="cuadrante" x="${m.izq + 8}" y="${H - m.inf - 10}">Descartar</text>
      ${puntos
        .map(
          ({ f, cx, cy }) => `<g class="punto-grupo" tabindex="0" role="img" data-id="${f.id}" aria-label="${f.id}, ${esc(f.nombre || 'sin nombre')}: valor ${f.valor}, facilidad ${formato.numero(f.facilidad, 1)}, puntaje ${f.puntaje}${f.fuera ? ', fuera del orden' : ''}">
            <circle cx="${cx}" cy="${cy}" r="20" fill="transparent"/>
            <circle class="punto" cx="${cx}" cy="${cy}" r="9"${f.fuera ? ' fill-opacity="0.25"' : ''}/>
            <text class="punto-id" x="${cx + 13}" y="${cy - 9}">${f.id}</text>
          </g>`
        )
        .join('')}
    </svg><div class="matriz-globo" hidden></div>`;
    zona.innerHTML = filas.length ? svg : '<p class="estado">La matriz se dibuja cuando hay al menos una oportunidad.</p>';

    const globo = $('.matriz-globo', zona);
    if (!globo) return;
    const mostrar = (g) => {
      const f = filas.find((z) => z.id === g.dataset.id);
      globo.innerHTML = `<strong>${f.id}. ${esc(f.nombre || 'Sin nombre')}</strong><br>${TIPOS[f.tipo] || 'Sin tipo'}<br>Valor ${f.valor}, facilidad ${formato.numero(f.facilidad, 1)}, puntaje ${f.puntaje}${f.fuera ? '<br>Fuera del orden' : ''}`;
      globo.hidden = false;
      const caja = zona.getBoundingClientRect();
      const p = g.querySelector('.punto').getBoundingClientRect();
      const izquierda = Math.min(Math.max(p.left - caja.left + 18, 0), Math.max(caja.width - globo.offsetWidth, 0));
      globo.style.left = izquierda + 'px';
      globo.style.top = Math.max(p.top - caja.top - globo.offsetHeight - 8, 0) + 'px';
    };
    zona.querySelectorAll('.punto-grupo').forEach((g) => {
      g.addEventListener('mouseenter', () => mostrar(g));
      g.addEventListener('focus', () => mostrar(g));
      g.addEventListener('mouseleave', () => (globo.hidden = true));
      g.addEventListener('blur', () => (globo.hidden = true));
    });
  }

  // ---------- orden ----------
  function pintarOrden(filas) {
    const orden = ordenar(filas);
    let n = 0;
    $('#matriz-orden tbody').innerHTML = orden.length
      ? orden
          .map((f) => {
            const clase = f.cuadrante === 'Hacer ahora' ? 'etiqueta-verde' : f.cuadrante === 'Ahora no' || f.cuadrante === 'Descartar' ? 'etiqueta-rojo' : 'etiqueta-azul';
            return `<tr>
            <td class="num-celda">${f.fuera ? '—' : ++n}</td>
            <td>${f.id}</td>
            <td>${esc(f.nombre || 'Sin nombre')}<br><small>${TIPOS[f.tipo] || 'Sin tipo'}</small></td>
            <td class="num-celda">${f.puntaje}</td>
            <td><span class="etiqueta ${clase}">${f.cuadrante}</span></td>
            <td class="num-celda">${formato.pesos(f.beneficio)}</td>
            <td class="num-celda">${formato.pesos(f.neto)}</td>
            <td class="num-celda">${f.payback === null ? '—' : f.payback === 0 ? 'Inmediata' : formato.numero(f.payback, 1) + ' meses'}</td>
            <td class="num-celda">${f.roi === null ? '—' : formato.numero(f.roi * 100) + ' %'}</td>
            <td>${f.observaciones.map(esc).join('. ')}</td>
          </tr>`;
          })
          .join('')
      : '<tr><td colspan="10">Sin oportunidades todavía.</td></tr>';
  }

  function pintarResultados() {
    const filas = calcular();
    pintarGrafica(filas);
    pintarOrden(filas);
  }

  const aviso = (texto) => ($('#matriz-estado').textContent = texto);
  function guardar(mensaje) {
    const ok = almacen.guardar('matriz', estado);
    aviso(ok ? mensaje || 'Guardado en este navegador.' : 'No se pudo guardar en este navegador. Descarga el .json para no perder la matriz.');
  }

  // ---------- eventos ----------
  const costo = $('#matriz-costo');
  costo.value = estado.costoHora ?? '';
  costo.addEventListener('input', () => {
    estado.costoHora = costo.value;
    guardar();
    pintarResultados();
  });

  const alCambiar = (e) => {
    const t = e.target;
    if (!t.dataset.clave) return;
    estado.filas[Number(t.closest('tr').dataset.indice)][t.dataset.clave] = t.value;
    guardar();
    pintarResultados();
  };
  cuerpo.addEventListener('input', alCambiar);
  cuerpo.addEventListener('change', alCambiar);
  cuerpo.addEventListener('click', (e) => {
    const boton = e.target.closest('button[data-accion="quitar"]');
    if (!boton) return;
    estado.filas.splice(Number(boton.closest('tr').dataset.indice), 1);
    guardar('Oportunidad quitada.');
    pintarTabla();
    pintarResultados();
    $('#matriz-agregar').focus();
  });

  const filaVacia = (nombre = '', horas = '') => ({ nombre, tipo: '4', horas, automatizable: '', construccion: '', mensual: '', valor: 3, factibilidad: 3, riesgo: 3, adopcion: 3, confianza: '', semaforo: '' });

  $('#matriz-agregar').addEventListener('click', () => {
    estado.filas.push(filaVacia());
    guardar();
    pintarTabla();
    pintarResultados();
    $('tr:last-child input', cuerpo).focus();
  });

  $('#matriz-ejemplo').addEventListener('click', () => {
    if (estado.filas.length && !window.confirm('Esto reemplaza la matriz actual por el ejemplo de Circuito. ¿Continuar?')) return;
    estado = JSON.parse(JSON.stringify(EJEMPLO));
    costo.value = estado.costoHora;
    guardar('Ejemplo de Circuito cargado. Circuito es una empresa ficticia y sus cifras son ilustrativas.');
    pintarTabla();
    pintarResultados();
  });

  $('#matriz-fichas').addEventListener('click', () => {
    const fichas = almacen.leer('fichas', { lista: [] });
    const lista = (fichas.lista || []).filter((f) => (f.nombre || '').trim());
    if (!lista.length) return aviso('No hay procesos con nombre en la ficha de proceso. Crea uno allí primero.');
    lista.forEach((f) => {
      const pasos = (f.pasos || []).filter((p) => p.tipo !== 'fisico');
      const min = pasos.reduce((s, p) => s + num(p.trabajo) * ((p.casos === '' || p.casos === undefined ? 100 : num(p.casos)) / 100), 0);
      const retrabajo = (f.retrabajo || []).reduce((s, r) => s + (num(r.casos) * num(r.minutos)) / 60, 0);
      const horas = Math.round(((min * num(f.volumen)) / 60 + retrabajo) * 10) / 10;
      estado.filas.push(filaVacia(f.nombre, horas || ''));
      if (!num(estado.costoHora) && num(f.costoHora)) estado.costoHora = f.costoHora;
    });
    costo.value = estado.costoHora ?? '';
    guardar(`${lista.length === 1 ? 'Se agregó 1 proceso' : `Se agregaron ${lista.length} procesos`} con sus horas administrativas al mes. Divide cada uno en oportunidades concretas.`);
    pintarTabla();
    pintarResultados();
  });

  $('#matriz-vaciar').addEventListener('click', () => {
    if (!estado.filas.length || !window.confirm('¿Quitar todas las oportunidades de este navegador? No se puede deshacer.')) return;
    estado.filas = [];
    guardar('Matriz vacía.');
    pintarTabla();
    pintarResultados();
  });

  // ---------- exportar ----------
  const texto = (v) => String(v ?? '').replace(/\|/g, '/');
  function markdown() {
    const orden = ordenar(calcular());
    let n = 0;
    return [
      '# Matriz de oportunidades',
      '',
      `Costo por hora: ${formato.pesos(num(estado.costoHora))}. Puntaje = valor × factibilidad × riesgo × adopción (riesgo: 5 = bajo).`,
      '',
      '| N.º | ID | Oportunidad | Tipo de solución | Puntaje | Cuadrante | Beneficio mensual | Neto mensual | Recuperación | ROI año 1 | Observaciones |',
      '|---|---|---|---|---|---|---|---|---|---|---|',
      ...orden.map(
        (f) =>
          `| ${f.fuera ? '—' : ++n} | ${f.id} | ${texto(f.nombre)} | ${TIPOS[f.tipo] || ''} | ${f.puntaje} | ${f.cuadrante} | ${formato.pesos(f.beneficio)} | ${formato.pesos(f.neto)} | ${f.payback === null ? '—' : formato.numero(f.payback, 1) + ' meses'} | ${f.roi === null ? '—' : formato.numero(f.roi * 100) + ' %'} | ${texto(f.observaciones.join('. '))} |`
      ),
      '',
    ].join('\n');
  }
  function csv() {
    const celda = (v) => {
      const s = String(v ?? '');
      return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const cab = ['id', 'oportunidad', 'tipo_de_solucion', 'horas_mes_en_juego', 'pct_automatizable', 'valor_1a5', 'factibilidad_1a5', 'riesgo_1a5_invertido', 'adopcion_1a5', 'puntaje', 'confianza_dato', 'semaforo_datos', 'costo_construccion', 'costo_mensual', 'beneficio_mensual', 'payback_meses', 'cuadrante'];
    const filas = calcular().map((f) => [f.id, f.nombre, TIPOS[f.tipo] || '', num(f.horas), num(f.automatizable), f.valor, f.factibilidad, f.riesgo, f.adopcion, f.puntaje, f.confianza || '', f.semaforo || '', f.construccion, num(f.mensual), Math.round(f.beneficio), f.payback === null ? '' : f.payback.toFixed(1), f.cuadrante]);
    return [cab, ...filas].map((r) => r.map(celda).join(',')).join('\n') + '\n';
  }
  $('#matriz-copiar-md').addEventListener('click', (e) => copiar(markdown(), e.currentTarget));
  $('#matriz-descargar-csv').addEventListener('click', () => descargar('matriz-de-oportunidades.csv', '﻿' + csv(), 'text/csv'));
  $('#matriz-descargar-json').addEventListener('click', () => descargar('matriz-de-oportunidades.json', JSON.stringify(estado, null, 2), 'application/json'));

  pintarTabla();
  pintarResultados();
})();
