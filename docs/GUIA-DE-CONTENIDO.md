# Guía de contenido del curso

Reglas para escribir los módulos de «Del mapa al piloto». Quien escriba un módulo debe leer esta guía completa, `docs/CASO-CIRCUITO.md` y los informes de `docs/investigacion/` que le correspondan.

## 1. Para quién se escribe

Una persona que **programa** (API, JavaScript o Python) y quiere dos cosas: mapear y automatizar su propio e-commerce, y diagnosticar empresas de clientes. Sabe construir; lo que necesita es método: qué preguntar, cómo dibujar el proceso, cómo decidir qué automatizar y con qué. No hay que explicarle qué es una variable; sí qué es un SIPOC.

## 2. El método (no cambiar nombres ni orden)

«Del mapa al piloto»: 8 pasos en 3 fases.

| Fase | Paso | Verbo | Pregunta que responde | Entregable |
|---|---|---|---|---|
| Entender | 1 | Encuadrar | ¿Qué resultado busca el negocio y qué queda fuera? | Acta de alcance y plan de entrevistas |
| Entender | 2 | Inventariar | ¿Qué procesos y sistemas existen y quién es su dueño? | Inventario de procesos y de sistemas |
| Entender | 3 | Descubrir | ¿Qué pasa de verdad entre el disparador y el resultado? | Ficha de proceso y mapa AS-IS validado |
| Entender | 4 | Medir | ¿Cuántas veces, cuánto tarda, cuánto falla, cuánto cuesta? | Línea base y semáforo de datos |
| Decidir | 5 | Cuestionar | ¿Este paso debe existir? | Proceso simplificado y lista de olores |
| Decidir | 6 | Clasificar | ¿Qué tipo de solución le corresponde a cada paso? | Lista de oportunidades con su tipo de solución |
| Decidir | 7 | Priorizar | ¿Qué va primero y qué no se hace? | Matriz de oportunidades, caso de negocio y lista de «no hacer» |
| Construir | 8 | Diseñar y pilotar | ¿Cómo se construye, se prueba y se opera sin romper nada? | Ficha de automatización, informe del piloto y guía de operación |

**La escalera de soluciones** (paso 6), siempre en este orden y con estos nombres:

1. Eliminar o simplificar el paso
2. Funcionalidad nativa del software que ya se tiene
3. Comprar un SaaS (función estándar, no diferencial)
4. Integración por API o workflow determinista
5. RPA o automatización de pantalla (solo si no hay API)
6. IA como paso dentro de un workflow (clasificar, extraer, resumir, redactar)
7. Agente de IA con herramientas, acotado por un workflow
8. Software a medida

Se sube un peldaño solo cuando el anterior no alcanza.

**Niveles de autonomía:** 0 manual · 1 la IA propone y la persona ejecuta · 2 la IA ejecuta tras aprobación · 3 la IA ejecuta y la persona revisa por muestreo o excepción · 4 autónoma dentro de límites.

## 3. Mapa de módulos y nombres de archivo

Fuente: `src/modulos/<archivo>.html`. Página publicada: `modulo-<archivo>.html` (así se enlaza entre módulos).

| N.º | Archivo fuente | Título | Paso |
|---|---|---|---|
| 00 | `00-empieza-aqui` | Empieza aquí: el método en una página | — |
| 01 | `01-fundamentos` | Qué es un proceso y por qué fallan las automatizaciones | — |
| 02 | `02-encuadrar-inventariar` | Encuadrar el trabajo e inventariar procesos y sistemas | 1 y 2 |
| 03 | `03-descubrir-entrevistas` | Descubrir el proceso real: entrevistas, talleres y observación | 3 |
| 04 | `04-mapear-notaciones` | Dibujar el proceso: SIPOC, carriles, BPMN y tablas de decisión | 3 |
| 05 | `05-medir` | Medir: la línea base | 4 |
| 06 | `06-cuestionar` | Cuestionar: simplificar antes de automatizar | 5 |
| 07 | `07-clasificar` | Clasificar: qué tipo de solución necesita cada paso | 6 |
| 08 | `08-priorizar` | Priorizar: matriz, caso de negocio y hoja de ruta | 7 |
| 09 | `09-disenar-pilotar` | Diseñar, pilotar y operar | 8 |
| 10 | `10-tecnologias-integracion` | Tecnologías I: integración, workflows y pantalla | — |
| 11 | `11-tecnologias-ia` | Tecnologías II: modelos, agentes y sus protocolos | — |
| 12 | `12-caso-integrador` | Caso integrador: Circuito de punta a punta | 1 a 8 |
| 13 | `13-diagnostico-clientes` | Llevarlo a clientes: el diagnóstico como servicio | — |

Otras páginas (para enlazar): `index.html`, `herramienta-ficha.html` (ficha de proceso con métricas y diagrama), `herramienta-matriz.html` (matriz de oportunidades y ROI), `herramienta-escalera.html` (asistente de la escalera de soluciones), `banco-preguntas.html`, `plantillas.html` (plantillas y prompts), `glosario.html`, `fuentes.html`.

## 4. Formato del archivo

Fragmento HTML, **sin** `<html>`, `<head>`, `<body>`, `<h1>`, estilos en línea ni scripts. Empieza con el bloque de metadatos (JSON válido):

```html
<!--meta
{
  "titulo": "Medir: la línea base",
  "resumen": "Una frase que diga qué se aprende y para qué sirve.",
  "paso": "Paso 4: Medir",
  "duracion": "50 min",
  "objetivos": [
    "Verbo en infinitivo + resultado observable",
    "De tres a cinco objetivos"
  ]
}
-->
```

`paso` se omite en los módulos sin paso (01, 10, 11, 13). Después, el contenido: secciones `<h2>` (el sitio arma el índice con ellas; entre 5 y 9 por módulo) y subsecciones `<h3>`. No pongas `id` a los títulos: se generan solos.

### Componentes permitidos (no inventes clases nuevas)

```html
<!-- Párrafo de entrada, uno por módulo, justo al inicio -->
<p class="entrada">Dos o tres frases: el problema que este módulo resuelve.</p>

<!-- Avisos. Tipos: clave (idea que hay que retener), cuidado (error caro), ejemplo, nota -->
<aside class="aviso aviso-clave">
  <p class="aviso-titulo">Título corto</p>
  <p>Texto.</p>
</aside>

<!-- Nota adhesiva: SOLO para el entregable del paso. Una por módulo como máximo -->
<aside class="adhesivo">
  <p class="adhesivo-titulo">Entregable del paso 4</p>
  <p>Qué documento sale de aquí y cómo se ve terminado.</p>
</aside>

<!-- Tabla normal: <table> con <thead> y <tbody>. El sitio le pone el scroll horizontal -->

<!-- Diagrama Mermaid, con pie obligatorio -->
<figure>
  <pre class="mermaid">
flowchart LR
  A["Pedido pagado"] --> B["Copiar a la hoja"]
  </pre>
  <figcaption>Qué muestra el diagrama y qué hay que mirar en él.</figcaption>
</figure>

<!-- Código -->
<pre><code class="lang-js">const x = 1;</code></pre>

<!-- Lista de preguntas de entrevista -->
<ul class="preguntas">
  <li>«¿Qué pasa cuando sale mal?» <span class="para-que">Las reglas de negocio aparecen al preguntar por excepciones.</span></li>
</ul>

<!-- Contenido plegable (detalle opcional, respuesta de un ejercicio) -->
<details>
  <summary>Ver una respuesta posible</summary>
  <p>…</p>
</details>

<!-- Ejercicio: uno o dos por módulo, hacia el final -->
<section class="ejercicio">
  <h3>Aplícalo: mide un proceso tuyo</h3>
  <ol><li>Paso concreto…</li></ol>
  <p>Hazlo en la <a href="herramienta-ficha.html">ficha de proceso</a>.</p>
</section>

<!-- Autoevaluación: exactamente 5 preguntas, al final, antes de las fuentes -->
<section class="quiz">
  <h2>Comprueba lo aprendido</h2>
  <div class="q" data-correcta="b">
    <p class="q-texto">Pregunta que exige aplicar, no recordar una definición.</p>
    <ul>
      <li data-op="a">Opción</li>
      <li data-op="b">Opción</li>
      <li data-op="c">Opción</li>
    </ul>
    <p class="q-porque">Por qué esa es la respuesta y por qué las otras no.</p>
  </div>
</section>

<!-- Fuentes: al final. Solo las que el módulo usa -->
<section class="fuentes">
  <h2>Fuentes de este módulo</h2>
  <ul>
    <li><a href="https://…">Autor u organización, «Título» (año)</a>: para qué se usó.</li>
  </ul>
</section>
```

### Reglas de Mermaid (se validan al construir el sitio)

- Solo `flowchart LR`, `flowchart TD` o `sequenceDiagram`.
- Identificadores de nodo alfanuméricos sin espacios (`A1`, `pago`). **Toda etiqueta entre comillas dobles**: `A["Texto"]`, `B{"¿Pago confirmado?"}`, `A -->|"sí"| B`.
- No uses `<`, `>` sueltos, `&`, comillas dentro de las etiquetas ni `<br>`. Etiquetas cortas (menos de 40 caracteres).
- Carriles: `subgraph ops["Operaciones"] … end`, un subgrafo por rol.
- Máximo 14 nodos por diagrama. Si necesitas más, parte el diagrama.
- No pongas estilos ni colores (`style`, `classDef`): el sitio da el tema.
- Dentro de `<pre class="mermaid">` escribe el texto tal cual (`-->` es válido).

### Código

- Escapa `<`, `>` y `&` como entidades dentro de `<code>`.
- Fragmentos cortos (menos de 40 líneas) que enseñen una idea: idempotencia, verificación de firma, salida estructurada. No son aplicaciones completas.
- Nunca una llave, un token ni un dato personal real.

## 5. Estilo

- Español de Latinoamérica con ejemplos de Colombia, de «tú». Caja de frase en títulos (solo la primera palabra con mayúscula). Sin emojis. Sin mayúsculas sostenidas.
- Términos en español con el inglés entre paréntesis la primera vez: estado actual (AS-IS), estado futuro (TO-BE), carriles (swimlanes), tiempo de proceso (touch time), tiempo total (lead time), flujo de trabajo (workflow), persona en el circuito (human in the loop). Después se puede usar el término corto que la gente usa en la práctica (AS-IS, workflow, webhook, API, lead time).
- Cada sección empieza por la idea, no por el contexto. Párrafos de dos a cuatro frases. Una tabla cuando se comparan tres o más cosas por los mismos atributos; lista numerada solo para secuencias.
- Enseña con el caso: cada concepto importante lleva un ejemplo concreto, de preferencia del caso Circuito.
- Prohibido: «en el mundo actual», «es importante destacar», «cabe señalar», «en resumen», promesas de marketing, frases que no cambian nada si se borran.
- Di qué hacer el lunes: plantillas, preguntas literales, criterios con umbral.
- Extensión: entre 1.900 y 2.800 palabras de prosa por módulo (los de tecnologías, hasta 3.400), sin contar tablas, código ni quiz.

## 6. Rigor (no negociable)

- **Solo se afirman hechos que estén en los informes de `docs/investigacion/`.** Cada cifra, cita o dato de mercado lleva enlace a su fuente en el texto.
- Respeta las marcas de verificación de los informes:
  - `[NV]`, «no verificado»: **no se usa como hecho**. Se omite, o se presenta como algo que el lector debe confirmar.
  - `[B]`, `[S]`, `[V-b]`, `◐` (fuente secundaria o extracto): se atribuye («según…», «X reporta…») y se enlaza.
  - Cifras autorreportadas por proveedores o agencias: dilo («según el proveedor»).
  - `[P]`, «(propuesta)», `[S]` de síntesis: es criterio del curso; se presenta como recomendación, no como hallazgo.
- Precios y productos: siempre con «al 29 de noviembre de 2026» y enlace a la página oficial de precios. Enseña el **modelo de cobro**; la cifra es un orden de magnitud.
- Ejemplos inventados: márcalos como «ejemplo ilustrativo» o «caso Circuito». Las cifras de Circuito salen de `docs/CASO-CIRCUITO.md` y no se contradicen.
- No inventes fuentes, estudios, citas ni nombres de productos. Si los informes no alcanzan para una sección, escribe menos.
- Las cifras de fracaso de proyectos miden cosas distintas: no se promedian ni se comparan entre sí, y cada una se presenta con lo que mide.
- No menciones marcas ni empresas reales como casos, salvo las que están en los informes con su fuente.

## 7. Estructura sugerida de un módulo

1. `<p class="entrada">`.
2. Entre 5 y 8 secciones de contenido; al menos un diagrama cuando ayude a entender y al menos una tabla.
3. Una sección «Errores frecuentes» (tabla error → cómo evitarlo), si aplica.
4. El entregable del paso en un `<aside class="adhesivo">` (módulos con paso).
5. `<section class="ejercicio">`.
6. `<section class="quiz">` con 5 preguntas.
7. `<section class="fuentes">`.
