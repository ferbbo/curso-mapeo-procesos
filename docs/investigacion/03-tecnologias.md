# 03 · Panorama de tecnologías para automatizar e integrar (finales de 2026)

**Curso:** Mapeo de procesos e identificación de automatizaciones
**Fecha de verificación de todo el documento:** 29-nov-2026

## 0. Cómo leer este informe

Cada dato importante lleva su fuente y un nivel de verificación:

- **[V]** leído hoy en la página oficial del proveedor.
- **[S]** tomado de fuentes secundarias (comparadores, blogs, prensa) o de fragmentos de la página oficial vistos en el buscador. Sirve como orden de magnitud; confirmar antes de publicar.
- **[NV]** no verificado en esta investigación.

Limitaciones: varios sitios oficiales no fueron accesibles directamente desde el entorno de investigación; los marcados [V] se leyeron con un navegador externo. Los precios cambian cada pocos meses (en 2026 cambiaron Make, Zapier, Composio, Airbyte, Cursor, LlamaParse, Gemini y WhatsApp). En el curso conviene enseñar **el modelo de cobro** y enlazar a la página de precios, no memorizar cifras.

## 1. Mapa rápido de categorías

| # | Categoría | Problema que resuelve | Unidad típica de cobro |
|---|---|---|---|
| 1 | Workflow / iPaaS | Conectar apps con API: «cuando pase X, haz Y» | Ejecución, tarea u operación |
| 2 | RPA y agentes de navegador | Sistemas sin API: hay que usar la pantalla | Bot, unidad de plataforma, token u hora de navegador |
| 3 | IA generativa por API | Pasos con lenguaje: clasificar, extraer, resumir, redactar | Token |
| 4 | Agentes y frameworks | Tareas de varios pasos donde el modelo decide la ruta | Token + ejecución, crédito o acción |
| 5 | Conocimiento y datos | Dar memoria y contexto; guardar el estado | Almacenamiento, lectura, asiento |
| 6 | Procesamiento de documentos | PDF, facturas, fotos → datos estructurados | Página |
| 7 | Canales conversacionales y voz | Atender por WhatsApp, chat, teléfono | Mensaje, minuto, resolución |
| 8 | Orquestación / BPM / apps internas | Procesos largos, con esperas y aprobaciones | Acción, ejecución, asiento |
| 9 | Process y task mining | Descubrir el proceso real a partir de datos | Licencia empresarial |
| 10 | Integración de datos | Mover datos entre sistemas y bodegas | Fila, crédito, conexión |
| 11 | Observabilidad y seguridad | Saber qué hizo la IA y evitar daños | Traza, asiento |
| 12 | Software local (Colombia/LatAm) | Lo que aparece al mapear | — |

## 2. Plataformas de workflow / iPaaS (no-code y low-code)

**Qué son.** Editores visuales con disparadores (webhook, horario, evento) y pasos que llaman a las API de otras apps. Son la primera opción cuando todos los sistemas del proceso tienen API o conector.

**La diferencia que más pesa en el costo es la unidad de cobro:**

| Plataforma | Unidad | Qué cuenta | Precio de entrada | Verif. |
|---|---|---|---|---|
| **n8n** | Ejecución | Una corrida completa del flujo, sin importar los pasos | Cloud Starter 20 €/mes (anual), 2.500 ejecuciones; Pro 50 €/mes; Business 667 €/mes (solo self-hosted); Community Edition gratis en servidor propio. Datos del cloud en Fráncfort | [V] https://n8n.io/pricing/ |
| **Make** | Crédito (desde el 27-ago-2025) | Cada acción de un módulo ≈ 1 crédito; funciones de IA pueden gastar más; routers y manejadores de error no cuentan | Gratis 1.000 créditos/mes [V]. Core ≈ 9 USD, Pro ≈ 16, Teams ≈ 29 al mes (anual) por 10.000 créditos [S] | https://www.make.com/en/pricing · https://latenode.com/blog/make-com-pricing |
| **Zapier** | Tarea | Cada acción exitosa; disparadores, filtros, rutas, Tables y Forms no cuentan; los pasos de IA pesan más según el modelo | Free; Professional desde 19,99 USD/mes (anual); Team desde 69 USD/mes (25 usuarios); pago por tarea al pasar el tope | [V] https://zapier.com/pricing |
| **Power Automate** | Usuario o bot | Flujos cloud ilimitados dentro de la licencia | Premium 15 USD/usuario/mes (cloud + escritorio atendido); Process 150 USD/bot/mes (desatendido); Hosted Process 215 USD/bot/mes | [V] https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing |
| **Pipedream** | Crédito de cómputo | 1 crédito ≈ 30 s a 256 MB | Desde ≈ 29 USD/mes [S]. Workday firmó su compra el 19-nov-2025; cierre no verificado | https://newsroom.workday.com/2025-11-19-Workday-Signs-Definitive-Agreement-to-Acquire-Pipedream |
| **Activepieces** | Flujo activo o créditos (fuentes en conflicto) | — | Núcleo MIT gratis en servidor propio; cloud [NV] | https://www.activepieces.com/blog/automation-pricing |
| **Pabbly Connect** | Tarea | Solo acciones; disparadores y pasos internos gratis | ≈ 16–19 USD/mes por 10.000 tareas [S] | https://www.pabbly.com/connect/ |
| **Workato / Tray.ai** | Cotización | Plataforma + consumo; agentes y gateway MCP como complemento | Sin precio público [S] | https://tray.ai/packages |

**Ejemplo para clase.** Un flujo de 10 pasos que corre 1.000 veces al mes consume 1.000 ejecuciones en n8n, unas 10.000 operaciones en Make y hasta 9.000–10.000 tareas en Zapier. Con bucles sobre listas la diferencia se multiplica.

**Novedades de producto relevantes (2025–2026)**

- **n8n:** todos los planes cloud incluyen «Agents, MCP and AI nodes», modelos de IA sin llave propia, un asistente que construye flujos (créditos de Assistant) y evaluaciones [V]. Desde la versión 2.40 (21-sep-2026) hay **agentes como objeto propio** (instrucciones + herramientas + skills + subagentes + archivos de conocimiento); el Schedule Trigger corre sobre un planificador durable desde la 2.45 (20-oct-2026); la v3.0 está en beta y el soporte de la v1 termina el 31-dic-2026. Fuente: https://docs.n8n.io/changelog/ · https://blog.n8n.io/introducing-n8n-v3 [S]. Tiene nodo MCP Server Trigger, cliente MCP, servidor MCP de la instancia y data tables (persistencia entre ejecuciones) [S].
- **Zapier:** se presenta como «AI orchestration». Tables, Forms, Canvas, MCP y SDK vienen en el plan. Las llamadas a herramientas por **Zapier MCP** consumen tareas, pero son gratis hasta el 5-ene-2027. **Agents** se cobra aparte por «actividades»: gratis 400/mes; Pro 33,33 USD/mes (anual) con 1.500. Más de 9.000 apps. [V] https://zapier.com/pricing
- **Make:** AI Agents en beta (1 crédito por operación + créditos por tokens, o tu propia llave), servidor MCP y Make Grid (mapa visual del entorno). [S] https://help.make.com/make-ai-agents-app
- **Microsoft:** los agentes de **uso de computador** de Copilot Studio están en disponibilidad general desde mayo de 2026 y usan las mismas máquinas de los flujos de escritorio. https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/computer-using-agents-now-deliver-more-secure-ui-automation-at-scale [S]

**Fortalezas.** Rapidez, conectores listos, reintentos y registro de ejecuciones.
**Límites.** Lógica muy ramificada, volúmenes altos (el cobro por paso castiga), pruebas y control de versiones débiles, dependencia del proveedor.
**Cuándo elegir cuál.** n8n: equipo con algo de técnica, datos sensibles (servidor propio) o flujos largos con IA. Make: lógica visual compleja con presupuesto ajustado. Zapier: usuarios de negocio y la app rara que nadie más conecta. Power Automate: empresa que ya vive en Microsoft 365. Workato/Tray: gobierno corporativo y ERP grandes.

## 3. RPA y automatización de pantalla o navegador

**Qué es.** Un robot que usa la interfaz como una persona. Sirve cuando no hay API: portales de bancos, entidades públicas, ERP de escritorio antiguos.

| Producto | Estado 2026 | Precio | Verif. |
|---|---|---|---|
| **UiPath** | Plataforma «agentic»: robots + agentes + Maestro (orquestación). Dos esquemas: Unified (Platform Units) y Flex (Robot, AI, Agent Units). Edición Community gratis | Niveles Basic/Standard/Enterprise; cifras [NV] | https://docs.uipath.com/overview/other/latest/overview/commercial-licensing-plans [S] |
| **Automation Anywhere** | «Agentic Process Automation» | Sin lista pública [S] | https://www.g2.com/products/automation-anywhere/pricing |
| **SS&C Blue Prism** | Lanzó **WorkHQ** (agentes + RPA + BPM) el 29-abr-2026 | Cotización | https://www.businesswire.com/news/home/20260429512507/en/ [S] |
| **Power Automate Desktop** | RPA de Microsoft; atendido en Premium, desatendido en Process | 15 / 150 / 215 USD | [V] página de precios citada arriba |

**Nueva generación: «computer use» y agentes de navegador.** El modelo ve capturas de pantalla y decide clics y teclas. Tolera cambios de interfaz que rompen un robot clásico, pero es más lento, más caro por paso y no determinista.

| Opción | Dato clave | Verif. |
|---|---|---|
| **Anthropic computer use + browser use** | Disponibilidad general desde el 19-ago-2026: `computer_toolset_20260801` y `browser_toolset_20260801`. Sin recargo: se pagan tokens (la definición añade ≈ 4.500 y ≈ 6.600 tokens de entrada) más las capturas como imagen | [V] https://platform.claude.com/docs/en/about-claude/pricing |
| **OpenAI** | La Agents API (beta pública, 10-sep-2026) sumó uso de computador con navegador alojado el 29-sep-2026. Estado de la marca «Operator»: [NV] | [V] https://openai.com/index/introducing-the-agents-api/ · [S] https://mixed-news.com/en/openai-agents-api-computer-use-origin-approval/ |
| **Microsoft Copilot Studio** | Agentes de uso de computador en GA (may-2026) | [S] |
| **Browser Use, Skyvern, Stagehand/Browserbase** | Librerías de código abierto y nubes de navegadores. Browserbase: gratis, 20 y 99 USD/mes; Skyvern: gratis, 29 y 149 USD/mes [S] | https://www.browserbase.com/pricing · https://www.skyvern.com/blog/browser-use-alternatives/ |
| **Playwright + LLM** | Script determinista, con el modelo solo para los pasos frágiles | Práctica común |

**Cuándo elegir.** Primero pregunta si existe API, exportación o webhook. Si no: proceso estable y de alto volumen → RPA clásico; proceso variable o de bajo volumen → agente de navegador con aprobación humana en los pasos irreversibles. Regla de curso: **la pantalla es el último recurso**.

## 4. IA generativa como componente

**Qué es.** Una llamada a un modelo dentro de un flujo. Casos típicos: clasificar (correo → categoría), extraer datos estructurados (factura → JSON), resumir, redactar borradores, responder con base en documentos (RAG) y decidir qué herramienta llamar.

**Dos capacidades hacen que sea automatizable y no solo «chat»:**

- **Salidas estructuradas:** el modelo devuelve JSON que cumple un esquema. En Claude: `output_config.format` y `strict: true` en herramientas.
- **Uso de herramientas (function calling):** el modelo pide ejecutar una función; el flujo la ejecuta y devuelve el resultado.

**Precios por millón de tokens (USD), API directa**

| Proveedor | Modelo económico | Modelo de trabajo | Modelo tope | Verif. |
|---|---|---|---|---|
| **Anthropic** | Claude Haiku 5.5: 0,10 / 0,50 (prompts ≤ 100K tokens) | Claude Sonnet 5.5: 2 / 10 · Claude Opus 5.5: 4 / 20 | Claude Fable 5.2: 8 / 40 | [V] https://platform.claude.com/docs/en/about-claude/pricing |
| **OpenAI** | gpt-6-luna: 0,10 / 0,50 | gpt-6.1-terra: 1 / 5 · gpt-6.2-sol: 2 / 10 | gpt-6.2-astra: 8 / 40 | [V] https://developers.openai.com/api/docs/pricing |
| **Google** | Gemini 3.5 Flash-Lite: 0,30 / 2,50 | Gemini 3.8 Flash: 0,75 / 3,75 (sube a 1,50 / 7,50 el 1-ene-2027) | Gemini 4: 2 / 10 hasta el 30-nov-2026; **4 / 20 desde el 1-dic-2026** | [S] https://ai.google.dev/gemini-api/docs/pricing · https://dawloom.com/blog/gemini-api-price-increase/ |
| **Modelos abiertos** | Llama, Mistral, Qwen y otros, en servidor propio o por proveedores de inferencia | — | — | [NV] |

Descuentos habituales: **lotes** (50 % en Anthropic y OpenAI, respuesta diferida) y **caché de prompt** (lecturas a 0,025–0,1× en Anthropic). Búsqueda web: 10 USD por 1.000 búsquedas en ambos [V].

**Costos en términos prácticos** (una página ≈ 700–1.000 tokens):

- Clasificar 10.000 correos con un modelo económico (≈ 1.500 tokens de entrada y 100 de salida cada uno): **≈ 2 USD**.
- Extraer campos de 1.000 facturas con un modelo de trabajo (≈ 3.000 de entrada y 500 de salida): **≈ 11 USD**, la mitad por lotes.
- Un agente que hace 20 llamadas con contexto largo puede costar centavos o varios dólares por tarea: aquí sí hay que medir.

**Límites.** No determinismo, alucinaciones, latencia, dependencia de datos enviados a terceros. **Cuándo elegir.** Cuando el paso requiere leer o escribir lenguaje y un error ocasional es detectable y reversible. Si una regla fija lo resuelve, la regla es mejor.

## 5. Agentes de IA, frameworks y protocolos

**Qué es un agente.** Un modelo en bucle que decide qué herramienta usar hasta terminar. Conviene cuando la ruta no se puede escribir de antemano; si los pasos son fijos, es un workflow con un paso de IA.

| Capa | Opciones | Dato 2026 | Verif. |
|---|---|---|---|
| **SDK del proveedor** | **Claude Agent SDK** (el motor de Claude Code como librería; lo alojas tú) · **Claude Managed Agents** (beta; Anthropic aloja el bucle y el sandbox: tokens + 0,08 USD por hora de sesión) | | [V] https://platform.claude.com/docs/en/about-claude/pricing |
| | **OpenAI Agents SDK** (código abierto) y **Agents API** (beta pública; sin cargo extra sobre tokens y herramientas; MCP, subagentes, sandboxes) | **OpenAI retira Agent Builder y Evals el 30-nov-2026**; recomienda Agents SDK o Workspace Agents en ChatGPT | [V] https://openai.com/index/introducing-agentkit/ |
| | **Google ADK** | Versión vigente [NV] | — |
| | **Microsoft Agent Framework 1.0** (sucesor de Semantic Kernel y AutoGen; .NET y Python) | GA en abril de 2026 | [S] https://devblogs.microsoft.com/agent-framework/ |
| **Frameworks abiertos** | **LangGraph / LangChain** (MIT; despliegue alojado ahora dentro de LangSmith) · **CrewAI** (MIT; nube AMP: Basic gratis 50 ejecuciones/mes, Enterprise a medida) | | [S] https://www.langchain.com/pricing · https://www.crewai.com/pricing |
| **Plataformas empresariales** | **Copilot Studio**: 200 USD/mes por 25.000 Copilot Credits, o 0,01 USD por crédito | | [S] https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio |
| | **Salesforce Agentforce**: Flex Credits a 500 USD por 100.000; una acción = 20 créditos (0,10 USD) | Salesforce cerró la compra de Fin (antes Intercom) el 10-sep-2026 y acordó la de Apromore | [S] https://www.salesforce.com/agentforce/pricing/ · https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/ |
| **Agentes no-code** | n8n Agents, Zapier Agents (ver §2) · **Lindy** ≈ 29,99 USD/usuario/mes con 3.000 créditos · **Gumloop** ≈ 37 USD/mes · **Relevance AI** (acciones + créditos de proveedor) | Precios inestables | [S] https://www.lindy.ai/blog/gumloop-pricing |

**Protocolos y piezas reutilizables**

- **MCP (Model Context Protocol).** Estándar para conectar agentes con herramientas y datos. Anthropic lo donó el 9-dic-2025 a la **Agentic AI Foundation** (Linux Foundation), cofundada con Block y OpenAI, con AWS, Google, Microsoft y Cloudflare como miembros. La revisión **2026-07-28** elimina el estado a nivel de protocolo (cada petición es autosuficiente). El registro oficial sigue en vista previa, con ≈ 9.600 registros en mayo de 2026. Fuentes: https://aaif.io/projects/model-context-protocol · https://venturebeat.com/infrastructure/mcp-just-got-its-biggest-update-ever-heres-what-changes-for-ai-agents [S]. Ya publican servidor MCP oficial, entre otros: Zapier, n8n, Make, HubSpot, Shopify, Mercado Libre, Mercado Pago y Celonis.
- **A2A (Agent2Agent).** Comunicación entre agentes de distintos proveedores. Versión 1.0 estable en marzo de 2026, más de 150 organizaciones, y traslado a la misma fundación en agosto de 2026. https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year [S]
- **Agent Skills.** Carpetas con un `SKILL.md` e instrucciones o scripts que el agente carga solo cuando hacen falta: el equivalente a un procedimiento escrito para el agente. Estándar abierto desde dic-2025, donado a la fundación; la Skills API de Claude salió de beta en ago-2026. https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation [S]

**Asistentes de código agénticos como constructores de automatizaciones.** Claude Code, Codex y Cursor permiten que alguien con poca programación obtenga un script, un servicio pequeño o un flujo de n8n completo a partir de una descripción del proceso. Claude Code viene en los planes Pro (≈ 20 USD/mes) y Max (≈ 100 y 200 USD/mes) [S]. Cursor fue comprado por SpaceX (cierre el 14-ago-2026) y sus planes están cambiando; OpenAI anunció que le retira el acceso a sus modelos [S] https://techcrunch.com/2026/08/15/spacex-officially-closes-its-cursor-acquisition/. Advertencia para el curso: el código generado también necesita dueño, pruebas, secretos bien guardados y monitoreo.

**Cuándo elegir un agente.** Cuatro preguntas (criterio de Anthropic): ¿la tarea es de varios pasos y difícil de especificar?, ¿el valor justifica costo y latencia?, ¿el modelo es capaz en ese tipo de tarea?, ¿el error se detecta y se revierte? Un «no» → workflow.

## 6. Conocimiento y datos

**RAG** (generación aumentada por recuperación): se buscan los fragmentos relevantes de los documentos de la empresa y se le pasan al modelo. Sirve para preguntas sobre políticas, catálogos y manuales. No sirve para cálculos sobre datos transaccionales: para eso se consulta la base con una herramienta.

| Pieza | Opciones | Precio | Verif. |
|---|---|---|---|
| Base vectorial | **pgvector** (extensión de Postgres; en Supabase, plan Pro 25 USD/mes + cómputo) | | [S] https://supabase.com/pricing |
| | **Pinecone** serverless: Starter gratis (2 GB), Builder 20, Standard mínimo 50 USD/mes | | [S] https://www.pinecone.io/pricing/ |
| | **Qdrant** (código abierto; nube con nivel gratis de 1 GB de RAM) · **Weaviate** (Flex desde ≈ 45 USD/mes) | | [S] |
| Búsqueda empresarial | Glean, Microsoft 365 Copilot, Gemini Enterprise, conectores de Claude y ChatGPT | [NV] | — |
| «Backend» operativo | **Google Sheets**, **Airtable**, **Notion**, **Supabase**, **Baserow** y **NocoDB** (servidor propio), **n8n data tables**, **Zapier Tables** (2.500 registros gratis; 100.000 en Professional [V]) | Airtable y Notion por asiento [NV] | — |

**Cuándo elegir.** Empieza con una hoja de cálculo o una tabla nativa. Pasa a Postgres/Supabase cuando haya concurrencia, relaciones o más de unas decenas de miles de filas. Con contextos de 1 M de tokens, muchos casos pequeños ya no necesitan base vectorial: se pasa el documento entero.

## 7. Procesamiento de documentos (IDP / OCR con LLM)

| Opción | Precio por 1.000 páginas | Verif. |
|---|---|---|
| **AWS Textract** | Texto 1,50 USD; tablas +15; formularios +50; facturas (Analyze Expense) ≈ 10 | [S] https://aws.amazon.com/textract/pricing/ |
| **Google Document AI** | OCR 1,50 (0,60 sobre 5 M/mes); Form Parser 30; Layout Parser 10 | [S] https://cloud.google.com/document-ai/pricing |
| **Azure Document Intelligence** | Read ≈ 1,50; extracción a medida ≈ 30 | [S] https://azure.microsoft.com/pricing/details/ai-document-intelligence/ |
| **Mistral OCR** | OCR 4.1: 4 USD; OCR 3: 2 USD; lotes a mitad de precio | [S] https://mistral.ai/pricing/api/ |
| **LlamaParse** | 1.000 créditos = 1,25 USD; de 1 a 45 créditos por página según el modo; 10.000 créditos gratis al mes | [S] https://developers.llamaindex.ai/llamaparse/general/pricing/ |
| **Unstructured** | [NV] | — |
| **Modelo multimodal directo** | PDF de hasta 600 páginas o 32 MB por petición en Claude; se paga por token | [V] documentación de Claude |

**Cuándo elegir.** Formularios fijos y alto volumen → servicio clásico. Documentos variados (facturas de muchos proveedores, RUT, contratos) → modelo multimodal con salida estructurada y validación (sumas, NIT, fechas). Siempre: revisión humana por muestreo y de los casos que fallen la validación.

## 8. Canales conversacionales y voz

**WhatsApp Business Platform (Cloud API)** — leído hoy en la documentación de Meta [V]: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing

- Desde el 1-jul-2025 se cobra **por mensaje entregado** (ya no por conversación), según categoría y país del destinatario. Los mensajes del usuario a la empresa no se cobran.
- **Cinco categorías:** plantillas de *marketing*, *utilidad* y *autenticación*; mensajes de *servicio* (no plantilla, dentro de la ventana de 24 h) y, desde el 1-jul-2026, **Meta Business Agent** (2 USD por millón de tokens, ≈ 4–5 centavos por mensaje).
- **Cambio del 1-oct-2026:** los mensajes de servicio y las plantillas de utilidad dentro de la ventana **dejaron de ser gratis**. Hay un nivel gratuito de **1.000 mensajes de servicio al mes por número**.
- Sigue gratis la ventana de punto de entrada: 7 días si el usuario llega por un anuncio de clic a WhatsApp.
- Descuentos por volumen solo en utilidad y autenticación. Colombia es mercado propio en la tarifa y se puede facturar en COP desde el 1-abr-2026. **Tarifa exacta para Colombia: [NV]**, está en la tarjeta de tarifas enlazada en esa página.

**Agentes de voz.** ElevenLabs Agents ≈ 0,08 USD/min más el LLM; Vapi 0,05 USD/min de plataforma más telefonía, voz, transcripción y modelo; Retell 0,07–0,31 USD/min [S] https://www.stork.ai/blog/best-ai-voice-agent-platforms-2026. OpenAI: gpt-realtime-2.1 a 32 / 64 USD por millón de tokens de audio y GPT-Live a 0,05 USD por minuto activo [V].

**Soporte con IA.** Fin (antes Intercom, ahora de Salesforce): 0,99 USD por resultado, máximo uno por conversación [S] https://www.intercom.com/pricing. Zendesk: resolución automatizada ≈ 1,50–2,00 USD [S] https://zendesk.com/newsroom/articles/zendesk-outcome-based-pricing.

**Cuándo elegir.** WhatsApp para notificaciones transaccionales y atención en Colombia; calcula el costo por categoría de mensaje. Voz solo si el canal telefónico ya existe y el guion es acotado. Pago por resolución cuando el volumen de tickets es alto y repetitivo.

## 9. Orquestación, BPM y apps internas

| Tipo | Productos | Precio | Verif. |
|---|---|---|---|
| BPMN / procesos de negocio | **Camunda 8** (gratis y Enterprise a medida; orquestación agéntica) · Pega y Appian (mención) | Cotización | [S] https://camunda.com/pricing/ |
| Ejecución durable (código) | **Temporal Cloud**: 50 USD por millón de acciones, sin mínimo · **Inngest** (Hobby gratis; Pro 50–75 USD/mes) · **Trigger.dev** (gratis, 10 y 50 USD/mes + uso) | | [S] https://temporal.io/pricing · https://trigger.dev/pricing |
| Apps internas low-code | **Retool** (apps por asiento, workflows por ejecución, agentes por hora) · Appsmith y Budibase (código abierto) | [S] / [NV] | https://retool.com/pricing |
| «Vibe coding» | **Lovable** ≈ 25 USD/mes · **Bolt.new** ≈ 20–25 · **v0** ≈ 20 · **Replit** Core ≈ 20 | | [S] https://tech-insider.org/replit-vs-lovable-vs-bolt-new-2026/ |

**Cuándo elegir.** Proceso que dura días, con esperas, aprobaciones y compensaciones → BPM o ejecución durable. Pantalla para que una persona revise, apruebe o corrija → app interna. El vibe coding acelera prototipos; para producción exige revisión de seguridad y de permisos sobre los datos.

## 10. Process mining, task mining y documentación automática

| Herramienta | Para qué | Precio | Verif. |
|---|---|---|---|
| **Celonis** | Reconstruir el proceso real desde los registros del ERP; ya ofrece agentes (AgentC) y servidor MCP | Venta consultiva | [S] https://www.celonis.com/news/press/ |
| **Microsoft Power Automate Process Mining** | 50 MB incluidos en Premium; complemento de 5.000 USD por inquilino al mes (100 GB) | | [V] página de precios de Power Automate |
| **UiPath Process Mining / Task Mining** | Parte de Maestro | [NV] | https://www.uipath.com/product/maestro/process-intelligence |
| **Apromore** | Comprada por Salesforce | [NV] | https://eng.unimelb.edu.au/ingenium/university-spin-out-apromore-acquired-by-tech-giant-salesforce |
| **Scribe, Tango** | Graban clics y generan el paso a paso con capturas | ≈ 13–25 USD por asiento al mes | [S] https://dubble.so/compare/tango-pricing |
| **Loom (Atlassian)** | Video con transcripción y resumen | Business 18 y Business + AI 24 USD por asiento | [S] |

**Para una pyme**, el process mining formal suele ser excesivo. Lo práctico: grabar la tarea con Scribe, Tango o Loom, transcribir la entrevista y pedirle a un modelo que arme el mapa y la lista de excepciones.

## 11. Integración: conceptos y cómo evaluar si un SaaS es «integrable»

**Conceptos mínimos.** API REST (pedir y enviar datos por HTTP), **webhook** (el sistema avisa cuando algo pasa), OAuth 2.0 frente a llave de API, límites de tasa, paginación, idempotencia (repetir no duplica), colas y reintentos.

| Necesidad | Herramientas | Precio | Verif. |
|---|---|---|---|
| Llevar datos a una bodega (ETL/ELT) | **Airbyte** (código abierto; nube desde ≈ 20 USD/mes) · **Fivetran** (por filas activas; 500.000 gratis) | | [S] https://skyvia.com/blog/airbyte-pricing/ |
| Devolver datos a las apps (reverse ETL) | **Hightouch** (por sincronización activa) | Contrato | [S] |
| Integraciones dentro de tu producto, o herramientas para agentes | **Merge** (API unificada) · **Nango** (desde ≈ 50 USD/mes) · **Composio** (Pro ≈ 29 USD/mes por 50.000 llamadas; precios en cambio) | | [S] https://composio.dev/pricing · https://nango.dev/pricing |

**Lista de verificación «¿es integrable?» (para la matriz del curso)**

1. ¿Tiene **API pública documentada** sin pasar por ventas?
2. ¿Qué **plan** la habilita? (Odoo solo en planes Custom; Kommo gestiona webhooks por API desde Advanced; Siigo exige ciertos planes de Siigo Nube.)
3. ¿Emite **webhooks** de los eventos que importan, con firma verificable?
4. ¿Autenticación estándar (OAuth 2.0 o llave por usuario) y permisos por alcance?
5. ¿**Límites de tasa** publicados y entorno de pruebas?
6. ¿Conector nativo en n8n, Make o Zapier? ¿Servidor **MCP** oficial?
7. ¿Permite escribir, o solo leer? ¿Exporta e importa en bloque?
8. Si todo falla: ¿exporta CSV/Excel programado o envía correos que se puedan leer?

## 12. Observabilidad, evaluaciones y seguridad

| Necesidad | Herramientas | Dato | Verif. |
|---|---|---|---|
| Trazas y costos de LLM | **Langfuse** (MIT; alojable; comprada por ClickHouse el 16-ene-2026; nube gratis hasta 50.000 unidades/mes) · **LangSmith** (gratis 5.000 trazas; Plus 39 USD/asiento) · **Braintrust** (Team ≈ 249 USD/mes) | | [S] https://langfuse.com/compare · https://www.langchain.com/pricing |
| Evaluaciones | Conjunto de casos reales con respuesta esperada, que se corre en cada cambio. n8n incluye evaluaciones por métricas [V]; OpenAI retira su producto Evals [V] | | — |
| Guardrails | Validar esquema, límites de monto, listas permitidas, enmascarar datos personales, detectar inyección de instrucciones | | — |
| Secretos | Bóveda de credenciales de la plataforma o gestor externo; nunca en el prompt ni en el código | Braintrust reportó en mayo de 2026 un acceso no autorizado que obligó a rotar llaves [S] | https://dev.to/bean_bean/braintrust-vs-langsmith-is-249mo-worth-it-the-may-2026-math-2i2a |
| Humano en el circuito | Aprobación antes de pagar, enviar, borrar o publicar; registro de quién aprobó | | — |

Datos sensibles: revisar retención y residencia. Ejemplos verificados hoy: n8n Cloud guarda en la UE [V]; Claude Fable 5.2 exige 30 días de retención (documentación de Anthropic); OpenAI cobra 10 % más por procesamiento regional [V].

## 13. Contexto Colombia y Latinoamérica: ¿se deja integrar?

| Sistema | API / integración | Verif. | Fuente |
|---|---|---|---|
| **Siigo** (Nube) | API con Partner-ID, usuario y llave de acceso; cubre ventas, clientes, productos, contabilidad. Webhooks: [NV] | [S] | https://siigoapi.docs.apiary.io/ · https://www.siigo.com/blog/siigo-api/ |
| **Alegra** | API REST (`api.alegra.com/api/v1`, correo + token), suscripciones de webhooks, facturación electrónica | [S] | https://developer.alegra.com |
| **World Office** | Sin documentación pública de API encontrada | [NV] | https://www.apideck.com/accounting-software/world-office |
| **Helisa** | Módulo «Conekta» de web services; sin portal público | [S] | https://helisa.com/descargas/Brochure.pdf |
| **Odoo** | API externa JSON-2 (`/json/2`, llave bearer) desde la v19; solo en planes Custom; la API RPC anterior queda obsoleta | [S] | https://www.odoo.com/documentation/19.0/developer/reference/external_api.html |
| **SAP Business One** | Service Layer: REST con OData v3/v4 | [S] | https://help.sap.com/doc/fc2f5477516c404c8bf9ad1315a17238/10.0/en-US/Working_with_SAP_Business_One_Service_Layer.pdf |
| **Shopify** | API Admin GraphQL, webhooks, Flow; servidores MCP (Storefront, Catalog, Customer Accounts) y protocolo UCP | [S] | https://www.shopify.dev/docs/agents |
| **Tiendanube** | REST + OAuth 2, webhooks con firma HMAC (carga mínima: luego se consulta la API) | [S] | https://tiendanube.github.io/api-documentation/resources/webhook |
| **VTEX** | API pública | [NV] | — |
| **Mercado Libre** | API + servidor MCP oficial (`mcp.mercadolibre.com/mcp`, OAuth) | [S] | https://developers.mercadolibre.com.ar/es_ar/mcp-server |
| **Mercado Pago** | API, webhooks con clave secreta, servidor MCP oficial | [S] | https://www.mercadopago.com.co/developers/es/docs/online-payments |
| **Wompi** | API y eventos por webhook, incluidos los de dispersión Bre-B | [S] | https://docs.wompi.co/en/docs/colombia/eventos/ |
| **PayU Latam** | API de pagos por país | [S] | https://developers-payu-latam.github.io/latam/en/docs/integrations/api-integration.html |
| **Bold** | Botón y links de pago, plugins (Shopify, WooCommerce, Tiendanube); portal de desarrolladores no leído | [NV] | https://wordpress.org/plugins/bold-pagos-en-linea/ |
| **HubSpot** | API, webhooks, servidor MCP remoto en GA (13-abr-2026) | [S] | https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available |
| **Kommo** | API v4, OAuth 2.0, webhooks (por API desde el plan Advanced) | [S] | https://developers.kommo.com/docs/webhooks-general |
| **Bitrix24** | REST + webhooks entrantes; MCP propio en despliegue gradual | [S] | https://helpdesk.bitrix24.com/open/25846367/ |
| **Zoho** | API por producto | [NV] | — |
| **DIAN (factura electrónica)** | No se integra «con la DIAN» directamente: se integra con el software contable o el proveedor tecnológico. Marco: Resolución 000165 de 2023, compilada en la Resolución Única 000227 de 2025; documento equivalente POS electrónico ya exigible | [S] | https://siemprealdia.co/colombia/impuestos/sistema-de-facturacion-electronica-en-colombia/ |
| **Coordinadora** | Portal de desarrolladores con OAuth; públicamente solo se vio la API de nacionalización. Guías nacionales: [NV] | [S] | https://developers.coordinadora.com/api/186 |
| **Servientrega** | Sin documentación pública encontrada; se usa vía agregadores o AfterShip | [NV] | https://www.aftership.com/carriers/servientrega/api |
| **Envía (Colvanes, envia.co)** | [NV]. **No confundir con Envia.com** | — | — |
| **Envia.com** | API pública: cotizar, generar guía, recoger, cancelar; incluye Coordinadora, Servientrega y TCC | [S] | https://docs.envia.com/docs/supported-carriers |
| **Mipaquete** | API con sandbox (se vio un SDK de terceros) y app de Shopify | [S] | https://packagist.org/packages/saulmoralespa/mipaquete-api-php |
| **Skydropx** | API Pro con OAuth 2 para México y Colombia | [S] | https://apps.shopify.com/skydropx |

**Lectura para el curso.** En Colombia el cuello de botella habitual es la contabilidad y la logística: e-commerce, pagos y CRM tienen buenas API; los contables de escritorio y las transportadoras directas exigen convenio, agregador o, en el peor caso, RPA.

## 14. Tabla comparativa: problema → tecnología recomendada

| Problema detectado al mapear | Primera opción | Alternativa | Evitar |
|---|---|---|---|
| Copiar datos entre dos SaaS con API | Workflow (n8n, Make, Zapier) | Integración nativa | RPA |
| Avisar o actualizar cuando ocurre un evento | Webhook → workflow | Consulta periódica | Revisión manual |
| Sistema sin API (portal, escritorio) | Exportación programada; si no, RPA | Agente de navegador con aprobación | Agente sin supervisión en pasos irreversibles |
| Clasificar o enrutar correos, tickets, mensajes | Paso de LLM económico con salida estructurada | Reglas, si son pocas categorías | Agente autónomo |
| Extraer datos de facturas y documentos | Modelo multimodal + validación | Textract, Document AI, Mistral OCR | Digitación |
| Responder preguntas con documentos internos | RAG, o documento completo en contexto | Búsqueda empresarial | Modelo sin fuentes |
| Atención por WhatsApp | Cloud API + workflow + LLM, con traspaso a humano | Fin, Zendesk, Kommo | Número personal y respuestas manuales |
| Tarea abierta de varios pasos (investigar, conciliar casos raros) | Agente con herramientas por MCP y aprobación | Workflow con ramas | Agente sin trazas ni límites |
| Proceso de días con aprobaciones | BPM o ejecución durable (Camunda, Temporal, Inngest) | Workflow con esperas + tabla de estado | Cadena de correos |
| Revisión o corrección humana | App interna (Retool, Appsmith) o formulario | Hoja de cálculo compartida | Editar la base directamente |
| Reportes que cruzan sistemas | ETL a bodega (Airbyte, Fivetran) + BI | Hoja alimentada por workflow | Copiar y pegar mensual |
| No sabemos cómo es el proceso real | Entrevista + grabación (Scribe, Tango, Loom) | Process mining, si hay ERP y volumen | Automatizar sin mapear |
| Lógica muy propia que ninguna plataforma cubre | Código a medida con asistente agéntico | Nodo de código dentro del workflow | Encadenar 40 módulos visuales |

## 15. Guía de selección

| Criterio | Si es bajo | Si es alto |
|---|---|---|
| **Volumen** (corridas al mes) | Cualquier plataforma; prioriza facilidad | Cobro por ejecución (n8n), servidor propio o código; cuidado con el cobro por paso |
| **Complejidad de la lógica** | Zapier, Make | n8n con código, ejecución durable o BPM |
| **Variabilidad de la entrada** | Reglas | LLM; agente solo si la ruta también varía |
| **Presupuesto** | n8n Community, Activepieces, Pabbly, modelos económicos, lotes | Plataformas empresariales (Workato, UiPath, Celonis) |
| **Capacidad técnica del equipo** | Zapier, Power Automate, agentes no-code | n8n self-hosted, SDK de agentes, Temporal |
| **Datos sensibles** | SaaS en la nube | Servidor propio, residencia de datos, retención mínima, enmascarar antes del modelo |
| **Riesgo de dependencia** | Aceptable en pilotos | Formatos abiertos (MCP, BPMN, SQL), exportar flujos, separar la lógica de negocio de la plataforma |
| **Costo del error** | Automatiza de punta a punta | Aprobación humana, límites de monto, registro de auditoría |

**Escalera de decisión recomendada:** 1) eliminar o simplificar el paso; 2) función nativa del sistema; 3) workflow con API; 4) paso de IA acotado; 5) agente supervisado; 6) RPA o uso de computador. Se sube un peldaño solo cuando el anterior no alcanza.

## 16. Tendencias 2025–2026 (con fuente)

1. **De «flujos con IA» a «agentes con flujos».** n8n, Zapier, Make, UiPath y Camunda reorganizaron el producto alrededor de agentes. Gartner prevé que el 40 % de las aplicaciones empresariales tendrá agentes de tarea a finales de 2026 (menos del 5 % en 2025). https://www.gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025
2. **Realismo.** Gartner estima que más del 40 % de los proyectos de IA agéntica se cancelará antes de terminar 2027 por costos, valor poco claro o controles débiles, y advierte sobre el «agent washing». https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027. McKinsey (encuesta de may–jun 2026): cerca de dos de cada diez organizaciones escalan agentes; 40 % entre las de más de 1.000 M USD. https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai [S]
3. **MCP como conector universal**, bajo gobierno neutral junto con A2A y Agent Skills. Efecto práctico: «¿tiene servidor MCP?» ya es una pregunta de evaluación de proveedores.
4. **Uso de computador en disponibilidad general** (Anthropic en ago-2026, Microsoft en may-2026, OpenAI en beta): la frontera entre RPA y agente se borra.
5. **Constructores nativos de IA y vibe coding:** se describe el flujo y la herramienta lo arma (asistente de n8n, Copilot de Zapier, Lovable, Claude Code). Baja la barrera de construir; sube la importancia de mapear bien y de gobernar.
6. **Cobro por resultado y por consumo:** resoluciones (Fin, Zendesk), acciones (Agentforce), créditos (Make, Copilot Studio), actividades (Zapier Agents). El presupuesto se vuelve variable.
7. **Modelos más baratos en la gama baja** (0,10 USD por millón de tokens de entrada en Anthropic y OpenAI) y más caros en la alta; Google duplica precios de Gemini 4 el 1-dic-2026.
8. **Consolidación e inestabilidad de proveedores:** Workday–Pipedream, Salesforce–Fin y Apromore, ClickHouse–Langfuse, SpaceX–Cursor, y el retiro de Agent Builder de OpenAI a 13 meses de su lanzamiento. Lección para el curso: documentar el proceso de forma independiente de la herramienta.
9. **WhatsApp se encarece para la atención:** desde oct-2026 los mensajes de servicio se cobran pasado el nivel gratuito, y Meta ofrece su propio agente con tarifa por token.

## 17. Pendientes de verificación antes de publicar el curso

- Precios exactos de Make por plan y tarifa de WhatsApp para Colombia (ambos en la página oficial, no legibles por texto).
- Precios de Activepieces Cloud, Pipedream, UiPath, Automation Anywhere, Unstructured, Airtable, Notion y Codex.
- Estado de la marca Operator de OpenAI y versión vigente de Google ADK.
- API y webhooks de Siigo, World Office, Helisa, Bold, VTEX, Zoho, Servientrega, Coordinadora (guías nacionales) y Envía (Colvanes): confirmar con cada proveedor.
- Todas las cifras marcadas [S].
