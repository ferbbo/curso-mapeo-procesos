# Guía de operación

Sirve para que quien opera una automatización sepa qué hace, cómo se entera de que falló, qué puede resolver sin ayuda y cómo se apaga. Se usa al final del paso 8 (Diseñar y pilotar), en el traspaso, y se mantiene mientras la automatización exista.

## Ficha rápida

- **Automatización:** (id y nombre)
- **Dueño:** (nombre y contacto)
- **Suplente:** (nombre y contacto)
- **Quién la construyó:** (nombre y contacto)
- **Dónde corre:** (plataforma o servidor)
- **Credencial que usa:** (usuario propio; dónde se guarda el secreto; nunca aquí)
- **Fecha de la próxima revisión:** (cada tres a seis meses o tras un cambio grande)

## Qué hace

(Tres o cuatro frases: qué la dispara, qué lee, qué escribe y dónde.)

## Qué no hace

(Los límites: acciones que nunca ejecuta y casos que siempre pasan a una persona.)

## Cómo saber que está funcionando

| Señal | Dónde se mira | Valor normal |
|---|---|---|
| (conteo diario de casos procesados, en cola y fallidos) | (panel, hoja o correo) | (rango esperado) |
|  |  |  |

## Alertas

| Alerta | Qué significa | Quién la recibe | Qué hacer | Plazo |
|---|---|---|---|---|
| (texto de la alerta) | (causa probable) | (rol) | (primer paso) | (minutos u horas) |
|  |  |  |  |  |

## Cola de revisión

- **Dónde está:**
- **Quién la atiende y cada cuánto:**
- **Qué trae cada caso:** (qué pasó, por qué y qué hay que corregir)
- **Cómo se devuelve un caso al flujo:**

## Fallos conocidos

| Síntoma | Causa | Solución | Quién puede hacerlo |
|---|---|---|---|
| (lo que se ve) | (por qué pasa) | (pasos) | (operador / dueño / quien construyó) |
|  |  |  |  |

## Cómo apagarla

1. (Qué control se usa y dónde está.)
2. (Cómo confirmar que quedó apagada.)
3. (Cómo sigue el trabajo a mano mientras tanto: enlace al procedimiento manual.)
4. (A quién avisar.)

## Cómo volver a encenderla

1. (Qué revisar antes.)
2. (Qué hacer con los casos acumulados para no duplicar efectos.)

## Cambios que el operador puede hacer sin ayuda

(Por ejemplo: agregar una equivalencia, cambiar un destinatario de alertas. Todo lo demás pasa por quien construyó.)

-

## Registro de casos límite

| Fecha | Caso | Qué pasó | Cómo se resolvió | Cambió la automatización |
|---|---|---|---|---|
|  |  |  |  | (sí / no) |

## Registro de cambios

| Fecha | Cambio | Motivo | Quién | Probado con |
|---|---|---|---|---|
|  |  |  |  | (casos de regresión) |
