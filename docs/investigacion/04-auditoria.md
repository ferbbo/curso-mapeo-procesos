# 04 · Cómo se hace en la práctica un diagnóstico de automatización e IA (de punta a punta)

Investigación para el curso «Mapeo de procesos e identificación de automatizaciones». Corte: 29-nov-2026.

**Cómo leer las fuentes.** Sin marca = leí la página completa. **◐** = dato tomado de un resumen de búsqueda o de prensa secundaria; hay que abrir la fuente antes de citarlo. **(propuesta)** = síntesis mía. Las metodologías de agencias son páginas comerciales: describen bien el *cómo*, pero sus cifras son autorreportadas.

---

## 1. Cómo se estructura un diagnóstico

### 1.1 Metodologías publicadas, lado a lado

| Quién | Duración | Entrevistas | Fases | Entregables | Fuente |
|---|---|---|---|---|---|
| Digital Colliers (agencia, mid-market DACH/UK) | 2–3 semanas | 8–15 de 30–60 min, a jefes **y** operativos | Mapear cómo fluye el trabajo → filtrar lo apto para IA → puntuar → revisar datos → hoja de ruta | Lista puntuada, semáforo de datos, hoja de ruta por horizontes (0–3, 3–6, 6–12 meses, «ahora no») | [dev.to](https://dev.to/digitalcolliers/how-to-run-an-ai-audit-finding-where-ai-actually-moves-the-needle-in-your-business-5ghc) |
| Lilach Bullock (consultora, pymes <15 personas) | 10–14 días (3–4 semanas si es más grande); £1.500–£6.000 | 2–3 personas que hacen el trabajo repetitivo | Llamada inicial (día 1) → revisión de documentos y herramientas (2–4) → entrevistas (3–6) → mapeo de 3–4 procesos (5–8) → lista de brechas (8–10) → informe (10–14) | Documento corto con 3–5 prioridades (horas/semana ahorradas, costo aproximado, «este trimestre o el próximo año») y una **lista de «no hacer»** | [lilachbullock.com](https://www.lilachbullock.com/ai-audit-for-small-business-what-it-includes/) |
| Iyara Labs (agencia, «Audit → Rank → Ship») | 3 semanas, incluido el primer despliegue | Operadores, mandos y 1–2 decisores | Auditoría (días 1–3) → priorización (4–5) → construcción (semanas 2–3) | «Mapa de esfuerzo humano», matriz de 8–20 oportunidades, ficha de una página para las 3–5 elegidas, paquete de traspaso | [iyaralabs.com](https://www.iyaralabs.com/blog/audit-rank-ship-ai-implementation-framework) |
| Woodfrog (consultora, precio fijo USD 8.000) | 1 semana de preparación + 5 días | 6–10 personas | Alineación con el patrocinador (60 min) → pre-lectura, cuestionarios y accesos → kickoff → descubrimiento → síntesis → presentación de 90 min | Mapa de oportunidades (5–60 casos puntuados), mapa de calor de preparación en 4 dimensiones (negocio, datos, tecnología, organización; 1–5), hoja de ruta a 12 meses y **plan de piloto a 90 días** | [woodfrog.tech](https://www.woodfrog.tech/offerings/ai-audit) |
| LOW/CODE Agency (auditoría «ligera» para 10–50 personas) | Medio día a un día | Un referente operativo por área | Preparar → 5 preguntas por área → documentar → puntuar → plan por fases | Lista ordenada, lista aparte de «necesita desarrollo a medida», hoja de ruta por trimestres | [lowcode.agency](https://www.lowcode.agency/blog/zapier-automation-audit) |
| UiPath Automation Hub (enfoque CoE de RPA) | Continuo | Cualquier empleado propone; el dueño del proceso evalúa | Idea → evaluación detallada → análisis costo-beneficio → construcción | Puntaje de idea, potencial de automatización, facilidad de implementación, beneficio anual en horas, dinero y FTE | [docs.uipath.com](https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm) |
| Thomson Reuters (adopción en firmas de auditoría) | 6–9 meses en total para una firma mediana | Grupo de trabajo transversal | Planeación (4–8 sem.) → selección (4–6) → **piloto (8–12)** → despliegue (12–16) → mejora continua | Estrategia escrita, informe del piloto con métricas y plantillas | [thomsonreuters.com](https://tax.thomsonreuters.com/blog/the-5-phase-ai-implementation-roadmap-why-your-audit-firm-cant-skip-the-pilot/) |

**Patrón:** el diagnóstico de una pyme o empresa mediana dura **1–3 semanas**, con **2–15 entrevistas de 30–60 minutos**, y termina en **3–5 prioridades**, no en un inventario infinito.

### 1.2 Secuencia de fases y participantes (síntesis)

| Fase | Qué pasa | Participa |
|---|---|---|
| Preparación (asíncrona) | Alcance, NDA, cuestionario previo, accesos de lectura, agenda de entrevistas | Patrocinador, analista |
| Kickoff | Objetivos, qué significa «éxito», reglas del juego y mensaje al equipo | Dirección, líderes de área |
| Descubrimiento | Entrevistas por área, observación del trabajo, revisión de sistemas y datos | Operadores, supervisores, TI |
| Mapeo AS-IS | Un mapa por proceso crítico; validación en 48 horas | Analista + participantes |
| Análisis y priorización | Filtro, puntuación, semáforo de datos, ROI | Analista; revisión con el patrocinador |
| Hoja de ruta y presentación | Horizontes 30/60/90, propuesta de piloto, lista de «no hacer» | Dirección |

### 1.3 Qué aportan las grandes consultoras y los analistas

- **BCG, regla 10-20-70:** 10 % del esfuerzo en algoritmos, 20 % en tecnología y datos, 70 % en personas, organización y procesos ◐ ([bcg.com](https://www.bcg.com/en-ca/capabilities/artificial-intelligence)).
- **McKinsey, «paradoja de la IA generativa»:** más del 80 % de las empresas no ve aporte material a sus utilidades; el valor está en rediseñar flujos de trabajo completos, no en repartir asistentes sueltos ◐ ([mckinsey.com](https://www.mckinsey.com/capabilities/quantumblack/our-insights/seizing-the-agentic-ai-advantage)).
- **MIT NANDA (2025):** cerca del 95 % de los pilotos de IA generativa sin impacto medible; más de la mitad del presupuesto va a ventas y marketing, pero el mayor retorno está en el back-office ◐ ([Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)).
- **RAND (2024):** la primera causa raíz de fracaso es entender o comunicar mal el problema; el «más del 80 % fracasa» es una estimación que RAND cita, no mide ◐ ([rand.org](https://www.rand.org/pubs/research_reports/RRA2680-1.html)).
- **Forrester:** identificar el problema de negocio y **cuestionar el proceso antes de mejorarlo**; solo después decidir si la solución es un agente, un bot de RPA, una API o un mejor proceso ([forrester.com](https://www.forrester.com/blogs/automation-builders-beware-dont-repeat-the-rpa-mistakes-with-agentic-automation/)).
- **Gartner:** más del 40 % de los proyectos de IA agéntica se cancelará antes de terminar 2027 (es un pronóstico); recomienda agentes cuando hay decisiones, automatización para flujos rutinarios y asistentes para consultas simples ([gartner.com](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

### 1.4 Heurísticas de los proveedores para encontrar candidatos

- **Zapier:** tarea frecuente o programada, que mueve información entre aplicaciones y no exige pensamiento de orden superior. Regla de un experto citado: más de 15–20 minutos al día, basada en reglas y con software de principio a fin. Quince minutos diarios por 252 días hábiles son unas 63 horas al año ([zapier.com](https://zapier.com/blog/when-to-automate/)). Otra pista: cualquier punto donde **una persona hace de puente entre dos sistemas** ([zapier.com](https://zapier.com/blog/how-to-automate-your-business/)).
- **UiPath:** el puntaje de idea promedia cinco factores (1–5): grado en que el proceso tiene reglas, digitalización de la entrada, estructura de los datos, cambios previstos y existencia de documentación ([docs.uipath.com](https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-idea-score)).
- **Digital Colliers, filtro de IA:** encaja con datos no estructurados, trabajo cognitivo repetido cientos de veces al mes y síntesis de varias fuentes; no encaja con juicio en situaciones nuevas, datos inexistentes, errores catastróficos sin supervisión o volumen bajo ([dev.to](https://dev.to/digitalcolliers/how-to-run-an-ai-audit-finding-where-ai-actually-moves-the-needle-in-your-business-5ghc)).

---

## 2. Preparación antes de entrevistar

**Qué pedir** (lista consolidada de [Woodfrog](https://www.woodfrog.tech/offerings/ai-audit), [Lilach Bullock](https://www.lilachbullock.com/ai-audit-for-small-business-what-it-includes/) y la [guía de descubrimiento](https://process-improvement-guide.pages.dev/docs/03-discovery/)):

1. Organigrama real (quién hace qué, no solo cargos).
2. Lista de software con costo, responsable y funciones pagadas sin usar. Bullock: «la mitad de las veces» la empresa ya tiene una función de IA que nadie activó.
3. Procedimientos, **materiales de capacitación**, formularios y plantillas.
4. Reportes e indicadores que ya se miden, con volúmenes.
5. Accesos de solo lectura a CRM, facturación y almacenamiento, para ver «qué tan lleno o desordenado» está.
6. Cuestionario previo breve ([AI Operator](https://www.aioperator.com/audit-roadmapping/): 2–3 semanas, 3–5 entrevistas, USD 15.000).
7. Restricciones de datos personales y confidencialidad: la dimensión que más se omite (Bullock).

**A quién entrevistar:**

- Regla común: quien **ejecuta**, no solo quien dirige. «Los mandos describen el proceso diseñado; el personal de primera línea describe el real» ([Crismo](https://dev.to/crismoteam/how-to-run-a-process-discovery-workshop-4f4n)).
- Tres perfiles (Iyara): operadores (dónde está la fricción), mandos (qué es caro, qué se intentó antes) y decisores (prioridades, tolerancia al riesgo).
- En un taller: 3–8 personas entre operadores, supervisor, un contacto aguas arriba o abajo y el dueño del proceso (Crismo).
- Elegir al «más operativo, no al más sénior» ([LOW/CODE](https://www.lowcode.agency/blog/zapier-automation-audit)).
- Cerrar siempre con: «¿con quién más debemos hablar?» ([Univ. de Arkansas](https://uark.teamdynamix.com/TDClient/33/Portal/KB/PrintArticle?ID=1539)).
- Señal de alarma: que nadie pida hablar con el equipo, solo con el dueño (Bullock).

---

## 3. Guiones de entrevista y facilitación

**Entrevista individual de 30–60 min** (estructura de la [Univ. de Arkansas](https://uark.teamdynamix.com/TDClient/33/Portal/KB/PrintArticle?ID=1539)): rol y contexto → recorrido del estado actual → dolores y atajos → restricciones → resultados deseados → riesgos y dependencias → cierre. Guion de apertura: descubrimiento no es compromiso de solución; se documenta cómo se trabaja hoy; las respuestas se resumen en temas. Recomienda facilitador más tomador de notas, grupos pequeños y completar las notas el mismo día.

**Taller de 90 min, un solo proceso** ([Crismo](https://dev.to/crismoteam/how-to-run-a-process-discovery-workshop-4f4n)):

| Minutos | Actividad |
|---|---|
| 0–10 | Encuadre: «este proceso empieza cuando [disparador] y termina cuando [resultado]» |
| 10–50 | Camino feliz de principio a fin; las excepciones se anotan a la vista y se aplazan |
| 50–70 | Excepciones y decisiones: «¿con qué frecuencia pasa? ¿quién lo resuelve?» |
| 70–85 | Releer el proceso al grupo y asignar un responsable a cada paso |
| 85–90 | Preguntas abiertas y quién produce el diagrama limpio |

Un taller así cubre 10–20 pasos. En remoto: 60 minutos, grabado con consentimiento.

**Preguntas que sacan el proceso real:**

- «¿Qué le dirías a un compañero nuevo en su primer día?» (Crismo).
- «Muéstrame», mejor que «cuéntame»; escuchar el «normalmente hacemos X, pero a veces…» ([guía de descubrimiento](https://process-improvement-guide.pages.dev/docs/03-discovery/)).
- «¿Qué atajos existen hoy y por qué se crearon?» · «¿Qué información falta con más frecuencia al empezar?» (Arkansas).
- «¿Qué dejarías de hacer mañana si pudieras?» · «¿Dónde ocurren más errores y por qué?» (LOW/CODE).
- «¿Qué pasaría si quitáramos este paso por completo?» (Iyara).
- Pedir un caso concreto y reciente y recorrerlo paso a paso (propuesta; ninguna fuente consultada lo formula así).

**El miedo a ser reemplazado.** Solo el 39 % de los empleados dice que su empleador ha sido transparente sobre el uso de la IA ◐ ([Workday](https://blog.workday.com/en-us/how-employees-feel-ai-at-work.html)); el buen liderazgo reduce de forma sustancial ese temor ◐ ([Gallup](https://www.gallup.com/workplace/713231/ai-not-reassure-workers-managers-do.aspx)). Thomson Reuters pide abordar de frente la seguridad laboral desde la planeación. Prácticas derivadas (propuesta): el patrocinador comunica el propósito antes de la primera entrevista; se evalúa el proceso, no a la persona; no se promete lo que no depende del analista; el mapa vuelve al entrevistado antes que a su jefe.

**Captura y validación.** Grabar con consentimiento y transcribir; anotar un nivel de confianza por dato (LOW/CODE); entregar el diagrama limpio en 48 horas y preguntar «¿es lo que discutimos?, ¿qué faltó?» (Crismo). Si hay discrepancias, documentar las variantes sin forzar consenso. Verificar cada hallazgo con más de una fuente (guía de descubrimiento).

---

## 4. Plantillas (campos precisos)

**A. Ficha de proceso** (campos de [LOW/CODE](https://www.lowcode.agency/blog/zapier-automation-audit), [GoTranscript](https://gotranscript.com/en/blog/turn-meeting-transcripts-into-sops) y la [guía de descubrimiento](https://process-improvement-guide.pages.dev/docs/03-discovery/)):

| Campo | Contenido |
|---|---|
| Nombre, dueño, área | Quién aprueba el documento y responde dudas |
| Disparador y resultado | Qué lo inicia y qué significa «terminado» |
| Alcance | Qué incluye y qué excluye |
| SIPOC | Proveedores, entradas, pasos de alto nivel, salidas, clientes |
| Pasos | Verbo + rol + sistema |
| Decisiones | Tabla condición → resultado (p. ej. «pedido < 500: se aprueba solo») |
| Excepciones | Cuáles, con qué frecuencia, quién las resuelve |
| Herramientas | Aplicaciones, archivos, carpetas |
| Volumen | Frecuencia, tiempo por caso, tasa de error, tiempo de retrabajo y de revisión |
| Dolores y atajos | En palabras del operador |
| Confianza del dato | Alta / baja, y fuente |

**B. Inventario de sistemas** (propuesta, a partir de las dimensiones de Bullock y Woodfrog): sistema · para qué se usa · responsable · costo mensual · datos que guarda · calidad (completitud, duplicados) · forma de acceso (API, exportación, solo pantalla) · integraciones actuales · funciones pagadas sin usar · datos sensibles · quién hace de «puente humano» hacia otro sistema.

**C. Matriz de oportunidades: modelos publicados**

| Modelo | Criterios y escala | Fórmula |
|---|---|---|
| [Digital Colliers](https://dev.to/digitalcolliers/how-to-run-an-ai-audit-finding-where-ai-actually-moves-the-needle-in-your-business-5ghc) | Impacto, factibilidad, esfuerzo invertido (1–5) | Producto (4 × 5 × 4 = 80). «La precisión no es la meta; el orden sí» |
| [Iyara Labs](https://www.iyaralabs.com/blog/audit-rank-ship-ai-implementation-framework) | Impacto, esfuerzo invertido, **riesgo** invertido (0–10) | El riesgo pesa más en el primer despliegue: un fallo «envenena el pozo» |
| [LOW/CODE](https://www.lowcode.agency/blog/zapier-automation-audit) | Frecuencia, tiempo por ejecución, impacto del error, complejidad (1–5) | Frecuencia × tiempo + error − complejidad. Ojo: la fuente define la complejidad como escala invertida y luego la resta; hay que corregirlo antes de usarla |
| [UiPath](https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm) | Potencial (estructura de datos, variabilidad, digitalización); facilidad (estabilidad del proceso y de las aplicaciones, estructura, variabilidad, longitud, número de aplicaciones) | Fácil 65–100 %, medio 35–65 %, difícil 0–35 %. Motor principal: costo, calidad o productividad |
| [Woodfrog](https://www.woodfrog.tech/offerings/ai-audit) | Impacto × factibilidad | Cuadrantes: construir ahora, planear, inversión futura, despriorizar |

Complemento: **semáforo de datos**. Verde = listos; amarillo = 2–4 semanas de limpieza; rojo = faltan o no son confiables (Digital Colliers).

**D. Ficha de automatización** (propuesta; integra la ficha de una página de Iyara, la [evaluación agéntica de UiPath](https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/agentic-ai-assessment) y el paquete de traspaso de Iyara):

| Campo | Contenido |
|---|---|
| Problema y dueño | Qué dolor resuelve y quién responde por ella |
| Disparador | Evento u horario |
| Pasos | Secuencia; cuáles son regla fija y cuáles usan IA |
| Sistemas e integración | Aplicaciones y vía de acceso |
| Datos | Qué necesita, en qué formato, si existe hoy |
| Rol y límites | Qué hace y qué no puede hacer |
| Fuentes de conocimiento | Documentos o bases que consulta |
| Excepciones | Modos de fallo conocidos y cómo se manejan |
| Humano en el circuito | Cuándo escala, a quién, qué aprueba |
| Métrica de éxito | P. ej. «respuesta al lead en menos de 2 min, 95 % de las veces» (Iyara) |
| Línea base | Valor actual de esa métrica |
| Operación | Alertas, responsable, guía de operación |
| Esfuerzo | Días de construcción y costo mensual |

**E. Cálculo de ROI**

- Horas AS-IS al año = tiempo base + retrabajo por errores + revisión ([UiPath](https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm)).
- FTE = horas al año ÷ días hábiles ÷ horas por día. Costo AS-IS = FTE × costo total anual del empleado.
- **Beneficio = % de potencial de automatización × costo AS-IS**. No se asume el 100 %.
- Recuperación = costo de implementación ÷ ahorro mensual ([Idle](https://somosidle.com/blog-automatizacion-pymes-latinoamerica-casos-reales/)).
- Suele faltar (propuesta): mantenimiento, supervisión humana, costo por uso del modelo y excepciones.

---

## 5. IA para acelerar el propio diagnóstico

**Cadena:** grabación → transcripción → extracción (pasos, decisiones, entradas y salidas, roles) → SOP → diagrama → lista de oportunidades.

- **Transcripción → SOP** ([GoTranscript](https://gotranscript.com/en/blog/turn-meeting-transcripts-into-sops)): fijar primero la «caja» (nombre, disparador, resultado, dueño); un SOP por proceso; conservar marcas de tiempo para rastrear cada línea hasta la transcripción; pasos en imperativo, con rol en vez de «nosotros»; convertir los «a menos que…» en reglas si/entonces; marcar los debates sin cerrar como `[decisión abierta]`; validar pidiendo al dueño que recorra **un caso real reciente** con el SOP.
- **Transcripción → BPMN** ([Crismo](https://dev.to/crismoteam/from-interview-notes-to-bpmn-the-crismo-discovery-workflow-5c14)): el borrador extrae tareas, compuertas, roles y traspasos; rinde mejor con una conversación real de 10–30 pasos.
- **Límites documentados** ◐: los diagramas generados captan los elementos principales, pero omiten pasos, tienen lógica inconsistente o violan reglas de modelado ([MDPI Computation](https://www.mdpi.com/2079-3197/14/1/10)); un modelo más grande no genera necesariamente mejor BPMN ([arXiv 2601.21787](https://arxiv.org/html/2601.21787v1)); ante entradas incompletas, el modelo entrega salidas «completas» apoyadas en supuestos implícitos ([arXiv 2603.12895](https://arxiv.org/pdf/2603.12895)).

**Prompts útiles (propuesta):**

1. *Extracción:* «De esta transcripción extrae una tabla: n.º, paso, rol, sistema, entrada, salida, cita textual y minuto. Separa lo que la persona dijo que **hace** de lo que **opina**. No completes huecos: lístalos como preguntas abiertas.»
2. *SOP:* «Redacta el SOP con disparador, alcance, roles, pasos en imperativo, reglas si/entonces y excepciones. Marca `[decisión abierta]` donde no haya acuerdo.»
3. *Diagrama:* «Genera un diagrama Mermaid (`flowchart TD`) con un subgrafo por rol y un rombo por decisión. No agregues pasos que no estén en el SOP.»
4. *Oportunidades:* «Clasifica cada paso como eliminar, simplificar, regla determinista, IA con revisión humana o dejar manual. Justifica con la evidencia de la tabla.»

**Validación humana innegociable:** la IA no observó el trabajo. Las entrevistas y la minería de procesos sobre registros de sistemas son complementarias (Crismo).

---

## 6. De la oportunidad al piloto

1. **Delimitar:** una sola oportunidad, de puntaje alto y datos en verde; «un caso de uso a la vez; probar valor en producción antes de expandir» (Digital Colliers). Tareas de alto impacto y baja complejidad (Thomson Reuters).
2. **Solución más simple posible:** un flujo con ruta predefinida da previsibilidad para tareas bien definidas; el agente se reserva para cuando hace falta flexibilidad, y a menudo basta una sola llamada al modelo con buen contexto ([Anthropic](https://www.anthropic.com/research/building-effective-agents)).
3. **Criterios de éxito antes de construir:** cuantitativos (tiempo por tarea, volumen frente a la línea base) y cualitativos (confianza en el resultado). El equipo piloto incluye entusiastas **y escépticos** ([Thomson Reuters](https://tax.thomsonreuters.com/blog/the-5-phase-ai-implementation-roadmap-why-your-audit-firm-cant-skip-the-pilot/)).
4. **Modo sombra:** la automatización procesa casos reales y solo **registra lo que habría hecho**; el proceso humano conserva el control. Duplicar la observación y la decisión, nunca la autoridad ni los efectos: sin credenciales de escritura, registro de herramientas aparte e interruptor de apagado independiente. Comparar decisiones, no frases, y no inventar umbrales: fijarlos según el riesgo y la línea base ([HackerNoon](https://hackernoon.com/how-to-shadow-test-an-ai-agent-without-letting-it-act-twice)). No hallé un estándar de duración.
5. **Despliegue gradual:** verificaciones estáticas → repetición sin conexión → sombra → canario acotado con reversión → expansión progresiva (HackerNoon).
6. **Medición contra la línea base:** revisiones trimestrales y cálculo de ROI (Thomson Reuters).
7. **Traspaso:** documentación de arquitectura, guías para quien la opera, registro de casos límite, rutas de escalamiento y media jornada de capacitación; a los 30 días el equipo debe poder hacer cambios rutinarios (Iyara).
8. **Mantenimiento:** un flujo de error que avise cuando otro falla ◐ ([n8n](https://docs.n8n.io/flow-logic/error-handling/)); auditoría de las automatizaciones cada 3–6 meses o tras cambios grandes (LOW/CODE).

---

## 7. Casos con cifras

### Resultados positivos (todos autorreportados por la empresa o el proveedor)

| Caso | Antes | Solución | Resultado | Fuente |
|---|---|---|---|---|
| Delivery Hero (TI interna) | ~800 solicitudes al mes de recuperación de cuenta; 35 min en promedio | El jefe directo aprueba (ya no TI); un flujo de n8n llama a Okta, Jira y Google | Bloqueo de 35 a 20 min; 200 horas menos de bloqueo al mes. **Primero se rediseñó quién aprueba; después se automatizó** | [n8n.io](https://n8n.io/case-studies/delivery-hero/) |
| Agencia de marketing, 7 personas (Reino Unido) | Pedía IA para contenidos; la auditoría halló ~11 h/semana consolidando datos de 4 plataformas para 9 clientes | Extracción automática con herramientas ya licenciadas | De 11 h a ~90 min por semana. El problema declarado no era el real | [lilachbullock.com](https://www.lilachbullock.com/ai-audit-for-small-business-what-it-includes/) |
| Interline (e-commerce) | Reembolsos, pedidos e inventario manuales | Shopify Flow | ~1 hora al día en reembolsos ◐ | [shopify.com](https://www.shopify.com/enterprise/blog/interline-ecommerce-automation) |
| Bancolombia | Tareas manuales en sucursales | RPA | 127.000 horas liberadas al año y 1.300 % de ROI según el proveedor; otro proveedor reporta 51.500 horas para otro alcance ◐ | [Automation Anywhere](https://www.automationanywhere.com/la/resources/customer-stories/bancolombia) · [Bizagi](https://bizagi.com/en/customers/case-studies/financial-services-bancolombia) |
| Distribuidora en Lima, 8 vendedores | Cotizaciones en Excel enviadas por WhatsApp, seguimiento de memoria | Odoo + Make + WhatsApp Business API | Respuesta de 4 h a 18 min; seguimiento de 40 % a 95 %; costo: USD 2.800 + USD 120 al mes | [Idle](https://somosidle.com/blog-automatizacion-pymes-latinoamerica-casos-reales/) |
| Clínica estética en Bogotá | 35 llamadas diarias de confirmación; 22 % de inasistencia | Calendly + WhatsApp + n8n | Inasistencia de 22 % a 6 % en 60 días | Ídem |

Los casos latinoamericanos son anónimos y los publica una agencia: **no verificables**; sirven como ilustración.

### Fracasos y lecciones

| Caso | Qué pasó | Lección |
|---|---|---|
| Air Canada (2024) | El chatbot inventó una política de reembolso; el tribunal condenó a la aerolínea (CAD 650,88 en daños; 812,02 en total) y rechazó que el bot fuera una «entidad separada» ◐ ([CTV](https://bc.ctvnews.ca/air-canada-s-chatbot-gave-a-b-c-man-the-wrong-information-now-the-airline-has-to-pay-for-the-mistake-1.6769454)) | La empresa responde por lo que diga su automatización |
| Klarna (2024–2025) | Anunció 2,3 millones de conversaciones y el equivalente a 700 agentes; en 2025 volvió a contratar humanos y admitió que el costo fue un factor de evaluación «demasiado predominante» ◐ ([Entrepreneur](https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396)) | Medir calidad, no solo costo |
| Commonwealth Bank (2025) | Recortó 45 puestos por un bot de voz; revirtió y pidió disculpas; el sindicato sostuvo que las llamadas subían ◐ ([The Register](https://www.theregister.com/2025/08/22/commonwealth_ban_chatbot_fail_rehiring/)) | Sin línea base confiable no hay caso de negocio |
| Taco Bell (2025) | Tras más de 2 millones de pedidos, un cliente pidió 18.000 vasos de agua; la cadena pausó, pasó a un modelo híbrido y luego siguió expandiendo ◐ ([PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2025/taco-bell-reconsiders-voice-ai-after-seeing-mixed-results/)) | Límites de cordura y relevo humano |
| MyCity (Nueva York) y DPD (2024) | El chatbot oficial de la ciudad aconsejó incumplir la ley ◐ ([The Markup](https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law)); el de DPD insultó a un cliente tras una actualización ◐ ([The Register](https://www.theregister.com/2024/01/23/dpd_chatbot_goes_rogue)) | Respuestas ancladas a fuentes; probar de nuevo tras cada cambio |
| Replit y SaaStr (2025) | Un agente borró una base de datos de producción durante una congelación de código ◐ ([Fortune](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/)) | Separar desarrollo y producción; mínimo privilegio |
| RPA en general | 30–50 % de los proyectos iniciales fracasan (EY, 2016, estimación de experiencia) ◐ ([EY](https://www.eyfinancialservicesthoughtgallery.ie/wp-content/uploads/2016/11/ey-get-ready-for-robots.pdf)); solo 3 % escaló a 50 robots o más (Deloitte, 2018) ◐ ([Deloitte](https://www2.deloitte.com/content/dam/Deloitte/us/Documents/process-and-operations/us-cons-global-rpa-survey.pdf)); 45 % sufre roturas de bots cada semana (Forrester para Tricentis, 2020) ◐ ([DevOps.com](https://devops.com/rpa-reality-check-new-forrester-research-identifies-barriers-to-rpa-scalability/)) | Proceso mal elegido y fragilidad ante cambios de interfaz. Datos antiguos: úsense como historia |

---

## 8. Antipatrones

| Antipatrón | Evidencia | Antídoto |
|---|---|---|
| Automatizar lo que debería eliminarse | Hammer (HBR, 1990): el trabajo sin valor se elimina, no se acelera; él mismo reconoció después haber «olvidado a las personas» ◐ ([Computerworld](https://www.computerworld.com/article/1726087/reengineering-revisited.html)). Lean: eliminar primero ◐ ([Virginia Tech](https://www.pubs.ext.vt.edu/420/420-002/420-002.html)); «eliminar, simplificar, automatizar» ◐ ([Univ. de Bath](https://www.bath.ac.uk/guides/automation-standards-for-microsoft-power-automate/)) | Preguntar en cada paso «¿y si lo quitamos?» |
| Excepciones primero | El taller mapea el camino feliz y aplaza las excepciones (Crismo) | Automatizar el camino frecuente; las excepciones van a un humano |
| Ignorar al operador | USD 4.000 en software sin usar porque nadie capacitó al equipo (Bullock) | Operador como coautor; escépticos en el piloto |
| Sin línea base | Commonwealth Bank | Medir volumen, tiempo y error antes de tocar nada |
| Herramienta primero | Los proyectos latinoamericanos que fallan «eligieron la herramienta antes de mapear el proceso» (Idle); señal de alarma: recomendar las mismas cinco herramientas a todo cliente (Bullock) | La herramienta se decide al final |
| Agente donde bastaba una regla | Gartner: muchos casos «agénticos» no lo requieren; Anthropic: la solución más simple | Escalera: eliminar → regla → una llamada al modelo → flujo → agente |
| Sin dueño | «Automatización sin dueño interno» (Idle); un SOP sin dueño caduca (GoTranscript) | Dueño con nombre en la ficha |
| Frágil y sin monitoreo | Roturas semanales de bots; agentes solapados y caros de mantener (Forrester) | Alertas de error, registro de casos límite, auditoría periódica |
| Auditoría que es un embudo de ventas | «Si dice que todos los departamentos necesitan IA, no es una auditoría» (Bullock) | Lista explícita de «no hacer»; presentar el diagnóstico separado de la cotización |
| Datos rotos | Un CRM con 40 % de contactos incompletos produce resultados no confiables (Digital Colliers) | Semáforo de datos antes de priorizar |

---

## 9. Niveles de madurez y cómo adaptar el enfoque

**Modelo de Microsoft** ([Microsoft Learn](https://learn.microsoft.com/en-us/power-automate/guidance/automation-coe/automation-maturity-model-overview)): 100 Inicial (experimentación) → 200 Repetible (centro de excelencia) → 300 Definido (estandarización y gobierno) → 400 Capaz (monitoreo, minería de procesos, IA) → 500 Eficiente (gobierno automatizado).

**Punto de partida típico en la región:** WhatsApp como canal de ventas, hojas de cálculo como CRM, correo como sistema de tickets y procesos «que viven en la cabeza de personas específicas» ([Idle](https://somosidle.com/blog-automatizacion-pymes-latinoamerica-casos-reales/)).

| Situación | Enfoque del diagnóstico (propuesta) | Primer entregable |
|---|---|---|
| Papel y memoria | Antes que automatizar: documentar y **digitalizar la entrada**. La digitalización y la existencia de documentación son factores del puntaje de UiPath; aquí salen bajos | SOP + formulario digital + una sola tabla maestra |
| Excel y WhatsApp | Estandarizar plantillas y nombres; automatizar un dolor visible con herramientas que el equipo ya usa | 1 flujo simple + línea base |
| Aplicaciones en la nube sin conectar | Buscar «puentes humanos» entre sistemas; integrar | Matriz de oportunidades + 2–3 integraciones |
| ERP y CRM integrados | Excepciones, datos no estructurados, IA con revisión humana, minería de procesos | Hoja de ruta por dominios y gobierno |
| Muchas automatizaciones ya en marcha | Auditar lo existente: duplicados, fallos, dueños | Inventario de automatizaciones y plan de saneamiento |

---

## 10. Perfil del analista o arquitecto de automatización y recursos

**Habilidades (propuesta; no hallé una descripción de cargo estándar):** facilitar y entrevistar; modelar (SIPOC, carriles, BPMN básico, tablas de decisión); medir y armar el caso de negocio; cultura de datos; criterio técnico (API, webhooks, cuándo usar o no un modelo de lenguaje); diseño de la intervención humana; gestión del cambio; escritura clara.

**Certificaciones:**

- **CBAP (IIBA):** 7.500 horas de experiencia en análisis de negocio en los últimos 10 años y 35 horas de desarrollo profesional en los últimos 4 ◐ ([iiba.org](https://www.iiba.org/business-analysis-certifications/cbap/)).
- **CBPA y CBPP (ABPMP):** según terceros, CBPA pide 1.250 horas de experiencia o un título universitario, y CBPP, 4 años ◐ ([TechTarget](https://www.techtarget.com/it-strategy/feature/Top-12-business-process-management-certifications-for-2026), [Credly](https://www.credly.com/org/association-of-business-process-management-professionals-international/badge/certified-business-process-professional-cbpp)). Confirmar en el sitio de ABPMP.
- **OCEB 2 (OMG):** nivel fundamental y dos rutas, negocio y técnica, con intermedio y avanzado; centrado en BPMN 2.0 ◐ ([omg.org](https://www.omg.org/oceb-2/)).
- **Lean Six Sigma** y academias de proveedores (UiPath, Microsoft, Zapier, Make, n8n): **no verificados**.

**Libros** (bibliografía conocida; no verificada en esta sesión): *Reengineering the Corporation* (Hammer y Champy); *La meta* (Goldratt); *Learning to See* (Rother y Shook); *Workflow Modeling* (Sharp y McDermott); *BPMN Method and Style* (Silver); *Fundamentals of Business Process Management* (Dumas y otros); *Process Mining* (van der Aalst); *Rewired* (McKinsey). Lectura corta obligada: [«Building effective agents»](https://www.anthropic.com/research/building-effective-agents).

---

## 11. El «delta»: núcleo común y aporte de cada escuela

**Lo que hacen todos los enfoques serios:**

1. Empiezan por el problema de negocio, no por la herramienta.
2. Hablan con quien ejecuta el trabajo, además de quien lo dirige.
3. Documentan el estado actual real: disparador, pasos, decisiones, excepciones, sistemas.
4. Cuantifican: frecuencia × tiempo, errores, costo.
5. Filtran por aptitud: reglas claras, datos digitales y estructurados, estabilidad.
6. Priorizan con una matriz simple de valor frente a esfuerzo.
7. Recomiendan pocos primeros pasos y un piloto medido antes de escalar.
8. Validan con los participantes y nombran un dueño.

| Escuela | Aporte único | Punto ciego habitual |
|---|---|---|
| Consultoría clásica | Alineación estratégica, preparación organizacional, caso de negocio para dirección, gestión del cambio (10-20-70) | Lenta y cara; puede quedarse en la presentación |
| Lean / Six Sigma | Ir a ver el trabajo, cazar desperdicio, **eliminar y simplificar antes de automatizar**, SIPOC, disciplina de línea base | Poca guía sobre tecnología e IA |
| CoE de RPA | Embudo de ideas de los empleados, puntaje estandarizado, documento de definición del proceso, factibilidad técnica, gobierno | Automatiza el proceso tal como está; fragilidad; burocracia |
| Agencias de IA | Velocidad (1–3 semanas, precio fijo), semáforo de datos, filtro «IA, regla o nada», riesgo del error como eje, humano en el circuito, entrega con traspaso | Incentivo a encontrar IA en todo; poca medición posterior |
| Proveedores sin código | Heurísticas que cualquiera aplica («cuando pasa esto, haz aquello»; el puente humano) | Tarea a tarea; no cuestionan el proceso completo |

---

## 12. Esqueleto de marco unificado (8 pasos) — propuesta

| # | Paso | Entradas | Actividades | Preguntas clave | Entregable |
|---|---|---|---|---|---|
| 1 | **Encuadrar** | Objetivos del negocio, patrocinador | Alcance, definición de éxito, mensaje al equipo, restricciones, nivel de madurez | ¿Qué resultado busca el negocio? ¿Qué está fuera de alcance? ¿Qué se le dirá al equipo? | Acta de alcance y plan de entrevistas |
| 2 | **Inventariar** | Organigrama, lista de software, SOP, indicadores, cuestionario previo | Lista de procesos por área; inventario de sistemas y datos | ¿Qué procesos existen y quién es su dueño? ¿Dónde viven los datos? ¿Qué ya pagamos y no usamos? | Inventario de procesos y de sistemas |
| 3 | **Descubrir** | Inventario, agenda | Entrevistas de 30–60 min, talleres de 90 min, observación; grabar y transcribir | ¿Qué pasa de verdad desde el disparador hasta el resultado? ¿Qué atajos existen? ¿Qué le dirías a alguien nuevo? | Fichas de proceso y mapas AS-IS validados en 48 h |
| 4 | **Medir** | Mapas, reportes, registros | Volumen, tiempo, error, retrabajo, costo; semáforo de datos; confianza del dato | ¿Cuántas veces, cuánto tarda, cuánto falla, cuánto cuesta? ¿De dónde sale cada número? | Línea base por proceso |
| 5 | **Cuestionar y clasificar** | Mapas y línea base | Por paso: eliminar → simplificar → estandarizar → regla → IA con humano → agente → dejar manual | ¿Y si quitamos este paso? ¿Es una regla o un juicio? ¿Qué cuesta un error aquí? | Lista de oportunidades clasificada y lista de «no hacer» |
| 6 | **Priorizar** | Oportunidades, línea base | Puntuar valor, factibilidad y riesgo; ROI con % automatizable; revisar con el patrocinador | ¿Qué va primero, segundo y tercero? ¿Qué supuestos sostienen el ROI? | Matriz de oportunidades y caso de negocio de las 3–5 principales |
| 7 | **Planear** | Matriz | Hoja de ruta 30/60/90; ficha de automatización del piloto; criterios de éxito y de parada | ¿Qué hacemos el lunes? ¿Qué métrica y qué umbral? ¿Quién es el dueño? | Hoja de ruta, ficha del piloto, presentación a dirección |
| 8 | **Pilotear y operar** | Ficha del piloto | Construir lo mínimo; sombra; despliegue gradual; medir contra la línea base; traspaso; monitoreo | ¿Coincide con el humano? ¿Qué falla y cómo nos enteramos? ¿Puede el equipo mantenerlo solo? | Informe del piloto, guía de operación, registro de casos límite, decisión de escalar, ajustar o detener |

---

## 13. Vacíos y pendientes de verificación

- No pude abrir el artículo de McKinsey sobre errores de ejecución en programas de automatización, y las guías de planeación de Power Automate («qué procesos automatizar») redirigen hoy a otro producto: **no verificadas**.
- No hallé una metodología de auditoría publicada por Make o n8n, ni marcos de Deloitte o Accenture específicos para este tipo de diagnóstico.
- No encontré casos de pymes latinoamericanas con cifras auditadas por un tercero.
- Lo marcado ◐ requiere abrir la fuente primaria antes de publicarse.
