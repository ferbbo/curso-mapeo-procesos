# Plan de piloto

Sirve para probar una sola automatización con casos reales sin poner en riesgo la operación, y para decidir con datos si se amplía, se ajusta o se detiene. Se usa en el paso 8 (Diseñar y pilotar), antes de construir.

## Identificación

- **Automatización:** (id y nombre de la ficha de automatización)
- **Dueño:** (quien responde por ella y maneja el interruptor)
- **Equipo del piloto:** (incluye a quien hace hoy el trabajo y al menos a una persona que dude)
- **Fechas:** (inicio y fin previstos)

## Alcance

- **Qué entra:** (una sola oportunidad; qué casos, canales o productos)
- **Qué no entra:**

## Línea base

| Métrica | Valor actual | Fuente | Confianza |
|---|---|---|---|
| (tiempo por caso, espera, % de error, horas al mes) |  | (registro / observación / conteo) | (alta / media / baja) |
|  |  |  |  |

## Criterios de éxito

<!-- Se firman antes de construir. Cada uno con un umbral atado a la línea base y al riesgo, no copiado de otro proyecto. -->

| Criterio | Tipo | Umbral | Cómo se mide |
|---|---|---|---|
| (qué debe mejorar) | (cuantitativo / cualitativo) | (valor frente a la línea base) | (de dónde sale el dato) |
|  |  |  |  |

## Criterios de parada

| Qué resultado apaga el piloto | Umbral | Quién lo detecta | Qué se hace |
|---|---|---|---|
| (efecto que no se tolera) | (una sola vez / porcentaje / días seguidos) | (rol o alerta) | (apagar el interruptor y volver al proceso manual) |
|  |  |  |  |

## Modo sombra

- **Qué registra la automatización:** (la acción que habría ejecutado, sin ejecutarla)
- **Contra qué se compara:** (la decisión o el resultado de la persona, campo a campo)
- **Cómo se clasifica cada diferencia:** (error de la automatización / error humano / dato faltante)
- **Controles:** (sin credenciales de escritura, registro aparte, interruptor independiente)
- **Duración:** (hasta haber visto las variantes conocidas del proceso; indica cuáles)
- **Condición para salir de la sombra:**

## Despliegue gradual

| Etapa | Qué se hace | Condición para pasar a la siguiente |
|---|---|---|
| 1. Verificaciones estáticas | (configuración, permisos y equivalencias, sin ejecutar nada) |  |
| 2. Repetición sin conexión | (casos históricos, sin tocar sistemas reales) |  |
| 3. Sombra | (casos reales en paralelo, sin efectos) |  |
| 4. Canario con reversión | (porción acotada con efectos reales; indica cuál) |  |
| 5. Expansión | (subir el volumen por tramos) |  |

## Reversión

- **Cómo se apaga:** (qué control, quién lo usa)
- **Cómo sigue el trabajo mientras tanto:** (el procedimiento manual sigue escrito y vigente)
- **Cómo se corrige un efecto ya producido:** (confirmado con quien opera, antes del canario)

## Tiempo liberado

- **Horas que se esperan liberar y a quién:**
- **A qué se destinarán:** (lo decide el patrocinador, antes del piloto)

## Traspaso

- [ ] Guía de operación escrita con quien la va a operar
- [ ] Registro de casos límite
- [ ] Rutas de escalamiento
- [ ] Sesión de capacitación
- [ ] Fila en el inventario de automatizaciones, con dueño y fecha de revisión

## Informe del piloto

<!-- Se llena al terminar. -->

| Métrica | Línea base | Resultado | Cumple |
|---|---|---|---|
|  |  |  | (sí / no) |

- **Casos límite encontrados:**
- **Decisión:** (escalar / ajustar / detener)
- **Quién decide y fecha:**
