# 02 · Cómo identificar, evaluar y priorizar oportunidades de automatización (software tradicional e IA)

Informe de investigación para el curso «Mapeo de procesos e identificación de automatizaciones». Fecha de corte: 29-nov-2026.

**Etiquetas de verificación.** **[V]** leído en la fuente primaria · **[V-b]** confirmado solo por extracto del buscador o fuente secundaria (la primaria es de pago o no cargó) · **[NV]** no verificado: no usar como dato · **[S]** síntesis propia, no es cita.

---

## 1. Criterios de «automatizabilidad»

### 1.1 Los criterios que se repiten en todos los marcos

| Criterio | Pregunta práctica | Señal favorable | Señal de alerta |
|---|---|---|---|
| Reglas vs. juicio | ¿Puedo escribir la decisión como «si… entonces…»? | Criterios claros y consistentes | Juicio contextual, excepciones negociadas |
| Estructura del dato | ¿La entrada llega en campos o en texto libre, PDF, audio? | Digital y estructurada | Papel, escaneos, formatos que cambian |
| Volumen y frecuencia | ¿Cuántas veces al mes y cuánto dura cada vez? | Alto volumen, tiempo medible | Pocas veces al año |
| Estabilidad | ¿Cambiará el proceso o la aplicación en 6 meses? | Sin cambios previstos | Migración de sistema en curso |
| Variabilidad | ¿Cuántas formas hay de completar el proceso? | Un solo camino | Muchas variantes por persona |
| Sistemas implicados | ¿Cuántas aplicaciones toca y cómo se accede a ellas? | Pocas, con API | Muchas, por escritorio remoto |
| Excepciones | ¿Qué porcentaje se sale del camino feliz? | Bajo y conocido | Nadie lo ha medido |
| Estandarización y documentación | ¿Existe un procedimiento escrito? | SOP, mapa, ejemplos de entrada y salida | «Cada uno lo hace a su manera» |
| Riesgo y cumplimiento | ¿Qué pasa si se equivoca? ¿Hay datos personales? | Reversible, bajo impacto | Irreversible, regulado, datos sensibles |

Tabla [S].

### 1.2 Qué mide cada marco

**UiPath Automation Hub** calcula cuatro salidas con un algoritmo documentado [V] (https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/information-about-the-detailed-assessment-algorithm):

- **Feasibility (sí/no):** estabilidad del proceso y estabilidad de las aplicaciones.
- **Automation Potential (0–100 %):** estructura del dato de entrada, variabilidad del proceso y nivel de digitalización. Es 100 % si la entrada es estructurada y digital y solo hay una forma de completar el proceso.
- **Ease of Implementation (0–100 %):** seis factores (estabilidad de proceso y de aplicaciones, estructura del dato, variabilidad, longitud del proceso y número de aplicaciones) y dos multiplicadores: OCR para entradas escaneadas y porcentaje de aplicaciones en cliente ligero. Bandas: fácil 65–100 %, medio 35–65 %, difícil 0–35 %.
- **KPI de beneficio a un año:** `Potencial de automatización × tiempo total del proceso AS-IS`, donde el tiempo total = tiempo base + retrabajo por errores + tiempo de auditoría/revisión. En dinero: `potencial × (coste anual completo de un empleado × FTE requeridos)`.

Su **evaluación de ideas de IA agéntica** [V] puntúa cuatro afirmaciones: criterios de decisión claros y consistentes; entradas en digital; entradas mayormente estructuradas; proceso sin cambios en 6 meses. Pide además rol y límites del agente, fuentes de conocimiento, cuándo interviene un humano y qué es el éxito (https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/agentic-ai-assessment).

**Blue Prism (ROM)** reduce la evaluación a tres preguntas: ¿se puede automatizar?, ¿se debe?, ¿cuál es el beneficio? Se responde en talleres de 1–2 horas con dueños del proceso: frecuencia, complejidad, volumen, tiempos, pasos y aplicaciones [V] (https://portal.blueprism.com/robotic-operating-model/governance-and-pipeline/process-discovery/process-assessment).

**Forrester, «regla de los cinco»** (Craig Le Clair): un buen candidato a RPA tiene menos de 5 decisiones, 5 aplicaciones y 500 clics; con más decisiones hace falta motor de reglas, BPM o aprendizaje automático [V-b] (https://www.techtarget.com/searchcio/blog/TotalCIO/In-a-hot-RPA-market-the-rule-of-five-keeps-CIOs-focused-on-use-cases; informe de pago: https://www.forrester.com/report/Use-The-Rule-Of-Five-To-Find-The-Right-RPA-Process/RES144074).

**Microsoft** recomienda empezar por procesos repetitivos, de alto volumen, propensos a error o críticos para cumplimiento [V-b] (https://www.microsoft.com/en-us/power-platform/solutions/hyperautomation). Para agentes puntúa de 1 a 5 impacto de negocio, factibilidad técnica y deseabilidad para el usuario [V] (https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/business-strategy-plan).

**McKinsey** analiza actividades, no puestos. En 2017: menos del 5 % de las ocupaciones es totalmente automatizable, pero cerca del 60 % tiene al menos un 30 % de actividades automatizables [V-b] (https://www.mckinsey.com/featured-insights/digital-disruption/harnessing-automation-for-a-future-that-works). En 2023 elevó el potencial técnico al 60–70 % del tiempo de los empleados, por la IA generativa [V-b] (https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier). Es potencial técnico, no previsión de adopción.

**Gartner** llama *hiperautomatización* a un enfoque disciplinado, guiado por el negocio, para identificar, examinar y automatizar tantos procesos como sea posible combinando varias tecnologías [NV en primaria] (https://www.techtarget.com/searchcio/definition/hyperautomation).

**Lectura:** todos los marcos separan **¿se puede?** (factibilidad) de **¿vale la pena?** (beneficio). La IA generativa amplía lo primero sin eliminar los criterios de estabilidad, documentación y riesgo.

---

## 2. Señales («olores») de proceso automatizable

Checklist de observación [S]. *Swivel chair* describe a la persona que copia o reteclea datos entre aplicaciones no conectadas; definición de glosarios de proveedores [V-b] (https://web.pixiebrix.com/glossary/swivel-chair-integration).

| Olor | Qué se observa | Hipótesis de solución |
|---|---|---|
| Copiar y pegar entre sistemas (*swivel chair*) | Dos ventanas abiertas, mismo dato tecleado dos veces | Integración por API; RPA si no hay API |
| Doble digitación | El pedido se captura en la tienda y otra vez en el ERP | Integración o funcionalidad nativa |
| Excel como pegamento | Exportar CSV, limpiar, volver a importar; macros de una sola persona | Integración, base de datos compartida, reporte nativo |
| Correo o WhatsApp como cola de trabajo | «Reenvíame el pedido», estados en la memoria de alguien | Formulario + cola con estados; IA para clasificar entradas |
| Reportes manuales periódicos | Cada lunes alguien arma el mismo informe | Reporte programado o panel |
| Aprobaciones por correo | Hilos «¿me apruebas?» sin trazabilidad | Flujo de aprobación con reglas y registro |
| Conciliaciones | Cruzar dos listados para encontrar diferencias | Regla determinista; IA solo para explicar excepciones |
| Seguimiento manual | Recordatorios, «¿ya pagó?», «¿ya llegó?» | Disparadores por tiempo o evento |
| Persona-cuello de botella | Solo una persona «sabe hacerlo» | Estandarizar primero; luego automatizar |
| Triage de texto libre | Leer cada mensaje para decidir a quién va | IA como paso de clasificación y extracción |

Un olor indica dónde mirar, no qué construir: la primera pregunta es si el paso debe existir (§3). El uso informal de IA también es una señal: en la muestra del MIT, el 40 % de las empresas había comprado una suscripción oficial de LLM, pero en más del 90 % los trabajadores usaban herramientas personales de IA para su trabajo [V] (https://web.archive.org/web/20250818145714if_/https:/nanda.media.mit.edu/ai_report_2025.pdf).

**Descubrimiento más allá de la entrevista:** minería de procesos (registros de eventos), minería de tareas (actividad de escritorio) y captura de tareas, que UiPath integra con su banco de ideas [V] (https://docs.uipath.com/automation-hub/automation-cloud/latest/user-guide/introduction).

---

## 3. Árbol de decisión: qué TIPO de solución aplicar

### 3.1 El árbol (ordenado de menor a mayor complejidad)

```
1. ¿El paso debe existir?                      NO → (a) ELIMINAR / SIMPLIFICAR
2. ¿Lo hace ya el software que tenemos?        SÍ → (b) FUNCIONALIDAD NATIVA
3. ¿Es una función estándar, no diferencial,
   con mercado maduro?                         SÍ → (h) COMPRAR SaaS
4. ¿Pasos fijos, reglas explícitas, datos estructurados?
     SÍ → ¿hay API o conector?   SÍ → (c) INTEGRACIÓN / iPaaS
                                 NO → (d) RPA / automatización de UI
5. ¿Flujo fijo, pero un paso exige leer o producir lenguaje
   (clasificar, extraer, resumir, redactar)?   SÍ → (e) IA COMO PASO de un workflow
6. ¿No se pueden predecir los pasos; decisiones encadenadas
   y larga cola de casos variables?            SÍ → (f) AGENTE CON HERRAMIENTAS
                                                    (dentro de un workflow que lo acote)
7. ¿Nada encaja y el proceso es diferencial?   SÍ → (g) SOFTWARE A MEDIDA
```

Árbol [S]. Cada rama se apoya en estas fuentes:

- **(a) Eliminar antes de automatizar.** Hammer (HBR, 1990): en vez de incrustar procesos obsoletos en software, eliminarlos y empezar de nuevo (https://hbr.org/1990/07/reengineering-work-dont-automate-obliterate) [V-b]. Lean lo formula como ECRS: eliminar, combinar, reordenar, simplificar (https://www.lean.org/the-lean-post/articles/the-art-of-lean-use-these-tools-to-help-you-improve-a-process-part-1) [V-b], y como ESSA: eliminar, simplificar, estandarizar, automatizar [NV como origen].
- **(c) vs. (d).** RPA no usa API y se rompe cuando cambian las aplicaciones; de ahí el límite de cinco aplicaciones de Forrester (§1.2). Para sistemas heredados sin API, OpenAI señala que un agente puede operar la interfaz con modelos de *computer use* [V] (https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf).
- **(e) vs. (f).** Anthropic distingue *workflows* («sistemas donde los LLM y las herramientas se orquestan mediante rutas de código predefinidas») de *agentes* («los LLM dirigen dinámicamente sus propios procesos y el uso de herramientas»). Recomienda la solución más simple posible; para muchas aplicaciones basta optimizar una sola llamada con recuperación y ejemplos [V] (https://www.anthropic.com/engineering/building-effective-agents, 19-dic-2024).
- **Cuándo un agente.** OpenAI: flujos que se han resistido a la automatización por (1) decisiones complejas con juicio y excepciones, (2) reglas difíciles de mantener o (3) dependencia de datos no estructurados. Si no, «una solución determinista puede bastar» [V] (misma guía).
- **Cuándo NO un agente.** Microsoft: con pasos claros, repetibles y reglas estrictas, usar código normal o modelos no generativos («más rápidos, baratos y fiables»); para responder sobre documentos fijos basta RAG clásico [V] (https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/business-strategy-plan). Google: si la carga es predecible, muy estructurada o se resuelve con una sola llamada al modelo, explorar soluciones no agénticas [V] (https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system, revisado 13-nov-2026).
- **Reglas de bolsillo de McKinsey** [V] (https://www.mckinsey.com/capabilities/quantumblack/our-insights/one-year-of-agentic-ai-six-lessons-from-the-people-doing-the-work, 12-sep-2025): tarea reglada, repetitiva y con entrada estructurada → automatización por reglas; entrada no estructurada y tarea extractiva o generativa → IA generativa, PLN o analítica predictiva; clasificación o pronóstico → analítica predictiva o IA generativa; síntesis o juicio → IA generativa; decisiones multipaso con larga cola de entradas variables → agentes. En flujos de baja variación y alta estandarización, un agente «puede añadir más complejidad e incertidumbre que valor».
- **Gartner** [V] (https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027): «agentes cuando se necesitan decisiones, automatización para flujos rutinarios y asistentes para recuperación simple».
- **(h) Comprar vs. (g) construir.** MIT NANDA: las alianzas externas llegaron a despliegue ~67 % de las veces frente a ~33 % de los desarrollos internos (autodeclarado, 52 organizaciones) [V] (URL en §2). Contrapunto de 2026: el 32 % de los encuestados por McKinsey dice que su organización renunció a comprar algún software porque podía construirlo con programación agéntica [V] (https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai). Es una frontera en movimiento.

### 3.2 No es «agente sí/no»: los híbridos

Microsoft describe dos patrones [V] (https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/automate-business-processes-with-agents-plus-workflows-in-microsoft-copilot-studio/, 10-abr-2026): **workflows que llaman a agentes** (el flujo aporta estructura y rastro de auditoría; el agente resuelve la parte que exige juicio y devuelve el control) y **agentes que usan workflows como herramientas** (el agente decide; el flujo ejecuta el subproceso con reglas de negocio).

### 3.3 Patrones de workflow con IA (Anthropic) [V]

| Patrón | Cuándo usarlo | Ejemplo de la fuente |
|---|---|---|
| Encadenamiento de prompts | La tarea se descompone limpiamente en subtareas fijas | Generar un texto de marketing y luego traducirlo |
| Enrutamiento | Categorías distintas que se tratan mejor por separado | Separar consultas generales, reembolsos y soporte; lo fácil, a un modelo pequeño |
| Paralelización | Subtareas independientes, o varias opiniones para más confianza | Un modelo responde y otro filtra; varias revisiones del mismo contenido |
| Orquestador–trabajadores | No se pueden predecir las subtareas | Búsquedas que reúnen información de múltiples fuentes |
| Evaluador–optimizador | Hay criterios claros de evaluación y la iteración aporta valor | Traducción con matices; búsquedas en varias rondas |
| Agente | Problemas abiertos donde no se puede predecir el número de pasos | Agente de código; uso de computador |

Los agentes implican «mayores costes y la posibilidad de errores acumulados»: exigen pruebas en entornos aislados, guardrails, condiciones de parada y puntos de control humano (misma fuente).

---

## 4. Cuándo SÍ y cuándo NO usar IA generativa

| Factor | Favorece IA generativa | Favorece solución determinista |
|---|---|---|
| Tipo de entrada | Texto libre, documentos variables, conversación | Campos estructurados |
| Tolerancia al error | Borradores, sugerencias, clasificación revisable | Cálculos, asientos contables, cumplimiento |
| Determinismo y auditoría | Basta con registrar entrada, salida y revisor | Debe dar siempre el mismo resultado y explicarse por regla |
| Coste por ejecución | Volumen moderado o alto valor por caso | Millones de ejecuciones triviales |
| Latencia | Tolera segundos o minutos | Requiere respuesta inmediata |
| Reversibilidad | La acción se puede deshacer | Pagos, borrados, envíos a clientes |

Tabla [S], basada en los requisitos de Google (tarea, latencia, coste, intervención humana) [V] y en §3.

**Costes.** El 20 % de los encuestados por McKinsey en 2026 dice que los costes operativos de IA, incluidos los tokens, ya limitan su uso [V] (https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai). OpenAI (guía de §3.1) recomienda fijar la línea base con el modelo más capaz y luego sustituirlo por modelos pequeños donde el resultado siga siendo aceptable [V].

**Humano en el circuito.** OpenAI identifica dos disparadores: superar umbrales de fallo y acciones de alto riesgo (irreversibles o de alto impacto: cancelar pedidos, reembolsos grandes, pagos). Propone clasificar cada herramienta en riesgo bajo, medio o alto según lectura/escritura, reversibilidad, permisos e impacto financiero [V].

**Niveles de autonomía.** Feng, McDonald y Zhang definen cinco según el papel del usuario: operador, colaborador, consultor, aprobador y observador [V-b] (https://arxiv.org/abs/2506.12469). Escalera para el curso [S]: 0 manual → 1 la IA propone y la persona ejecuta → 2 la IA ejecuta tras aprobación → 3 la IA ejecuta y la persona revisa por muestreo o excepción → 4 autónoma dentro de límites.

**Evaluaciones (evals).** Anthropic: una eval es una entrada más una lógica de calificación; el calificador puede ser código, un modelo o una persona. Se puede empezar con «20–50 tareas simples extraídas de fallos reales» y combinar evals automáticas, monitoreo en producción y revisión humana periódica. De cara al cliente importa acertar en todos los intentos (pass^k), no en alguno [V] (https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, 9-ene-2026).

**Riesgos específicos.**

- **Alucinación con efectos jurídicos.** En *Moffatt v. Air Canada* (2024 BCCRT 149) el tribunal responsabilizó a la aerolínea por la información errónea de su chatbot sobre tarifas de duelo; indemnización de 650,88 CAD [V-b] (https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot).
- **Inyección de prompts.** Riesgo n.º 1 de OWASP para LLM (LLM01:2025), que reconoce que no hay método infalible de prevención. Mitigaciones: validar formatos de salida con código, filtrar entradas y salidas, mínimo privilegio, aprobación humana para acciones de alto riesgo, segregar contenido externo y pruebas adversarias [V] (https://genai.owasp.org/llmrisk/llm01-prompt-injection/).
- **Agencia excesiva** (LLM06:2025): demasiada funcionalidad, permisos o autonomía. La autorización se aplica en los sistemas de destino, no se delega en el modelo [V] (https://genai.owasp.org/llmrisk/llm062025-excessive-agency/).
- **«Trifecta letal»** (Willison): no combinar en un mismo agente acceso a datos privados, exposición a contenido no confiable y capacidad de comunicación externa [V] (https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/).
- **Calidad percibida.** Klarna anunció en 2024 que su asistente atendía dos tercios de los chats y equivalía a 700 agentes [V] (https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/). En 2025 su director ejecutivo admitió que el coste había pesado demasiado y volvió a contratar atención humana [V-b] (https://www.bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service). Medir calidad, no solo coste.

---

## 5. Priorización y caso de negocio

### 5.1 Herramientas

- **Matriz impacto/esfuerzo** (2×2): *quick wins* (alto impacto, bajo esfuerzo), apuestas estratégicas (alto/alto), rellenos (bajo/bajo), descartar (bajo/alto). En UiPath: potencial × facilidad (§1.2).
- **Puntuación ponderada 1–5.** Microsoft: impacto de negocio, factibilidad técnica y deseabilidad del usuario [V]. Propuesta para el curso [S]: valor (horas, errores, ingresos, riesgo evitado), factibilidad (criterios de §1), riesgo (datos, reversibilidad, regulación) y adopción (¿el equipo lo quiere?).
- **RICE** (Intercom): `(Alcance × Impacto × Confianza) / Esfuerzo`; confianza 100 %, 80 % o 50 %; esfuerzo en persona-mes [V] (https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/). Adaptación [S]: alcance = ejecuciones por mes; impacto = minutos ahorrados o coste del error evitado; confianza = calidad de la medición AS-IS; esfuerzo = construir + un año de mantenimiento. **ICE** (impacto, confianza, facilidad) suele atribuirse a Sean Ellis [NV].

### 5.2 Fórmula de ROI

```
Beneficio anual = (tiempo base + retrabajo + revisión) × % automatizable × coste hora
                  + errores evitados × coste por error  (+ ingreso incremental, si se puede medir)
Coste año 1     = construcción + licencias + consumo (tokens, ejecuciones) + cambio y formación
Coste recurrente= mantenimiento + monitoreo + atención de excepciones + licencias + consumo
ROI año 1       = (Beneficio anual − Coste año 1) / Coste año 1
Payback (meses) = Coste de construcción / (Beneficio mensual − Coste recurrente mensual)
```

La primera línea replica la lógica de UiPath [V]; el resto es [S]. **Ejemplo ilustrativo, no es un dato:** 400 casos/mes × 6 min = 40 h; 80 % automatizable = 32 h; a 30.000 COP/h = 960.000 COP/mes. Si construir cuesta 6.000.000 COP y operar 200.000 COP/mes, el payback es 6.000.000 / 760.000 ≈ 8 meses.

### 5.3 Costes ocultos

- **Servicios alrededor de la licencia.** En 2019, por cada dólar en software de RPA se gastaban 3,41 USD en servicios (Forrester, vía CIO.com) [V-b] (https://www.cio.com/article/3490239/4-surprising-rpa-research-findings-from-forrester.html).
- **Mantenimiento de bots.** Circulan cifras del 30–70 % del coste total atribuidas a Forrester, HfS o Gartner; solo aparecen en blogs de proveedores [NV]. Enseñar el concepto, no la cifra.
- **El 30 % final.** EY: automatizar el 70 % de menor valor y dejar el 30 % de mayor valor a las personas; perseguir el resto puede duplicar el plazo [V] (URL en §5.4).
- **Beneficio que no se materializa.** EY: sin reorganización, las personas liberadas «derivan» a otras tareas y el ahorro no aparece [V]. Decidir antes a qué se destinará el tiempo liberado.
- **Tokens y operación de IA** (§4) y **deuda de automatización** [S]: flujos sin dueño, sin documentación ni monitoreo.

### 5.4 Tasas de fracaso: cifras verificables y cómo citarlas

| Fuente | Cifra | Qué mide realmente | Estado |
|---|---|---|---|
| EY, *Get ready for robots* (2016) | «30 a 50 % de los proyectos iniciales de RPA fracasan» | Experiencia de consultoría, no encuesta. https://www.eyfinancialservicesthoughtgallery.ie/wp-content/uploads/2016/11/ey-get-ready-for-robots.pdf | [V] |
| Deloitte, encuesta global RPA (2017) | Solo el 3 % escaló a 50 o más robots; payback declarado inferior a 12 meses | Más de 400 respuestas. https://www2.deloitte.com/content/dam/Deloitte/us/Documents/process-and-operations/us-cons-global-rpa-survey.pdf | [V-b] |
| RAND (ago-2024) | «Según algunas estimaciones», más del 80 % de los proyectos de IA fracasa, el doble que TI sin IA | Cifra de terceros; el estudio son 65 entrevistas. https://www.rand.org/pubs/research_reports/RRA2680-1.html | [V] |
| S&P Global (2025) | Las empresas que abandonan la mayoría de sus iniciativas de IA pasaron del 17 % al 42 % | Encuesta a 1.006 profesionales. https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results | [V-b] |
| Gartner (jun-2025) | Más del 40 % de los proyectos de IA agéntica se cancelará antes de fin de 2027 | Predicción; causas: costes, valor poco claro, riesgo. Solo ~130 proveedores agénticos «reales». URL en §3.1 | [V] |
| MIT NANDA (jul-2025) | 95 % de las organizaciones sin retorno medible; 5 % de los pilotos integrados extrae valor | Impacto en la cuenta de resultados. 300 iniciativas públicas, 52 entrevistas, 153 encuestas; cifras direccionales. URL en §2 | [V] |
| McKinsey, *State of AI* (2026) | 37 % atribuye algún impacto en EBIT a la IA (sin cambio anual); ~6 % son de alto desempeño | 1.719 participantes, 97 países, mayo–junio 2026. https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai | [V] |
| Deloitte, *State of AI* (ene-2026) | Solo el 25 % ha llevado a producción el 40 % o más de sus pilotos; 21 % tiene gobierno maduro de agentes | 3.235 líderes, 24 países. https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html | [V] |

**Causas que se repiten** en todas las fuentes:

1. Problema mal definido o proceso equivocado (RAND; EY: procesos demasiado complejos).
2. Sin caso de negocio antes del piloto (EY).
3. La herramienta no encaja en el flujo real (MIT: flujos frágiles, sin aprendizaje contextual, desalineados con la operación diaria).
4. No se rediseña el trabajo. McKinsey 2026: casi tres cuartos de las empresas de alto desempeño rediseñan sus flujos, frente a un cuarto del resto [V]. Deloitte: solo el 30 % rediseña procesos clave [V].
5. Se subestima la operación posterior: quién mantiene y quién gobierna (EY, Deloitte, Forrester).
6. Sesgo de inversión. MIT: cerca del 50 % del presupuesto va a ventas y marketing, aunque el back-office suele dar mejor retorno [V].

---

## 6. Diseño TO-BE y ficha de oportunidad

### 6.1 Ocho elementos de un diseño TO-BE [S]

1. **Disparador:** evento, horario o petición.
2. **Entradas:** datos, formato, origen y validaciones.
3. **Reglas:** qué decide el código, qué la IA y qué la persona.
4. **Salidas:** qué se escribe, dónde y quién lo recibe.
5. **Excepciones:** de negocio (dato faltante, caso fuera de política) y técnicas (sistema caído); reintentos y cola de revisión.
6. **Intervención humana:** en qué punto, con qué información y en qué plazo.
7. **Registro y observabilidad:** bitácora por ejecución, alertas, panel.
8. **Métricas de éxito:** línea base y meta (tiempo de ciclo, tasa de error, % sin intervención, coste por caso).

### 6.2 PDD y SDD

La plantilla PDD por defecto de UiPath contiene [V] (https://docs.uipath.com/task-capture/standalone/2022.4/user-guide/details-about-the-pdd): introducción (propósito, objetivos, contactos, prerrequisitos); resumen del proceso; aplicaciones; mapa AS-IS; estadísticas; pasos AS-IS detallados con tiempo y captura; descripción TO-BE (mapa, dentro y fuera del alcance); excepciones de negocio; errores de aplicación; reportes.

El **SDD** traduce el PDD a diseño técnico: arquitectura, enfoque y manejo de excepciones (plantilla oficial no verificada) [V-b] (https://forum.uipath.com/t/pdd-and-sdd-templates/800665). EY advierte contra la documentación sin valor [V]: la ficha debe ser proporcional al riesgo.

### 6.3 Ficha de oportunidad de automatización (una página) [S]

| Bloque | Campos |
|---|---|
| Identificación | Nombre, área, dueño del proceso, quién lo ejecuta hoy |
| Problema | Dolor observado, olor detectado (§2), a quién afecta |
| AS-IS medido | Volumen mensual, minutos por caso, tasa de error y retrabajo, % de excepciones, sistemas |
| Automatizabilidad | Reglas o juicio, estructura del dato, estabilidad a 6 meses, API disponible, documentación |
| Tipo de solución | Rama del árbol (§3) y por qué no una más simple |
| TO-BE | Los ocho elementos de §6.1 |
| Si usa IA | Nivel de autonomía, conjunto de evaluación, guardrails, datos que salen a terceros |
| Riesgo y datos | Datos personales o sensibles, reversibilidad, regulación |
| Caso de negocio | Beneficio anual, coste de construir, coste recurrente, payback, confianza de la estimación |
| Decisión | Puntuación, prioridad, responsable, fecha de revisión |

Los campos del bloque de IA siguen la evaluación agéntica de UiPath [V].

---

## 7. Gobernanza y operación

- **Centro de Excelencia (CoE) liderado por el negocio.** EY: es una iniciativa de negocio con TI, seguridad, riesgo y RR. HH. como socios [V]. Microsoft define roles: patrocinador que fija metas; dueño del proceso que registra volumen, frecuencia y ROI esperado; revisor que valida esfuerzo, mantenimiento y cumplimiento [V] (https://learn.microsoft.com/en-us/power-automate/guidance/automation-kit/overview/automation-coe-strategy; el kit ya no se mantiene).
- **Desarrolladores ciudadanos.** Necesitan guía, plantillas del CoE, entornos separados (desarrollo, pruebas, producción) y políticas de prevención de pérdida de datos [V] (misma fuente). EY: uno o dos días de formación no bastan para producción; recomienda dos semanas de aula y dos o tres meses de práctica supervisada [V].
- **Identidad y credenciales.** Forrester 2026: cada agente es una identidad gobernada, con credenciales únicas, mínimo privilegio, registro completo y un responsable con nombre. Escalar por etapas: tareas acotadas, con aprobación y vía de reversión [V] (https://www.forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching/). Nunca credenciales personales compartidas ni secretos en el flujo [S].
- **Monitoreo y control de cambios.** Bitácora, alertas, pruebas de regresión antes de cada cambio e inventario de automatizaciones con dueño y fecha de revisión [S].
- **Protección de datos.**
  - **RGPD, art. 22:** derecho a no ser objeto de una decisión basada únicamente en tratamiento automatizado que produzca efectos jurídicos o le afecte significativamente; cuando se permite, hay derecho a obtener intervención humana [V] (https://gdpr-info.eu/art-22-gdpr/).
  - **Colombia, Ley 1581 de 2012:** principios de finalidad, libertad (consentimiento previo, expreso e informado), veracidad, seguridad y confidencialidad; datos sensibles (art. 5); Responsable y Encargado; prohibición de transferir datos a países sin nivel adecuado de protección, con excepciones (art. 26) [V] (https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981). Relevante al enviar datos de clientes a proveedores de IA o iPaaS en el exterior.
  - **Colombia, SIC, Circular Externa 002 de 2024**, sobre datos personales en sistemas de IA: ponderar idoneidad, necesidad, razonabilidad y proporcionalidad; responsabilidad demostrada; estudio de impacto de privacidad si hay alto riesgo; privacidad desde el diseño y por defecto [V] (https://sedeelectronica.sic.gov.co/sites/default/files/normativa/Circular%20Externa%20No.%20002%20del%2021%20de%20agosto%20de%202024.pdf).
  - No se verificó ninguna ley de IA aprobada en Colombia; hay proyectos en trámite (p. ej. PL 025 de 2026 Cámara) [V-b] (https://www.mofo.com/artificial-intelligence/colombia). Confirmar antes de publicar el curso.
- **Gestión del cambio.** BCG: regla 10-20-70, con el 70 % del esfuerzo en personas y procesos; el 74 % de las empresas tiene dificultades para escalar valor [V-b] (https://www.bcg.com/press/24october2024-ai-adoption-in-2024-74-of-companies-struggle-to-achieve-and-scale-value). McKinsey: mapear procesos e identificar dolores del usuario es el punto de partida del rediseño; en un caso, mostrar la fuente de cada resultado llevó la aceptación a cerca del 95 % [V].

---

## 8. Ejemplos por área funcional

Las filas con fuente proceden de ella; el resto es [S] (casos típicos, no datos).

| Área | Automatización típica | Tipo de solución |
|---|---|---|
| Ventas / CRM | Crear contacto y oportunidad desde un formulario web | (c) Integración |
| | Calificar leads entrantes y redactar el seguimiento (MIT: calificación 40 % más rápida en los mejores casos [V]) | (e) IA como paso |
| | Armar cotización: el agente reúne producto y tarifa; un workflow aplica descuentos y enruta la aprobación (Microsoft [V]) | (f)+(c) Híbrido |
| Atención al cliente | Respuestas a «¿dónde está mi pedido?» consultando el sistema de pedidos | (c) o (e) |
| | Clasificar y enrutar consultas (general, reembolso, soporte) (Anthropic [V]) | (e) Enrutamiento |
| | Aprobar un reembolso con juicio y excepciones (OpenAI [V]); la reversión del pago la ejecuta un workflow con reglas (Microsoft [V]) | (f)+(c), con aprobación humana |
| Finanzas / cuentas por pagar | Extraer datos de facturas en formatos variables | (e) Extracción |
| | Cruce de tres vías (pedido, recepción, factura) y conciliación bancaria | (c) Regla determinista |
| | Descargar extractos de un portal sin API | (d) RPA |
| RR. HH. | Alta de empleado: cuentas, accesos, checklist | (b) o (c) |
| | Personalizar materiales de bienvenida por rol y área (Microsoft [V]) | (e) |
| | Preselección de hojas de vida | (e) solo con revisión humana: decisión con efecto significativo (RGPD art. 22) |
| Operaciones / logística | Sincronizar inventario entre tienda en línea, ERP y bodega | (c) |
| | Evaluar propuestas o contratos de proveedores en formatos inconsistentes (Microsoft [V]) | (f) dentro de un workflow |
| Marketing | Generar un texto y traducirlo (Anthropic [V]) | (e) Encadenamiento |
| E-commerce | Recuperación de carritos y confirmaciones de pedido | (b) Nativo de la plataforma |
| | Enriquecer fichas de producto desde la ficha técnica del fabricante | (e) con revisión; nunca inventar especificaciones |
| Legal | Extraer cláusulas y fechas de contratos | (e) Extracción |
| | Revisión de seguridad de proveedores con reglas difíciles de mantener (OpenAI [V]) | (f) con aprobador humano |

---

## 9. El «delta»: coincidencias, diferencias y pasos comunes

### 9.1 En qué difieren

| Enfoque | Unidad de análisis | Pregunta central | Sesgo típico | Punto ciego |
|---|---|---|---|---|
| RPA clásico (UiPath, Blue Prism) | Tarea en pantalla | ¿Es reglada, estable y de volumen? | Automatiza el AS-IS tal cual | Automatiza el proceso malo; frágil ante cambios de interfaz |
| BPM | Proceso de extremo a extremo | ¿Cómo se orquesta y gobierna? | Modelar antes de actuar | Lento; exceso de documentación |
| Lean / reingeniería | Flujo de valor | ¿Este paso agrega valor? | Eliminar antes de automatizar | Subestima lo que hoy permite la tecnología |
| Consultoras | Función y actividades | ¿Dónde está el valor y cómo se escala? | Rediseño y gestión del cambio | Poco detalle de construcción |
| Proveedores de IA | Tarea cognitiva | ¿Workflow o agente? ¿Qué patrón? | Arquitectura, evals, guardrails | Asumen que el proceso ya fue bien elegido |
| Agencias de automatización con IA | Dolor del cliente | ¿Qué resuelvo rápido? | *Quick wins*, no-code | Mantenimiento, gobierno y seguridad |

Tabla [S]. La fila de agencias es observación del mercado, no hallazgo de una fuente [NV].

### 9.2 En qué coinciden

1. **Lo más simple que funcione** (Anthropic, OpenAI, Microsoft, Google, McKinsey, Gartner).
2. **Mirar el flujo, no la herramienta.** McKinsey: «no se trata del agente; se trata del workflow».
3. **Dos ejes de evaluación:** factibilidad y valor (UiPath, Blue Prism, Microsoft).
4. **Caso de negocio antes del piloto** y medición después (EY, Gartner, MIT).
5. **Empezar acotado y ampliar:** el 70 % fácil (EY); un agente antes que varios (OpenAI, Google); tareas con aprobación (Forrester).
6. **Persona en el circuito para lo irreversible** (OpenAI, OWASP, RGPD).
7. **Dueño, registro y monitoreo** desde el primer día.

### 9.3 Pasos comunes: base para un framework propio [S]

1. **Mapear** el proceso real (AS-IS), con mediciones.
2. **Detectar** olores y dolores.
3. **Cuestionar:** eliminar, simplificar, estandarizar.
4. **Evaluar** automatizabilidad (¿se puede?) y valor (¿vale la pena?).
5. **Elegir el tipo de solución** con el árbol: nativo → comprar → integración → RPA → IA como paso → agente → a medida.
6. **Priorizar** con matriz y puntuación; caso de negocio con costes recurrentes.
7. **Diseñar el TO-BE** con los ocho elementos y la ficha.
8. **Pilotar acotado**, con línea base, evaluaciones y persona en el circuito.
9. **Operar y gobernar:** dueño, monitoreo, control de cambios, datos.
10. **Medir y ampliar** autonomía o alcance solo cuando las evaluaciones lo respalden.

**Aporte diferencial posible:** casi ninguna fuente une los mundos. Lean aporta el paso 3; RPA y BPM, el 4 y el 7; los proveedores de IA, el 5 y el 8; las consultoras, el 6, el 9 y el 10.

---

## 10. Límites de esta investigación

- **No verificado [NV]:** peso del mantenimiento en el coste de RPA; atribución de ICE; origen de ESSA; glosario de Gartner; caracterización de las agencias.
- **Solo por extracto [V-b]:** regla de los cinco (informe de pago), Deloitte RPA 2017 (PDF inaccesible), S&P Global (bloqueo a bots), BCG 2024, McKinsey 2017 y 2023, *Moffatt v. Air Canada*, giro de Klarna, niveles de autonomía.
- Las cifras de fracaso miden cosas distintas (cancelación, abandono tras prueba de concepto, sin impacto en resultados, no escalar): no son comparables ni deben promediarse.
- Las cifras de 2026 del tipo «88–89 % de los pilotos de agentes no llega a producción», atribuidas en blogs a Deloitte o Forrester, no se hallaron en las primarias [NV].
- Las guías de proveedores tienen interés comercial; se usaron por su método, no por sus promesas.
