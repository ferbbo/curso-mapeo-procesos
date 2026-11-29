# Plan de implementación

Curso web «Del mapa al piloto»: mapear los procesos de una empresa e identificar qué automatizar con software o con inteligencia artificial.

## 1. Objetivo y criterio de terminado

Quien termine el curso debe poder:

1. Levantar y dibujar el proceso real de una empresa, haciendo las preguntas correctas.
2. Usar un método repetible (8 pasos) para pasar del mapa a una lista priorizada de automatizaciones.
3. Decidir el tipo de solución de cada paso: eliminar, función nativa, comprar, integrar, pantalla, IA como paso, agente o software a medida.
4. Conocer las tecnologías vigentes para construirlas y los criterios para elegir.

El proyecto está terminado cuando el sitio está publicado en GitHub Pages, todos los módulos pasan la validación del generador y la revisión en navegador no reporta errores a 1440 y 390 px.

## 2. Preguntas abiertas y cómo se resolvieron

| Vacío | Respuesta | Efecto en el curso |
|---|---|---|
| Dónde vive el repositorio (la sesión no podía crear repos) | El responsable creó `ferbbo/curso-mapeo-procesos`, público | Sitio en GitHub Pages desde la rama `gh-pages` |
| Contexto de uso | Ambos: empresa propia (e-commerce) y clientes | Caso Circuito de punta a punta (módulo 12) y módulo 13 sobre el diagnóstico como servicio |
| Nivel técnico | Programa | Módulos 10 y 11 con código: webhooks, idempotencia, salidas estructuradas, uso de herramientas |
| Tecnologías a profundizar | Código a medida e integraciones | El módulo 10 compara workflow visual con código propio; las plataformas no-code van como panorama |
| Idioma y tono | Español de Latinoamérica, ejemplos de Colombia (decisión por defecto) | Guía de estilo en `GUIA-DE-CONTENIDO.md` |
| Pila del sitio | Estático, sin dependencias ni framework (decisión por defecto) | `build.mjs` genera `dist/`; fuentes y Mermaid van dentro del repo |

## 3. Investigación

Cuatro investigaciones en paralelo, con fuente enlazada por afirmación y nivel de verificación. Están en `docs/investigacion/`.

| Informe | Pregunta |
|---|---|
| `01-mapeo.md` | ¿Cómo se levanta y se dibuja un proceso? |
| `02-identificacion.md` | ¿Cómo se decide qué automatizar y con qué tipo de solución? |
| `03-tecnologias.md` | ¿Con qué se construye a finales de 2026 y cómo se cobra? |
| `04-auditoria.md` | ¿Cómo hacen un diagnóstico las consultoras y las agencias? |

**El delta.** Se cruzaron cinco escuelas (gestión de procesos, Lean Six Sigma, consultoría, centros de excelencia de RPA, proveedores y agencias de IA) buscando lo que todas hacen y lo que solo una aporta. De ahí sale el método: inventario del BPM, observación y métricas de Lean, filtro «eliminar antes de automatizar», criterios puntuables de factibilidad del RPA, distinción workflow frente a agente de los proveedores de IA, y velocidad y entregables de las agencias.

## 4. Diseño del curso

Método de 8 pasos en 3 fases, con un entregable por paso (detalle en `GUIA-DE-CONTENIDO.md`).

| Bloque | Módulos |
|---|---|
| Antes de empezar | 00 El método en una página · 01 Fundamentos y por qué fallan las automatizaciones |
| Fase 1: entender | 02 Encuadrar e inventariar · 03 Entrevistas, talleres y observación · 04 Notaciones · 05 Línea base |
| Fase 2: decidir | 06 Cuestionar · 07 Clasificar (la escalera de soluciones) · 08 Priorizar |
| Fase 3: construir | 09 Diseñar, pilotar y operar · 10 Integración, workflows y pantalla · 11 Modelos, agentes y protocolos |
| Práctica | 12 Caso integrador · 13 El diagnóstico como servicio |

Cada módulo: objetivos, contenido con ejemplos del caso, diagramas, ejercicio sobre un proceso propio, cinco preguntas de comprobación y fuentes.

Herramientas en el navegador (sin servidor; los datos no salen del equipo):

- **Ficha de proceso:** pasos con tiempos, métricas, lectura automática, diagrama de carriles y exportación.
- **Escalera de soluciones:** árbol de preguntas que devuelve el tipo de solución, la autonomía recomendada y los controles.
- **Matriz de oportunidades:** puntaje, beneficio, recuperación, retorno y orden.
- **Banco de preguntas:** filtro por bloque y exportación del guion de entrevista.
- **Plantillas y prompts**, glosario, fuentes.

## 5. Arquitectura

```
src/modulos/*.html     Fragmentos de contenido con un bloque <!--meta … -->
src/paginas/*.html     Inicio, herramientas y referencia
src/data/*.json        Banco de preguntas, prompts y glosario
src/assets/            Estilos, JavaScript, fuentes y Mermaid (todo local)
plantillas/            Plantillas descargables en Markdown y CSV
docs/                  Plan, guía de contenido, caso e investigación
build.mjs              Genera dist/ y valida el contenido (sin dependencias)
scripts/revisar.mjs    Revisión en navegador con Playwright
.github/workflows/     Publica dist/ en la rama gh-pages en cada push a main
```

Decisiones:

- **Sin dependencias en el sitio.** Node solo para generar. Nada se carga de un CDN.
- **Contenido como HTML con un vocabulario cerrado de componentes**, validado al generar: clases permitidas, cinco preguntas por quiz, tipos de diagrama, enlaces internos.
- **Diagramas como código** (Mermaid), coherente con lo que el curso enseña.
- **Progreso en `localStorage`.** No hay cuentas ni servidor.
- **Accesibilidad:** foco visible, navegación por teclado, tema claro y oscuro, áreas táctiles de 44 px, `prefers-reduced-motion`, tablas con desplazamiento propio.

## 6. Fases de ejecución

| Fase | Trabajo | Estado |
|---|---|---|
| 0 | Investigación y síntesis del método | Hecho |
| 1 | Guía de contenido y caso Circuito | Hecho |
| 2 | Generador, plantilla, estilos y navegación | Hecho |
| 3 | Redacción de los 14 módulos | Hecho |
| 4 | Herramientas interactivas | Hecho |
| 5 | Plantillas, prompts, glosario y fuentes | Hecho |
| 6 | Validación: generador en modo estricto y revisión en navegador | Hecho |
| 7 | Publicación en GitHub Pages (rama `gh-pages`, flujo `publicar.yml`) | Hecho |

## 7. Verificación

```bash
node build.mjs --estricto      # falla si un módulo rompe la guía o hay enlaces internos rotos
node scripts/revisar.mjs       # errores de consola, diagramas que no se dibujan, desborde en móvil
```

## 8. Riesgos y mantenimiento

- **Caducidad.** Precios y productos se verificaron el 29 de noviembre de 2026. `fuentes.html` lista lo que quedó sin confirmar. Revisar los módulos 10 y 11 cada trimestre.
- **Caso ficticio.** Circuito y sus cifras son ilustrativos; ningún módulo los presenta como datos de mercado.
- **Asesoría legal.** El apartado de protección de datos orienta; no reemplaza a un abogado.

## 9. Siguientes pasos posibles (no incluidos)

- Un segundo caso completo de una empresa de servicios.
- Buscador dentro del sitio.
- Exportar el diagnóstico completo (ficha, matriz y fichas de automatización) en un solo documento.
- Plantillas de flujos y de código para las integraciones del caso.
