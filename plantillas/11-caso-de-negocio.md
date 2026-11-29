# Caso de negocio de una página

Sirve para que el patrocinador decida sobre una oportunidad: cuánto se gana, cuánto cuesta, en cuánto se recupera y qué se le pide. Se usa en el paso 7 (Priorizar), una página por cada una de las tres a cinco prioridades.

**Oportunidad:** (id y nombre) · **Proceso:** (id) · **Fecha:** (dd/mm/aaaa) · **Preparado por:** (nombre)

## 1. El problema

(Una frase con la cifra de la línea base: cuántas veces, cuánto tarda, cuánto falla.)

## 2. La solución y su peldaño

(Qué se propone, en qué peldaño de la escalera está y por qué no sirve uno más simple.)

## 3. El beneficio

| Concepto | Valor | Fuente |
|---|---|---|
| Tiempo base (h al mes) |  | (línea base) |
| Retrabajo (h al mes) |  | (línea base) |
| Revisión (h al mes) |  | (línea base) |
| Horas al mes en juego |  | (suma de las tres) |
| % automatizable |  | (supuesto; no asumir 100) |
| Costo por hora |  |  |
| **Beneficio mensual** |  | (horas en juego × % automatizable × costo por hora) |
| **Beneficio anual** |  | (12 × beneficio mensual) |

<!-- Si el retrabajo ya está en horas, no lo sumes otra vez como costo por error. El ingreso incremental solo entra si se puede medir. -->

## 4. El costo

| Concepto | Valor | Fuente o supuesto |
|---|---|---|
| Construcción |  | (desarrollo, pruebas, manejo de errores, alertas, capacitación) |
| Operación mensual |  | (licencias, consumo, mantenimiento, monitoreo, atención de excepciones) |
| **Costo del año 1** |  | (construcción + 12 × operación mensual) |

## 5. Recuperación y retorno

```
Neto mensual    = beneficio mensual − operación mensual
Payback (meses) = construcción ÷ neto mensual
ROI del año 1   = (beneficio anual − costo del año 1) ÷ costo del año 1
```

| Escenario | % automatizable | Neto mensual | Payback (meses) | ROI del año 1 |
|---|---|---|---|---|
| Esperado |  |  |  |  |
| Pesimista | (20 puntos menos) |  |  |  |

## 6. Supuestos y confianza del dato

- **Medido:** (qué cifras salen de registros u observación)
- **Estimado:** (qué cifras son supuestos y quién las dio)
- **Sin confirmar:** (accesos, planes, límites)
- **Beneficios no cuantificados:** (lo que mejora pero nadie ha medido)

## 7. Riesgos y controles

| Riesgo | Qué pasa si ocurre | Control |
|---|---|---|
|  |  |  |

## 8. Lo que se le pide al patrocinador

- [ ] Decisión: (aprobar el piloto / esperar / no hacer)
- [ ] Accesos y presupuesto:
- [ ] Dueño de la automatización:
- [ ] A qué se destina el tiempo liberado:
