# Ficha de automatización

Sirve para describir en una página cómo funcionará una automatización antes de construirla: qué hace, qué no hace, cómo falla y quién responde. Se usa en el paso 8 (Diseñar y pilotar) para la oportunidad elegida como piloto.

## Identificación

- **Id y nombre:** (O1; verbo + objeto)
- **Proceso y paso que cambia:** (id del proceso, número de paso)
- **Dueño de la automatización:** (una persona con nombre)
- **Quién ejecuta hoy el trabajo:**
- **Fecha y versión:**

## Problema

(Dolor observado, olor detectado y a quién afecta, con la cifra de la línea base.)

## Tipo de solución

- **Peldaño de la escalera:** (1 eliminar o simplificar / 2 funcionalidad nativa / 3 comprar un SaaS / 4 integración por API o workflow determinista / 5 RPA o automatización de pantalla / 6 IA como paso dentro de un workflow / 7 agente de IA acotado por un workflow / 8 software a medida)
- **Por qué no un peldaño más simple:**

## Diseño TO-BE: los ocho elementos

1. **Disparador:** (evento, horario o petición)
2. **Entradas:** (datos, formato, origen y validaciones)
3. **Reglas:** (qué decide el código, qué decide la IA y qué decide una persona)
4. **Salidas:** (qué se escribe, dónde y quién lo recibe)
5. **Excepciones:** (de negocio: dato faltante, caso fuera de política; técnicas: sistema caído, límite de tasa. Para cada una: reintento o cola de revisión)
6. **Intervención humana:** (en qué punto, con qué información y en qué plazo)
7. **Registro y observabilidad:** (bitácora por ejecución, alertas, conteo diario)
8. **Métricas de éxito:** (métrica, línea base y meta con umbral)

## Sistemas e integración

| Sistema | Qué se lee | Qué se escribe | Vía de acceso | Credencial |
|---|---|---|---|---|
| (nombre) | (datos) | (datos) | (API / webhook / exportación / pantalla; plan que la habilita) | (usuario propio de la automatización, con mínimo privilegio) |
|  |  |  |  |  |

## Rol y límites

- **Qué hace:**
- **Qué no puede hacer nunca:**
- **Idempotencia:** (qué clave evita que la misma entrada produzca el efecto dos veces)
- **Interruptor de apagado:** (quién lo maneja y qué pasa con el proceso manual)

## Si usa IA

<!-- Borra este bloque si la solución no usa modelos de lenguaje. -->

- **Qué hace el modelo:** (clasificar / extraer / resumir / redactar / decidir qué herramienta usar)
- **Nivel de autonomía:** (0 manual / 1 la IA propone y la persona ejecuta / 2 la IA ejecuta tras aprobación / 3 la IA ejecuta y la persona revisa por muestreo o excepción / 4 autónoma dentro de límites)
- **Fuentes de conocimiento:** (documentos o bases que consulta)
- **Formato de salida:** (esquema que valida el código)
- **Conjunto de evaluación:** (cuántos casos, de dónde salen, quién califica)
- **Guardrails:** (validaciones de formato, límites de monto, listas permitidas, enmascarado de datos)
- **Datos que salen a terceros:** (qué datos, a qué proveedor, en qué país, con qué retención)
- **Condición para subir de nivel de autonomía:**

## Riesgo y datos

- **Datos personales o sensibles:** (cuáles y con qué base se tratan)
- **Reversibilidad:** (cómo se deshace un error y cuánto cuesta)
- **Regulación o política aplicable:**
- **Qué exige aprobación humana:** (pagar, enviar, borrar, publicar)

## Caso de negocio

| Concepto | Valor | Fuente o supuesto |
|---|---|---|
| Horas al mes en juego (base + retrabajo + revisión) |  |  |
| % automatizable |  | (supuesto; no asumir 100) |
| Costo por hora |  |  |
| Beneficio mensual |  | (horas × % × costo por hora) |
| Costo de construcción |  |  |
| Costo mensual de operación |  | (licencias, consumo, mantenimiento, monitoreo) |
| Payback en meses |  | (construcción ÷ (beneficio mensual − costo mensual)) |
| ROI del año 1 |  | ((12 × beneficio − costo del año 1) ÷ costo del año 1) |
| Confianza de la estimación |  | (alta / media / baja) |

## Operación

- **Alertas:** (qué se avisa, a quién y por dónde)
- **Guía de operación:** (dónde está)
- **Registro de casos límite:** (dónde está)
- **Fecha de la próxima revisión:**

## Decisión

- **Puntaje y cuadrante:**
- **Decisión:** (pilotar / esperar / no hacer)
- **Responsable y fecha:**
