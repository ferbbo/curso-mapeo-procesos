# 01 · Metodologías de mapeo y levantamiento de procesos

Informe de investigación para el curso «Mapeo de procesos e identificación de automatizaciones». Corte: 29-nov-2026.

**Cómo leer las marcas de verificación.** Sin marca = leí la página fuente en esta sesión. **[B]** = el dato viene del resumen de un buscador y no abrí la página. **[NV]** = no verificado en esta sesión (conocimiento general o fuente inaccesible); confirmar antes de publicar. Las preguntas marcadas **[P]** son propuestas mías, no citas.

---

## 1. Jerarquía y arquitectura de procesos

**Tres marcos para ordenar «todo lo que hace la empresa»:**

| Marco | Qué aporta | Límite |
|---|---|---|
| Cadena de valor (Porter) | Descompone la empresa en «actividades estratégicamente relevantes» para ver dónde nace la ventaja (más precio o menos costo); cada actividad debe sumar valor, no solo costar. https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-value-chain.aspx | Es estratégico, no operativo. La división clásica en actividades primarias y de apoyo es de Porter (1985) [NV: la página de HBS no la enumera]. |
| Estratégicos / misionales / de apoyo (+ evaluación) | Clasificación habitual en Colombia y en sistemas de gestión: los misionales son la cadena de valor; los de apoyo los soportan; los de evaluación miden. Documento del ICBF que cita a Función Pública (2019) [B]: https://www.icbf.gov.co/system/files/procesos/a10.ms_.de_anexo_modelo_operacion_por_procesos_v1.pdf | Fácil de dibujar, pero tiende a copiar el organigrama. Su relación con ISO 9001:2015 §4.4 queda [NV]. |
| APQC PCF | Taxonomía de referencia; la versión intersectorial vigente es la 8.0 (publicada el 27-feb-2026 [B]). https://www.apqc.org/process-frameworks/pcf-faqs | Dice **qué** se hace, no **cómo**. |

**Los 5 niveles del PCF** (colateral de APQC «Understanding the PCF Elements»; los nombres de categoría pueden haber cambiado en la v8.0 [NV]): https://www.apqc.org/sites/default/files/files/PCF%20Collateral/Understanding%20the%20PCF%20Elements%20%20-%20FINAL.pdf

| Nivel | Definición APQC | Ejemplo de numeración |
|---|---|---|
| 1 Categoría | Agrupación más general; hay 13 | 1.0 Develop Vision and Strategy |
| 2 Grupo de procesos | «grupo de procesos que forman parte de ejecutar una categoría» | 1.1 |
| 3 Proceso | «un solo proceso» | 1.1.1 Assess the external environment |
| 4 Actividad | «paso clave para ejecutar un proceso» | 1.1.1.1 |
| 5 Tarea | «elemento de trabajo que compone una actividad» | 1.1.1.1.1 |

Las 13 categorías: 1 Visión y estrategia · 2 Productos y servicios · 3 Mercadeo y ventas · 4 Entrega de productos físicos · 5 Entrega de servicios · 6 Servicio al cliente · 7 Capital humano · 8 TI · 9 Recursos financieros · 10 Activos · 11 Riesgo y cumplimiento · 12 Relaciones externas · 13 Capacidades de negocio.

Reglas de uso que APQC da y que sirven para pymes (FAQ de APQC, enlace arriba):
- El PCF es «un índice de lo que hace la organización», no de cómo lo ejecuta.
- No adaptarlo para que refleje el organigrama: usarlo como **lista de selección** («pick list») y ordenar la secuencia en los mapas propios.
- Renombrar con el lenguaje de la casa, pero conservar el ID de cinco dígitos para poder comparar.
- Antes de agregar o quitar un elemento: ¿lo voy a comparar?, ¿solo lo llamamos distinto?, ¿sé definirlo?

**Niveles de mapa.** No hay numeración estándar: SAP Signavio pone el nivel 0 en la cadena de valor y el nivel 3 en el mapa detallado; otros esquemas usan cinco niveles hasta la instrucción de trabajo [B]. https://www.signavio.com/wiki/process-discovery/business-process-mapping-levels/ Lección para el curso: acordar el nivel antes de empezar.

**Receta de inventario para pyme o mediana [P]:**
1. Listar de punta a punta lo que la empresa entrega (misionales), usando las categorías 1–6 del PCF como lista de chequeo.
2. Agregar apoyo (7–13) solo donde exista trabajo real.
3. Nombrar cada proceso con verbo + objeto y con la fórmula disparador → resultado («empieza cuando… termina cuando…»). https://dev.to/crismoteam/how-to-run-a-process-discovery-workshop-4f4n
4. Por proceso, una fila: dueño, disparador, salida, cliente, volumen, sistemas, documentado sí/no.

---

## 2. Notaciones y cuándo usar cada una

| Notación | Pregunta que responde | Úsala cuando | No la uses para |
|---|---|---|---|
| SIPOC | ¿Dónde empieza y termina, quién entrega y quién recibe? | Fijar alcance antes del detalle; 4–7 pasos de alto nivel [B]. https://asq.org/quality-resources/sipoc · https://en.wikipedia.org/wiki/SIPOC | Ver excepciones o tiempos |
| Diagrama de flujo simple | ¿Qué pasos y decisiones hay? | Un solo rol, pocas ramas | Procesos con muchos traspasos |
| Carriles (swimlane) | ¿Quién hace qué y dónde se traspasa? | La responsabilidad cambia a lo largo del flujo; deja ver un dueño faltante o un aprobador saturado. https://creately.com/guides/questions-to-ask-when-creating-a-new-process/ | Medir tiempos |
| BPMN 2.0 | ¿Cuál es la lógica exacta (eventos, excepciones, mensajes)? | El mapa alimenta una automatización o un motor de flujo | Talleres con gente que no conoce la notación |
| VSM / mapa con métricas | ¿Dónde se va el tiempo y la calidad? | Priorizar mejoras con números | Documentar reglas de decisión |
| Customer journey | ¿Qué vive el cliente? | Arrancar desde la experiencia. https://www.nngroup.com/articles/journey-mapping-101/ [B] | Ver la trastienda |
| Service blueprint | ¿Qué pasa detrás de cada punto de contacto? | Servicios omnicanal o entre varias áreas | Flujos puramente internos |
| DMN / tabla de decisión | ¿Con qué reglas se decide? | Una compuerta acumula muchas condiciones | Secuencia de pasos |
| RACI | ¿Quién responde, ejecuta, opina, se entera? | Hay pasos «del equipo» sin dueño | Flujo [NV] |
| Matriz de sistemas y datos | ¿Qué sistema es la fuente de verdad de cada dato y dónde se copia a mano? | Antes de cualquier integración. Creately (enlace arriba) | — |

**BPMN: subconjunto mínimo útil.** Estándar de OMG: https://www.omg.org/spec/BPMN/2.0.2/ [NV].
- **Eventos:** inicio (cómo se dispara), fin (resultado de negocio), intermedios o de borde para excepciones y temporizadores.
- **Tareas:** verbo + objeto.
- **Compuertas:** XOR (una sola ruta) y AND (rutas en paralelo).
- **Pool y lanes:** un pool por participante independiente; lanes para roles internos.
- **Flujo de secuencia** dentro del pool; **flujo de mensaje** entre pools.

**Errores típicos y regla que los evita:**

| Error | Regla | Fuente |
|---|---|---|
| Sin evento de inicio o fin, o fin genérico | Mostrarlos siempre; nombrar el estado («Factura pagada» / «Factura rechazada») | https://docs.camunda.io/docs/components/best-practices/modeling/creating-readable-process-models/ |
| Flujo de secuencia cruzando pools | Entre pools, solo mensajes | https://help.bizagi.com/platform/en/best_practices_in_modeling.htm |
| Ramificar desde una tarea | Siempre con compuerta, con la X visible | Camunda, Bizagi |
| Una compuerta que une y divide a la vez | Separar; cerrar cada división con una unión del mismo tipo | Bizagi; 7PMG G4 |
| Abusar de la compuerta OR | Preferir XOR y AND: menos errores | 7PMG G5: https://www.vdaalst.com/publications/p574.pdf |
| Diagrama gigante | Descomponer si pasa de 50 elementos (por encima, la probabilidad de error tiende a superar el 50 %) | 7PMG G7 |
| Etiquetas vagas | Verbo + objeto | 7PMG G6; Bizagi |
| Lanes vacías o para tareas automáticas | Una lane solo si alguien ejecuta algo en ella; a veces quitarlas mejora la lectura | Bizagi; Camunda |
| El camino feliz no se distingue | Dibujarlo primero, de izquierda a derecha; luego las alternativas | Bizagi; Camunda |

**VSM en oficina: cuatro números por paso.** Karen Martin y Mike Osterling [B]: https://www.slideshare.net/KarenMartinGroup/value-stream-mapping-in-nonmanufacturing-environments · https://www.slideshare.net/KarenMartinGroup/metricsbased-process-mapping-webinar-materials
- **Tiempo de proceso (PT, «touch time»):** lo que toma hacer el trabajo si se pudiera hacer sin interrupciones.
- **Lead time (LT):** PT más esperas y demoras, en horas hábiles.
- **% completo y correcto (%C&A):** porcentaje de veces que quien recibe puede trabajar sin corregir, completar ni aclarar.
- **Derivados:** razón de actividad = PT/LT × 100; %C&A acumulado = producto de los %C&A.

Lectura (Red Hat): si LT es mucho mayor que PT, hay colas, casi siempre en los traspasos; si %C&A es bajo, preguntar por qué en una retrospectiva sin culpas. https://redhat.com/de/blog/metrics-based-process-mapping-mbpm

**Service blueprint (NN/g).** Es «la parte dos» del customer journey: acciones del cliente, acciones visibles (frontstage), acciones tras bambalinas (backstage), procesos de soporte y evidencia, separados por las líneas de interacción, de visibilidad y de interacción interna. Sirve para hallar el eslabón débil que causa una mala experiencia. https://www.nngroup.com/articles/service-blueprints-definition/

**DMN.** Una tabla de decisión son reglas en filas; la política «Unique» exige que no se solapen; «First» toma la primera que coincide (más difícil de razonar); «Collect» devuelve varias. https://docs.camunda.io/docs/components/best-practices/modeling/choosing-the-dmn-hit-policy/ Para el curso: si un rombo necesita más de dos o tres condiciones, sacar la lógica a una tabla [P].

---

## 3. Técnicas de levantamiento

**La brecha central.** Todo proceso tiene tres formas: lo que **creemos** que es, lo que **realmente** es y lo que **debería** ser. La distancia entre la segunda y la tercera es desperdicio; la que hay entre la primera y la segunda suele ser igual de grande, y por eso hay que ir a ver. El riesgo del taller en sala es documentar la primera. Mark Graban, 2007 (sin autor original identificado): https://leanblog.org/2007/07/3-forms-of-any-process Para el curso conviene una cuarta: lo **documentado** (el SOP) [P].

| Técnica | Sirve para | Sesgo o costo | Fuente |
|---|---|---|---|
| Entrevista al dueño | Intención, política, indicadores | Describe el proceso diseñado | dev.to (enlace en §1) |
| Entrevista a quien opera | El proceso real y sus dolores | Olvida lo que ya no nota; puede callar por miedo a perder el puesto | https://www.bpminstitute.org/resources/articles/using-interviews-document-business-processes/ |
| Taller | Negociar y validar entre áreas | Agenda difícil; dominan una o dos voces | BPMInstitute; dev.to |
| Observación / gemba / shadowing | Doble digitación, hojas paralelas, conocimiento tácito | La gente cambia al ser observada | https://www.heflo.com/blog/elicitation-techniques · https://www.lean.org/lexicon-terms/gemba/ |
| Análisis de documentos y sistemas | Cuantificar lo que la gente estima | El documento puede estar viejo | heflo |
| Diario de trabajo («day in the life») | Reparto del tiempo y frecuencia de atajos | Autorreporte | https://sheffield.pressbooks.pub/workarounds/chapter/discovery/ [B] |
| Grabación de pantalla | SOP paso a paso con capturas por clic | Captura clics, no razones; UiPath Task Capture limita a 500 acciones por captura [B] | https://docs.uipath.com/task-capture/docs/capture-process |
| Process mining | Flujo real y variantes desde los registros del sistema | Exige datos; no ve lo que ocurre fuera del sistema | Abajo |
| Task mining | Qué hace la gente en el escritorio entre un evento y otro | Privacidad; mucho ruido | Abajo |

**Reglas de oficio verificadas:**
- **Triangular.** Entrevistar para entender la intención, observar para ver la conducta, analizar datos para cuantificar y usar el taller para resolver los conflictos entre las tres. Ejemplo de heflo: el supervisor dice «la recepción toma veinte minutos»; al observar, eso solo se cumple cuando la remisión coincide con la orden de compra.
- **Insistir en hablar con quien ejecuta**, aunque el jefe se ofrezca «para no interrumpir la operación» (BPMInstitute).
- **Tamaño del grupo:** 4–6 personas (BPMInstitute) o 3–8 (dev.to).
- **Antes de la sesión:** enviar las preguntas y pedir muestras de formatos y documentos (BPMInstitute).
- **Usar escenarios reales** y pedir que muestren las herramientas (BPMInstitute).
- **Gemba:** seguir un solo caso de principio a fin a través de las áreas (Lean Enterprise Institute).
- **Taller de 90 minutos** (dev.to): 10 de alcance, 40 de camino feliz con las excepciones en un «parqueadero», 20 de excepciones, 15 de validación y roles, 5 de cierre. Cubre un proceso de 10–20 pasos. Diagrama limpio en 48 horas.

**AS-IS frente a TO-BE.** El primer mapa es del estado actual, con atajos, revisiones repetidas y pasos saltados. Las ideas de mejora se anotan aparte. Los equipos maduros contrastan el mapa con casos reales y, si pueden, con minería. https://www.signavio.com/wiki/process-discovery/process-mapping-mistakes/

**Process mining y task mining.**
- **Qué son.** La minería de procesos usa los registros de eventos del sistema para mostrar el proceso real (una «radiografía»). La de tareas registra las acciones en el escritorio (clics, copiar y pegar, tiempo por aplicación). Microsoft: https://learn.microsoft.com/en-us/power-automate/process-advisor-overview · Celonis: https://www.celonis.com/insights/topics/what-is-task-mining
- **Requisito mínimo:** un registro con ID de caso, actividad y marca de tiempo. La elección del ID de caso define el alcance. No hay mínimo de datos, pero la muestra debe ser representativa. Fluxicon (Disco): https://fluxicon.com/book/read/dataext/
- **Cuándo vale la pena [P]:** el proceso vive en un sistema con registro (ERP, CRM, mesa de ayuda, tienda en línea), hay volumen para que las variantes importen y se sospechan desviaciones. En una pyme que opera por WhatsApp y Excel no hay registro que minar: primero entrevista y observación.
- **Mercado 2026.** Gartner renombró la categoría como «Process Intelligence Platforms» (5-may-2026): une minería de procesos y de tareas, modelado y descubrimiento de automatizaciones. SAP Signavio se declara líder: https://news.sap.com/2026/05/sap-signavio-gartner-magic-quadrant-process-intelligence-platforms/ Celonis y Pega también [B]; Microsoft y UiPath, [NV]. Salesforce compró Apromore (cierre 3-nov-2025) [B]: https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-apromore/
- **Entrada barata.** Power Automate incluye minería de procesos y de tareas en la licencia Premium (50 MB de capacidad por licencia) y una prueba de 90 días (Microsoft, enlace arriba). Precio por usuario [NV]. Disco es la opción de escritorio de Fluxicon.

---

## 4. Banco de preguntas de levantamiento

Fuentes: **[CR]** Creately (40 preguntas, act. oct-2026) https://creately.com/guides/questions-to-ask-when-creating-a-new-process/ · **[DV]** dev.to (enlace en §1) · **[SN]** ServiceNow https://www.servicenow.com/community/workflow-data-fabric-blog/opportunity-analysis-of-right-rpa-candidate/ba-p/2917698 · **[CI]** agencia Ciela https://ciela.ai/blogs/what-to-ask-on-discovery-call-for-ai-automation · **[HF]** heflo · **[GA]** Gemba Academy https://blog.gembaacademy.com/?p=22165 · **[SH]** Sheffield · **[P]** propia. Traducción y adaptación mías.

**Apertura**
- «Cuéntame qué pasa cuando [disparador]. Empieza desde el principio.» [DV]
- Dejar hablar sin interrumpir y anotar cada herramienta, persona y vacío. [CI]
- Evitar «¿cómo funciona el proceso?»: invita a respuestas vagas. [B] https://skills.visual-paradigm.com/?p=881
- «¿Qué le dirías a un compañero nuevo en su primer día?» La gente suelta el lenguaje oficial. [DV]

**Disparador, alcance y propósito**
- ¿Qué evento inicia el proceso y cuál lo termina? [CR]
- ¿Qué casos, sedes o productos quedan incluidos y cuáles no? [CR]
- ¿Para qué sirve esta actividad y quién necesita su salida? [GA]

**Entradas y salidas**
- ¿Qué solicitud, dato o documento se necesita para empezar, quién lo entrega y en qué formato? [CR]
- ¿Llega en papel, digital o por voz? [SN]
- ¿Cómo sabes que una entrada está completa? ¿Qué pasa si falta información o se contradice? [CR]
- ¿Qué produce exactamente: una decisión, un registro, un servicio? ¿Quién lo recibe y qué lo hace aceptable? [CR]

**Volumen, frecuencia y tiempos**
- ¿Cuántos casos por día y por semana? ¿Hay picos? [SN]
- ¿Cuánto toma atender un caso de punta a punta? [SN]
- ¿Cuánto tarda este paso normalmente y qué lo demora? [DV]
- ¿Cuánto pasa entre que llega la solicitud y el primer contacto? [CI]
- Si no saben el volumen, eso ya es un hallazgo. [CI]

**Pasos, roles y traspasos**
- ¿Quién toca el proceso y en qué orden? [DV]
- ¿Dónde pasa el trabajo de un rol, equipo o sistema a otro? ¿Qué información viaja y cómo confirma el que recibe? [CR]
- ¿Dónde suele esperar, devolverse o perder contexto una solicitud? [CR]

**Decisiones y reglas**
- ¿Hay una decisión aquí? ¿Qué determina el camino? [DV]
- ¿Qué regla o evidencia define la ruta? ¿Quién puede aprobar una excepción y dónde queda registrado? [CR]
- ¿Qué parte es regla con datos estructurados, regla con datos no estructurados y juicio? (en %) [SN]

**Excepciones, errores y retrabajo («¿qué pasa cuando sale mal?»)**
- ¿Qué pasa si [paso] sale mal y quién lo atiende? [DV]
- ¿Qué pasa si el cliente disputa la factura? Las reglas de negocio aparecen al preguntar por excepciones. [HF]
- ¿Cuál es la tasa de excepción? ¿Cómo se resuelven hoy (escalar, redigitar, corregir copiar y pegar)? [SN]
- ¿A dónde van los casos que no se cierran? [CI]

**Sistemas y datos**
- ¿Qué sistemas, formularios o documentos compartidos usa cada paso? [CR]
- ¿Dónde está el registro oficial del estado? ¿Qué se copia entre sistemas y quién revisa que quedó bien? [CR]
- ¿Viene un cambio de sistema que afecte este proceso? [SN]

**Trabajo invisible y TI en la sombra**
- «Muéstrame, no me cuentes»: pedir que lo hagan en pantalla y expliquen. [SH][HF]
- ¿Qué te llevó a hacerlo por fuera del sistema oficial? [B] https://feststelltaste.github.io/problemrider/problems/shadow-systems.html
- ¿Qué Excel, grupo de WhatsApp o correo existe «solo para que esto funcione»? [P]
- ¿Qué anotas en papel o guardas de memoria? [P]
- Advertencias: nadie tiene incentivo para confesar un atajo, y si se elimina hay que reemplazarlo por algo. [SH]

**Métricas, control y cumplimiento**
- ¿Cómo sabremos que el proceso entrega lo esperado? ¿Qué línea base hay de tiempo, volumen, retrabajo o defectos? [CR]
- ¿Qué podría fallar en cada paso crítico y quién lo notaría? ¿Qué aprobación o norma aplica y qué evidencia queda? [CR]
- ¿Responde a un hallazgo de auditoría, una norma o una queja de clientes? [SN]
- Para automatizar con IA: ¿qué no debe hacer nunca el sistema y qué exige aprobación humana? [B: plantilla de agencia sin verificar]

**Validación**
- «Te lo repito: [resumen]. ¿Así es?» «¿Qué me faltó?» [DV]

**5 porqués.** Preguntar «por qué» hasta pasar del síntoma a la causa; el cinco no es literal. Ohno: fusible → sobrecarga → lubricación → bomba → eje gastado → faltaba un filtro. https://www.lean.org/lexicon-terms/5-whys/

---

## 5. Métricas de línea base

| Métrica | Definición operativa | Fuente |
|---|---|---|
| Volumen | Casos por día o semana, más picos | ServiceNow (§4) |
| Tiempo de manipulación (touch / process time) | Trabajo efectivo sin interrupciones | Martin [B]; Red Hat |
| Lead time | Desde que entra hasta que sale, con esperas | Red Hat |
| Tiempo de ciclo | Varía por autor: declarar siempre los eventos de inicio y fin | https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cumulative-flow-cycle-lead-time-guidance [B] |
| Eficiencia del ciclo (PCE) | Tiempo de valor agregado ÷ lead time | https://www.isixsigma.com/dictionary/value-added/ |
| First-time-right (FTY, %C&A) | Proporción que pasa un paso sin defectos al primer intento | https://isixsigma.com/dictionary/rolled-throughput-yield-rty [B] |
| Rendimiento acumulado (RTY) | Producto de los FTY; dos pasos al 90 % dan 81 %; no cuenta el retrabajo y así destapa la «fábrica oculta» | Ídem [B] |
| Tasa de excepción y de error | % de casos fuera del camino feliz; frecuencia de correcciones | ServiceNow |
| FTE | Horas totales del proceso ÷ horas de un FTE en el periodo (200 h ÷ 40 h = 5) | ServiceNow |
| Horas anuales del estado actual | Tiempo base + retrabajo por errores + auditoría o revisión | https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm |
| Costo por transacción | Horas × costo cargado ÷ volumen | [P] derivado de las dos filas anteriores |

**Cuando no hay datos:**
1. **Estimar en el taller**, paso por paso (así se construyen los mapas con métricas de Martin) y contrastar con otra fuente.
2. **Muestreo de trabajo:** observaciones al azar para estimar en qué se va el tiempo. https://en.wikipedia.org/wiki/Work_sampling [B]
3. **Estudio de tiempos** sobre una muestra de casos. https://www.isixsigma.com/business-process-management-bpm/preparing-measure-process-work-time-study/ [B]
4. **Autorregistro o diario**, sabiendo que es menos fiable que la observación [B].
5. **Marcas de tiempo que ya existen:** correos, pedidos, tiquetes; es minería a mano [P].
6. **Reportar la incertidumbre:** con poco volumen, percentiles (P50/P75/P90) en vez de promedios, y tratar la línea base como provisional [B]. https://oneuptime.com/blog/post/2026-08-12-baseline-before-changing-process/view

---

## 6. Análisis del proceso

**Ocho desperdicios en oficina (DOWNTIME).** Eran siete, de Ohno; el octavo, talento no utilizado, se sumó al salir Lean de la fábrica. https://www.lean.org/the-lean-post/articles/the-eight-wastes-of-lean/ Ejemplos de la Universidad de Oakland [B]: https://oakland.edu/lean/resources/eight-wastes/

| Desperdicio | En trabajo de oficina |
|---|---|
| Defectos | Errores de digitación, documentos incompletos |
| Sobreproducción | Más informes o copias de los que alguien usa |
| Esperas | Aprobaciones, reuniones que no arrancan |
| Talento no utilizado | Gente capacitada copiando y pegando |
| Transporte | Reenvíos y traspasos entre áreas [P] |
| Inventario | Bandejas llenas, archivos obsoletos |
| Movimiento | Buscar archivos, duplicados en varias carpetas |
| Sobreprocesamiento | Métricas que nadie usa; calcular al centavo cuando basta un estimado (Lean Enterprise Institute) |

El sobreprocesamiento crece sin intención y se esconde; solo se ve preguntando al cliente interno «¿para qué usas esto?» (Lean Enterprise Institute).

**Valor agregado (iSixSigma, enlace en §5).** Tres pruebas: transforma el entregable, al cliente le importa y pagaría por ello, se hace bien a la primera. Categorías: valor para el cliente, valor para el negocio (necesario, invisible para el cliente) y sin valor (se elimina). Prueba: ponerlo como línea aparte en la factura. Colorear el mapa por categoría.

**Teoría de restricciones.** Cinco pasos: identificar la restricción, explotarla, subordinar lo demás, elevarla, y evitar la inercia. Advertencia: se salta a «elevar» (contratar, comprar) sin haber explotado y subordinado. https://www.tocinstitute.org/five-focusing-steps.html Para el curso: automatizar un paso que no es el cuello de botella no acelera el proceso [P].

**ECRS antes de automatizar.** Eliminar, Combinar, Reordenar, Simplificar, y solo después Automatizar (ECRSA). Gemba Academy: «la automatización va al final porque queremos evitar a toda costa automatizar procesos innecesarios, inconexos, mal ordenados y complejos»; una vez hecha la inversión, es muy difícil volver a eliminar o simplificar. https://blog.gembaacademy.com/?p=22165 La sigla «ESSA» no apareció en fuentes verificables [NV].

**«No automatices un proceso roto»: las citas.**
- Hammer, HBR, jul–ago 1990, «Reengineering Work: Don't Automate, Obliterate»: «It is time to stop paving the cow paths. Instead of embedding outdated processes in silicon and software, we should obliterate them and start over.» Verificado en copia del artículo: https://folk.idi.ntnu.no/thomasos/paper/hammer_reengineering.pdf
- Gates: «The first rule of any technology used in a business is that automation applied to an efficient operation will magnify the efficiency. The second is that automation applied to an inefficient operation will magnify the inefficiency.» Atribuida a *The Road Ahead* (1995) por strategy+business; no la confirmé contra el libro. https://poetsandquants.com/2015/09/24/why-technology-wont-change-the-world/2
- Contrapeso: en 1996 Hammer admitió que la reingeniería había olvidado a las personas [B]. https://www.computerworld.com/article/1726087/reengineering-revisited.html

---

## 7. Errores comunes, nivel de detalle y validación

Nueve errores según SAP Signavio (https://www.signavio.com/wiki/process-discovery/process-mapping-mistakes/):

| Error | Cómo evitarlo |
|---|---|
| Empezar sin propósito | Definir audiencia y uso: capacitar, analizar, automatizar o cumplir piden profundidades distintas |
| Alcance muy amplio o muy estrecho | Fijar inicio, fin y exclusiones; probar si el mapa explica el problema |
| Personas equivocadas en la sala | Incluir a quien ejecuta, no solo a quien gobierna |
| Mapear lo ideal | Primero el estado actual; ideas aparte |
| Nivel de detalle equivocado | Cada paso debe explicar el proceso o apoyar una decisión; si no, va a documentación de soporte. Mapas por capas |
| Solo el camino feliz | Incluir las variantes que afectan desempeño, calidad o riesgo; las raras, en notas |
| Etiquetas y lógica vagas («gestionar solicitud») | Verbo + objeto; condición explícita en cada decisión |
| Mapa que se archiva | Usarlo en talleres, inducción y revisiones |
| Mapa sin mantenimiento | Dueño y ciclo de revisión |

**Nivel de detalle por propósito** (síntesis propia apoyada en Signavio): alcance → SIPOC; alinear áreas → carriles a nivel de actividad; mejorar → carriles con PT, LT y %C&A; automatizar → BPMN con excepciones, reglas (DMN) y datos por paso; capacitar → pasos con capturas.

**Validación con los actores:**
- Leer el mapa de vuelta al grupo y marcar quién es dueño de cada paso (dev.to).
- Enviar el diagrama limpio en 48 horas con dos preguntas: «¿es lo que hablamos?» y «¿qué faltó?» (dev.to).
- Si no hay acuerdo, documentar las variantes como rutas separadas; no forzar el consenso (dev.to).
- Vigilar gestos y comentarios al margen y citar aparte a quien calla (BPMInstitute).
- Recorrer el mapa con un caso real o con datos, no con opiniones (Signavio).
- Quien modela debe haber estado en la sala (dev.to).

---

## 8. Herramientas para diagramar e IA

| Herramienta | Para qué en el curso | IA o texto a diagrama |
|---|---|---|
| Miro | Taller en vivo con notas adhesivas | Genera diagramas de flujo desde un texto. https://miro.com/ai/flowchart-ai/ [B] |
| Lucidchart | Carriles y diagramas formales | Genera diagramas desde descripción o imagen; acepta Mermaid. https://lucid.co/lucidchart/use-cases/diagram-with-AI [B] |
| draw.io / diagrams.net | Gratis; BPMN e importación de Mermaid | Servidor MCP oficial: un asistente de IA genera diagramas editables (XML, Mermaid, PlantUML, CSV). https://www.drawio.com/docs/manual/generate/drawio-mcp-server/ [B] |
| bpmn.io / Camunda Modeler | BPMN «de verdad» | BPMN Copilot (Camunda 8 SaaS) genera BPMN desde texto o documentación pegada; **no admite pools, lanes ni colaboraciones**. https://docs.camunda.io/docs/components/early-access/alpha/bpmn-copilot/ [B]. Que bpmn.io sea gratuito queda [NV]. |
| Bizagi Modeler | BPMN gratuito con documentación y simulación [B] | Su asistente «Ada» es de analítica conversacional, no de texto a proceso [B] |
| Mermaid | Diagramas como texto, versionables | No produce BPMN; los carriles son experimentales (`swimlane-beta`). https://mermaid.js.org/syntax/swimlanes.html [B] |
| Whimsical | Diagramas rápidos | Texto a diagrama de flujo editable. https://whimsical.com/ai/ai-text-to-flowchart [B] |
| FigJam / Excalidraw | Pizarra informal | Funciones generativas según reseñas de terceros [NV] |
| SAP Signavio, IBM Blueworks Live | Suites BPM | Texto a BPMN nativo [B]. https://www.ibm.com/docs/en/SS2MKC/com.ibm.bwl.doc/Help/topics/iq_create_processdiagram.html |

**Qué dice la investigación 2026 sobre texto a BPMN:**
- Los modelos de lenguaje destacan en calidad sintáctica y pragmática; los expertos humanos los superan en la semántica (que el modelo diga lo que el proceso es), con diferencias modestas. *Information Systems* 142 (2026). https://arxiv.org/abs/2601.21787
- Casi todos los métodos se centran en el flujo de control y descuidan quién hace qué; pedir XML crudo es peor que usar un lenguaje intermedio. https://arxiv.org/abs/2605.24546

**Consecuencia para el curso [P].** La IA sirve para el primer borrador desde una transcripción o un SOP y para revisar la sintaxis; la validación semántica con los actores (§7) no se delega. Pedirle que liste supuestos y vacíos en lugar de rellenarlos.

---

## 9. El delta entre enfoques

| Enfoque | Unidad de análisis | Pregunta que lo guía | Aporte que los demás no tienen | Punto ciego |
|---|---|---|---|---|
| BPM clásico (ABPMP CBOK, BPMN, 7PMG) | El modelo del proceso y su arquitectura | ¿Está bien definido y gobernado? | Jerarquía, notación precisa, dueño y ciclo de vida, reglas de calidad de modelo con base empírica | Puede terminar en repositorios que nadie usa. El texto del CBOK (§4.8, técnicas de captura) solo lo vi en el índice [NV]. |
| Lean Six Sigma | El flujo de valor y su variación | ¿Dónde está el desperdicio y qué dicen los números? | Gemba, PT/LT/%C&A, desperdicios, valor agregado, 5 porqués, ECRS | Notación informal; poco sobre sistemas y datos |
| Consultoras (McKinsey, Bain) | El proceso de punta a punta desde hoja en blanco | ¿Cómo sería si lo diseñáramos hoy? | Rediseño «base cero», caso de negocio, secuencia de palancas. McKinsey: aplicar RPA antes de rediseñar puede ser tiempo perdido [B: página bloqueada]. https://www.mckinsey.com/capabilities/operations/our-insights/unlocking-enterprise-efficiencies-through-zero-based-design · Bain: https://www.bain.com/insights/how-digital-technology-supercharges-zero-based-redesign/ | Cifras de ahorro propias de cada firma; poco aplicable a una pyme |
| Proveedores de RPA y minería (UiPath, ServiceNow, Celonis, Microsoft) | La tarea o el registro de eventos | ¿Es automatizable y cuánto rinde? | Criterios puntuables: estabilidad del proceso y de las aplicaciones, entrada estructurada y digital, variabilidad, longitud, número de aplicaciones | Sesgo a automatizar lo que existe |
| Agencias de automatización e IA | El dolor del dueño y el dinero que se escapa | ¿Dónde se pierde tiempo o ingreso esta semana? | Velocidad, lenguaje del cliente, foco en traspasos y en «a dónde van los casos que no cierran», retorno en la misma llamada | El descubrimiento es también venta; omite arquitectura, excepciones y gobierno; fuentes casi todas comerciales |

**En qué coinciden todos:** empezar por el estado actual real; hablar con quien ejecuta; mirar los traspasos; cuantificar volumen y tiempo; simplificar antes de automatizar.

**En qué difieren:** el nivel de formalidad (del adhesivo al BPMN ejecutable); la fuente de verdad (personas, observación o registros); la ambición (mejora incremental, rediseño radical o arreglo puntual); y el entregable (repositorio, evento kaizen, caso de negocio o flujo funcionando).

**Síntesis propuesta para el curso [P]:** inventario del BPM, ojos y métricas de Lean, filtro ECRS, pregunta de hoja en blanco de las consultoras, criterios de aptitud de los proveedores de RPA, y velocidad y lenguaje de las agencias.

---

## 10. Vacíos y pendientes de verificación

- Nombres de las categorías del PCF en la v8.0 (se descarga de apqc.org).
- Cita de Gates contra el libro (edición y página).
- Sigla «ESSA»: sin fuente; usar ECRS/ECRSA.
- CBOK de ABPMP, *Fundamentals of BPM* (Dumas et al.) y página de McKinsey: no accesibles.
- RACI, especificación BPMN de OMG, ISO 9001 §4.4 y guía de Función Pública: sin fuente abierta en esta sesión.
- Precios y licencias de las herramientas: revisar al grabar.
