// Asistente de la escalera de soluciones (paso 6 del método).
// Un árbol de preguntas que va de la solución más simple a la más compleja.
(() => {
  'use strict';
  const { $, almacen, copiar } = window.MP;
  const zona = $('#escalera-pregunta');
  if (!zona) return;

  const PELDANOS = [
    'Eliminar o simplificar el paso',
    'Funcionalidad nativa del software que ya tienes',
    'Comprar un SaaS',
    'Integración por API o workflow determinista',
    'RPA o automatización de pantalla',
    'IA como paso dentro de un workflow',
    'Agente de IA con herramientas, acotado por un workflow',
    'Software a medida',
  ];

  // Cada nodo: pregunta, ayuda, peldaño que se está evaluando y a dónde lleva cada respuesta.
  const NODOS = {
    existe: {
      evalua: 1,
      pregunta: 'Si mañana se dejara de hacer este paso, ¿alguien lo notaría o se rompería algo?',
      ayuda: 'Pregunta a quien recibe el resultado: «¿para qué usas esto?». Los reportes que nadie lee y las copias «por si acaso» caen aquí.',
      si: 'compensa',
      no: { fin: 1, variante: 'eliminar' },
    },
    compensa: {
      evalua: 1,
      pregunta: '¿El paso existe solo para compensar otro problema?',
      ayuda: 'Por ejemplo: copiar algo porque alguien no tiene acceso al sistema, revisar porque el dato llega mal, pedir de nuevo información que ya se pidió.',
      si: { fin: 1, variante: 'causa' },
      no: 'nativo',
    },
    nativo: {
      evalua: 2,
      pregunta: '¿Algún sistema que ya pagas puede hacerlo con una función que hoy no está activada o configurada?',
      ayuda: 'Revisa la documentación y el plan contratado antes de responder: notificaciones automáticas, reglas, reportes programados, conectores oficiales.',
      si: { fin: 2 },
      no: 'estandar',
      nose: 'Antes de seguir, revisa la documentación del sistema y pregunta al proveedor. Es la verificación más barata de todo el método.',
    },
    estandar: {
      evalua: 3,
      pregunta: '¿Es una función que casi todas las empresas hacen igual, que no te diferencia y para la que hay productos maduros?',
      ayuda: 'Nómina, firma electrónica, agenda de citas, mesa de ayuda. Si el proceso es parte de lo que te hace distinto, responde que no.',
      si: { fin: 3 },
      no: 'reglas',
    },
    reglas: {
      evalua: 4,
      pregunta: '¿Puedes escribir los pasos y las decisiones como reglas «si… entonces…», con datos que llegan en campos estructurados?',
      ayuda: 'Si la entrada es texto libre, un PDF variable, una foto o un audio, o si la decisión depende del criterio de una persona, responde que no.',
      si: 'api',
      no: 'lenguaje',
    },
    api: {
      evalua: 4,
      pregunta: '¿Todos los sistemas que toca el paso tienen API, webhook o, al menos, exportación e importación?',
      ayuda: 'Revisa también qué plan habilita la API. Una exportación programada en CSV cuenta como «sí».',
      si: { fin: 4 },
      no: { fin: 5 },
      nose: 'Averígualo antes de decidir: la diferencia entre el peldaño 4 y el 5 es enorme en costo de mantenimiento. El módulo 10 tiene la lista de verificación «¿es integrable?».',
    },
    lenguaje: {
      evalua: 6,
      pregunta: 'El orden de los pasos es fijo, y lo que no se deja escribir como regla es leer o producir lenguaje: ¿clasificar, extraer datos, resumir o redactar?',
      ayuda: 'Ejemplos: decidir a qué área va un mensaje, sacar los campos de una factura, redactar el borrador de una respuesta.',
      si: 'reversible',
      no: 'impredecible',
    },
    impredecible: {
      evalua: 7,
      pregunta: '¿Es imposible predecir los pasos de antemano: hay decisiones encadenadas y una cola larga de casos distintos entre sí?',
      ayuda: 'Si puedes dibujar el flujo con unas pocas ramas, responde que no: es un workflow, aunque tenga pasos de IA.',
      si: 'vale',
      no: 'diferencial',
    },
    vale: {
      evalua: 7,
      pregunta: '¿El valor de cada caso justifica más costo y más latencia, y un error se puede detectar y revertir?',
      ayuda: 'Un agente hace muchas llamadas al modelo por tarea y sus errores se acumulan. Si un error no se detecta o no se puede deshacer, no es un buen candidato.',
      si: 'reversible',
      no: { fin: 0, variante: 'manual-agente' },
    },
    diferencial: {
      evalua: 8,
      pregunta: '¿El proceso es diferencial para el negocio y ninguna de las opciones anteriores lo cubre?',
      ayuda: 'El software a medida necesita dueño, pruebas, monitoreo y alguien que lo mantenga durante años.',
      si: { fin: 8 },
      no: { fin: 0, variante: 'manual' },
    },
    // Preguntas de riesgo, solo para las soluciones con IA
    reversible: {
      evalua: null,
      riesgo: true,
      pregunta: 'La acción que resulta de este paso, ¿se puede deshacer sin costo?',
      ayuda: 'Un borrador o una etiqueta se pueden corregir. Un pago, un mensaje enviado a un cliente o un borrado, no.',
      si: 'impacto',
      no: 'impacto',
      guarda: 'reversible',
    },
    impacto: {
      evalua: null,
      riesgo: true,
      pregunta: 'Si el sistema se equivoca, ¿afecta dinero, a un cliente o un dato regulado?',
      ayuda: 'Piensa en el peor caso razonable, no en el promedio.',
      si: 'personales',
      no: 'personales',
      guarda: 'impacto',
    },
    personales: {
      evalua: null,
      riesgo: true,
      pregunta: '¿El paso procesa datos personales de clientes o empleados?',
      ayuda: 'Nombre, cédula, dirección, teléfono, historial de compras, datos de salud.',
      si: { finIA: true },
      no: { finIA: true },
      guarda: 'personales',
    },
  };

  const RESULTADOS = {
    '1-eliminar': {
      titulo: 'Peldaño 1: eliminar el paso',
      porque: 'Si nadie nota su ausencia, el paso no produce valor. Automatizarlo sería pagar por hacer más rápido algo que sobra.',
      verifica: ['Confirma con quien recibe el resultado que de verdad no lo usa.', 'Quítalo dos semanas a modo de prueba antes de darlo por eliminado.', 'Anota las horas liberadas: son parte del caso de negocio.'],
    },
    '1-causa': {
      titulo: 'Peldaño 1: simplificar, atacando la causa',
      porque: 'El paso es un parche. Si arreglas lo que lo origina (un acceso que falta, un dato que llega mal, un formulario incompleto), desaparece sin construir nada.',
      verifica: ['Usa los cinco porqués hasta llegar a la causa.', 'Busca el arreglo aguas arriba: validar el dato donde nace, dar el acceso, cambiar quién aprueba.', 'Vuelve a pasar por la escalera lo que quede del paso.'],
    },
    2: {
      titulo: 'Peldaño 2: funcionalidad nativa',
      porque: 'Ya la pagas, la mantiene el proveedor y no agrega un sistema más que vigilar.',
      verifica: ['Comprueba que tu plan incluye la función.', 'Pruébala con casos reales, incluidas las excepciones del mapa.', 'Deja escrito quién la configuró y dónde.'],
    },
    3: {
      titulo: 'Peldaño 3: comprar un SaaS',
      porque: 'Para una función estándar, un producto maduro trae resueltos los casos límite que tardarías meses en descubrir.',
      verifica: ['Aplica la lista «¿es integrable?» del módulo 10: API, webhooks, exportación.', 'Calcula el costo a tu volumen, no el del plan de entrada.', 'Revisa dónde quedan los datos y cómo sacarlos si cambias de proveedor.'],
    },
    4: {
      titulo: 'Peldaño 4: integración por API o workflow determinista',
      porque: 'Con reglas explícitas, datos estructurados y API, el resultado es predecible, auditable y barato por ejecución. No hace falta un modelo.',
      verifica: ['Define el disparador (webhook mejor que consulta periódica) y la fuente de verdad de cada dato.', 'Diseña la idempotencia: repetir un evento no debe duplicar nada.', 'Decide a dónde van las excepciones: reintento, cola de revisión, alerta.', 'Elige entre plataforma de workflows y código propio con los criterios del módulo 10.'],
    },
    5: {
      titulo: 'Peldaño 5: RPA o automatización de pantalla',
      porque: 'Las reglas son claras, pero un sistema solo se deja usar por la pantalla. Es la opción más frágil: se rompe cuando cambia la interfaz.',
      verifica: ['Agota antes las alternativas: exportación programada, correo de notificación que se pueda leer, convenio con el proveedor.', 'Proceso estable y de alto volumen: RPA clásico. Proceso variable o de bajo volumen: agente de navegador con aprobación humana en los pasos irreversibles.', 'Planea el mantenimiento: alguien tiene que enterarse el día que la pantalla cambie.'],
    },
    6: {
      titulo: 'Peldaño 6: IA como paso dentro de un workflow',
      porque: 'El flujo es fijo y solo una parte exige leer o producir lenguaje. El modelo hace esa parte; el resto sigue siendo código y reglas.',
      verifica: ['Pide salida estructurada y valídala en código antes de usarla.', 'Arma un conjunto de evaluación con 20 a 50 casos reales, incluidos los que hoy salen mal.', 'Estima el costo por caso con el modelo más económico que pase la evaluación.'],
    },
    7: {
      titulo: 'Peldaño 7: agente de IA con herramientas, acotado por un workflow',
      porque: 'Los pasos no se pueden predecir, el valor por caso lo justifica y el error se detecta y se revierte. Aun así, el agente trabaja dentro de un flujo que le pone límites.',
      verifica: ['Empieza por un solo agente con pocas herramientas, cada una con el mínimo permiso.', 'Clasifica cada herramienta por riesgo; las de escritura irreversible exigen aprobación.', 'Define condiciones de parada, límite de pasos y de gasto.', 'Registra cada decisión y cada llamada a herramienta desde el primer día.'],
    },
    8: {
      titulo: 'Peldaño 8: software a medida',
      porque: 'El proceso te diferencia y nada de lo anterior lo cubre. Es la opción con más control y con más responsabilidad.',
      verifica: ['Nombra al dueño y a quien lo va a mantener.', 'Presupuesta pruebas, monitoreo y un año de mantenimiento, no solo la construcción.', 'Separa la lógica de negocio de las integraciones para poder cambiar de proveedor.'],
    },
    '0-manual': {
      titulo: 'Déjalo manual por ahora',
      porque: 'No es una regla, no es una tarea de lenguaje acotada, no justifica un agente y no es diferencial. Automatizarlo hoy costaría más de lo que devuelve.',
      verifica: ['Documenta cómo se hace bien: un procedimiento claro ya es una mejora.', 'Vuelve a evaluarlo cuando cambie el volumen o el sistema.', 'Revisa si partiendo el paso en dos, una parte sí cae en un peldaño anterior.'],
    },
    '0-manual-agente': {
      titulo: 'No es candidato a agente: déjalo con una persona',
      porque: 'El valor por caso no cubre el costo, o un error no se podría detectar o deshacer. Un agente aquí agrega riesgo.',
      verifica: ['Busca partes del paso que sí se puedan asistir: reunir la información, proponer un borrador.', 'Si el problema es que el error no se detecta, diseña primero la verificación.', 'Ponlo en la lista de «no hacer por ahora» con la razón.'],
    },
  };

  let estado = { paso: '', historia: [], respuestas: {}, final: null };

  const pintarPeldanos = (actual, elegido) => {
    $('#escalera-peldanos').innerHTML = PELDANOS.map((nombre, i) => {
      const n = i + 1;
      let est = '';
      if (elegido !== null && elegido !== undefined) est = n === elegido ? 'elegido' : n < elegido || elegido === 0 ? 'descartado' : '';
      else if (actual) est = n === actual ? 'actual' : n < actual ? 'descartado' : '';
      const lector = est === 'elegido' ? ' (recomendado)' : est === 'descartado' ? ' (descartado)' : est === 'actual' ? ' (en evaluación)' : '';
      return `<li data-estado="${est}"><span class="n">${n}</span><span>${nombre}<span class="solo-lector">${lector}</span></span></li>`;
    }).join('');
  };

  function preguntar(id) {
    const nodo = NODOS[id];
    estado.final = null;
    $('#escalera-resultado').innerHTML = '';
    if (nodo.evalua) pintarPeldanos(nodo.evalua, null);
    zona.innerHTML = `
      <p class="estado">${nodo.riesgo ? 'Riesgo de la solución con IA' : `Evaluando el peldaño ${nodo.evalua}`}</p>
      <p class="pregunta-grande" id="escalera-texto" tabindex="-1">${nodo.pregunta}</p>
      <p>${nodo.ayuda}</p>
      <div class="fila-botones">
        <button class="boton" type="button" data-r="si">Sí</button>
        <button class="boton" type="button" data-r="no">No</button>
        ${nodo.nose ? '<button class="boton boton-secundario" type="button" data-r="nose">No lo sé</button>' : ''}
        ${estado.historia.length ? '<button class="boton boton-secundario" type="button" data-r="atras">Volver a la pregunta anterior</button>' : ''}
      </div>
      <p class="aviso aviso-nota" id="escalera-nose" hidden></p>`;
    zona.dataset.nodo = id;
  }

  function terminar(destino) {
    let clave;
    let elegido;
    if (destino.finIA) {
      elegido = estado.peldanoIA;
      clave = String(elegido);
    } else {
      elegido = destino.fin;
      clave = destino.variante ? `${destino.fin}-${destino.variante}` : String(destino.fin);
    }
    const r = RESULTADOS[clave];
    pintarPeldanos(null, elegido);

    let ia = '';
    let textoIA = '';
    if (destino.finIA) {
      const { reversible, impacto, personales } = estado.respuestas;
      const alto = reversible === 'no' || impacto === 'si';
      const nivel = alto ? 'Nivel 2: la IA ejecuta solo después de que una persona aprueba. Empieza en nivel 1 (la IA propone, la persona ejecuta) hasta que las evaluaciones lo respalden.' : 'Nivel 3 como meta: la IA ejecuta y una persona revisa por muestreo o por excepción. Empieza en modo sombra y en nivel 2 las primeras semanas.';
      const controles = [
        'Autorización en el sistema de destino, no en el prompt: la credencial del flujo solo puede hacer lo que el paso necesita.',
        alto ? 'Aprobación humana antes de toda acción irreversible o con efecto sobre dinero o clientes.' : 'Revisión por muestreo y alerta cuando la salida no pase la validación.',
        'Evaluaciones que se corren en cada cambio de prompt, de modelo o de herramienta.',
      ];
      if (personales === 'si') controles.push('Datos personales: envía al modelo solo lo necesario, revisa retención y ubicación del proveedor, y verifica que la finalidad esté cubierta por la autorización del titular (en Colombia, Ley 1581 de 2012).');
      if (elegido === 7) controles.push('No combines en el mismo agente acceso a datos privados, lectura de contenido externo no confiable y capacidad de enviar información hacia afuera.');
      textoIA = `\n\n**Autonomía recomendada:** ${nivel}\n\n**Controles:**\n${controles.map((c) => `- ${c}`).join('\n')}`;
      ia = `<h3>Autonomía recomendada</h3><p>${nivel}</p><h3>Controles mínimos</h3><ul class="lectura">${controles.map((c) => `<li>${c}</li>`).join('')}</ul>`;
    }

    const paso = ($('#escalera-paso').value || '').trim();
    const md = `## ${paso || 'Paso sin nombre'}\n\n**Tipo de solución:** ${r.titulo}\n\n**Por qué:** ${r.porque}\n\n**Antes de construir:**\n${r.verifica.map((v) => `- ${v}`).join('\n')}${textoIA}\n`;
    estado.final = { elegido, titulo: r.titulo, md, paso };

    zona.innerHTML = `<p class="estado">Clasificación terminada</p><div class="fila-botones"><button class="boton boton-secundario" type="button" data-r="atras">Volver a la pregunta anterior</button><button class="boton boton-secundario" type="button" data-r="reiniciar">Clasificar otro paso</button></div>`;
    $('#escalera-resultado').innerHTML = `
      <div class="adhesivo" id="escalera-veredicto" tabindex="-1">
        <p class="adhesivo-titulo">${r.titulo}</p>
        ${paso ? `<p>Para: ${paso.replace(/</g, '&lt;')}</p>` : ''}
      </div>
      <div class="panel">
        <h3>Por qué</h3>
        <p>${r.porque}</p>
        <h3>Antes de construir</h3>
        <ul class="lectura">${r.verifica.map((v) => `<li>${v}</li>`).join('')}</ul>
        ${ia}
        <div class="fila-botones">
          <button class="boton" type="button" id="escalera-a-matriz"${elegido === 0 ? ' disabled' : ''}>Agregar a la matriz de oportunidades</button>
          <button class="boton boton-secundario" type="button" id="escalera-copiar">Copiar como Markdown</button>
        </div>
        <p class="estado" id="escalera-aviso" role="status">${elegido === 0 ? 'Lo que se deja manual no entra a la matriz. Anótalo en tu lista de «no hacer por ahora».' : ''}</p>
      </div>`;
    $('#escalera-veredicto').focus();
  }

  function responder(r) {
    const id = zona.dataset.nodo;
    if (r === 'reiniciar') {
      estado = { paso: '', historia: [], respuestas: {}, final: null };
      $('#escalera-paso').value = '';
      preguntar('existe');
      $('#escalera-paso').focus();
      return;
    }
    if (r === 'atras') {
      const previo = estado.historia.pop();
      if (previo) preguntar(previo);
      $('#escalera-texto')?.focus();
      return;
    }
    const nodo = NODOS[id];
    if (r === 'nose') {
      const aviso = $('#escalera-nose');
      aviso.hidden = false;
      aviso.textContent = nodo.nose;
      return;
    }
    if (nodo.guarda) estado.respuestas[nodo.guarda] = r;
    if (id === 'lenguaje' && r === 'si') estado.peldanoIA = 6;
    if (id === 'vale' && r === 'si') estado.peldanoIA = 7;
    const destino = nodo[r];
    estado.historia.push(id);
    if (typeof destino === 'string') {
      preguntar(destino);
      $('#escalera-texto').focus();
    } else terminar(destino);
  }

  zona.addEventListener('click', (e) => {
    const boton = e.target.closest('button[data-r]');
    if (boton) responder(boton.dataset.r);
  });

  $('#escalera-resultado').addEventListener('click', (e) => {
    if (e.target.id === 'escalera-copiar' && estado.final) copiar(estado.final.md, e.target);
    if (e.target.id === 'escalera-a-matriz' && estado.final) {
      const matriz = almacen.leer('matriz', { costoHora: '', filas: [] });
      matriz.filas = Array.isArray(matriz.filas) ? matriz.filas : [];
      matriz.filas.push({ nombre: estado.final.paso || 'Oportunidad sin nombre', tipo: String(estado.final.elegido), horas: '', automatizable: '', construccion: '', mensual: '', valor: 3, factibilidad: 3, riesgo: 3, adopcion: 3, confianza: '', semaforo: '' });
      const ok = almacen.guardar('matriz', matriz);
      $('#escalera-aviso').innerHTML = ok ? 'Agregada. Complétala en la <a href="herramienta-matriz.html">matriz de oportunidades</a>.' : 'No se pudo guardar en este navegador. Copia el resultado como Markdown.';
      e.target.disabled = true;
    }
  });

  preguntar('existe');
})();
