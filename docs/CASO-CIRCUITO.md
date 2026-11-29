# Caso Circuito (empresa ficticia)

Caso que recorre todo el curso. **Circuito no existe**: es una tienda en línea inventada para practicar. Todas sus cifras son ilustrativas y están pensadas para que las cuentas cierren; no son datos de mercado. Cuando un módulo use estas cifras debe decir «caso Circuito» o «ejemplo ilustrativo».

## La empresa

Tienda en línea de accesorios y electrónica de consumo. Opera desde Medellín y despacha a toda Colombia. Ocho personas:

| Persona | Rol | Papel en el diagnóstico |
|---|---|---|
| Laura | Gerente y fundadora | Patrocinadora |
| Andrés | Líder de operaciones | Dueño del proceso «Pedido a entrega» |
| Kevin y Daniela | Auxiliares de bodega | Operadores |
| Camila y Julián | Atención al cliente y ventas por WhatsApp | Operadores |
| Sofía | Contabilidad (medio tiempo, trabaja en la tarde) | Operadora |
| Mateo | Catálogo y mercadeo | Operador |

## Sistemas

| Sistema | Para qué | Fuente de verdad de | Acceso |
|---|---|---|---|
| Shopify | Tienda en línea | Pedidos, catálogo, clientes | API y webhooks |
| Wompi | Pasarela de pagos | Estado del pago | API y eventos |
| Siigo Nube | Contabilidad y factura electrónica | Facturas, cartera | API según el plan (hay que verificarlo) |
| WhatsApp Business (app en dos celulares) | Preventa, avisos y soporte | Nada: las conversaciones viven en los teléfonos | Sin API (no usan la Cloud API) |
| Google Sheets: «Pedidos del día», «Inventario bodega», «Garantías» | Pegamento entre sistemas | Nada oficial; son copias | API |
| Web de un agregador de envíos | Generar guías | Estado del envío | El agregador tiene API; hoy usan la pantalla |
| Gmail | Notificaciones de pedido | — | — |
| Portal del banco | Extractos | Movimientos bancarios | Solo pantalla y exportación |

Supuestos fijos: 1.200 pedidos al mes, 22 días hábiles (≈ 55 pedidos por día hábil), costo cargado de **20.000 COP por hora** de trabajo administrativo.

## Inventario de procesos

| ID | Proceso (verbo + objeto) | Empieza cuando… | Termina cuando… | Dueño | Volumen | Horas/mes hoy |
|---|---|---|---|---|---|---|
| P1 | Despachar un pedido (pedido a entrega) | El pedido queda pagado en Shopify | El cliente recibe el número de guía | Andrés | 1.200 pedidos/mes | 220 |
| P2 | Responder consultas de preventa por WhatsApp | Un cliente escribe | La consulta queda resuelta o se vuelve pedido | Camila | ≈ 1.320 conversaciones/mes (60 al día) × 5 min | 110 |
| P3 | Responder «¿dónde está mi pedido?» | Un cliente pregunta por su envío | El cliente recibe el estado | Camila | 400 consultas/mes × 4 min | 27 |
| P4 | Tramitar garantías y devoluciones | El cliente reporta una falla o pide devolver | El caso queda cerrado (cambio, reparación, reembolso o rechazo) | Julián | 45 casos/mes × 25 min | 19 |
| P5 | Conciliar pagos (Wompi, banco, Siigo) | Cada lunes | Las diferencias quedan explicadas | Sofía | Semanal, 3 h | 13 |
| P6 | Reabastecer inventario | Martes y viernes | La orden de compra sale al proveedor | Andrés | 2 revisiones por semana × 1,5 h | 13 |
| P7 | Publicar productos nuevos | Llega mercancía nueva | La ficha queda publicada | Mateo | 30 productos/mes × 40 min | 20 |
| P8 | Armar el reporte semanal de ventas | Cada lunes | Laura recibe el reporte | Mateo | Semanal, 2,5 h | 11 |

Total mapeado: 433 horas al mes.

## P1 en detalle: mapa AS-IS con métricas

| # | Paso | Rol | Sistema | Tiempo de proceso (min) | Espera antes del paso | % completo y correcto |
|---|---|---|---|---|---|---|
| 1 | Copiar el pedido del correo de Shopify a la hoja «Pedidos del día» | Andrés | Gmail, Sheets | 2,0 | 40 min (revisa el correo por tandas) | 97 % |
| 2 | Verificar el pago en Wompi (solo el 20 % de los pedidos, los de pago pendiente) | Andrés | Wompi | 1,0 (0,2 en promedio por pedido) | 30 min en esos casos (6 min en promedio) | 99 % |
| 3 | Digitar la factura electrónica en Siigo | Sofía | Siigo | 3,0 | 4 h (factura en la tarde) | 97 % |
| 4 | Alistar y empacar | Kevin o Daniela | Hoja «Pedidos del día» | 4,0 | 1 h | 98 % |
| 5 | Generar la guía en la web del agregador, copiando la dirección | Andrés | Agregador | 2,5 | 30 min | 94 % (6 % llega con la dirección incompleta) |
| 6 | Pegar el número de guía en Shopify y marcar el pedido como enviado | Andrés | Shopify | 1,0 | 10 min | 99 % |
| 7 | Avisar al cliente por WhatsApp con el número de guía | Camila | WhatsApp | 1,5 | 1 h | 98 % |

Cuentas:

- **Tiempo administrativo por pedido** (sin el paso físico 4): 2,0 + 0,2 + 3,0 + 2,5 + 1,0 + 1,5 = **10,2 min**. Al mes: 1.200 × 10,2 = 12.240 min = **204 h**.
- **Retrabajo:** 3 % de las facturas sale con error de digitación (36 al mes × 15 min = **9 h**); 6 % de los pedidos llega con dirección incompleta (72 al mes × 6 min de gestión = **7,2 h**), y esos pedidos esperan en promedio 5 horas más mientras el cliente responde.
- **Horas AS-IS totales de P1:** 204 + 9 + 7,2 = **220,2 h/mes** ≈ 4.404.000 COP al mes.
- **Tiempo de proceso total** (con alistamiento): 14,2 min. **Esperas:** 40 + 6 + 240 + 60 + 30 + 10 + 60 = 446 min. **Lead time:** ≈ 460 min ≈ 7,7 horas hábiles. **Razón de actividad:** 14,2 ÷ 460 ≈ 3 %.
- **% completo y correcto acumulado:** 0,97 × 0,99 × 0,97 × 0,98 × 0,94 × 0,99 × 0,98 ≈ **83 %**. Uno de cada seis pedidos sufre algún tropiezo.

Hallazgos de observación (lo que no salió en la entrevista con Laura y sí al sentarse con Andrés y Sofía):

- La hoja «Pedidos del día» existe porque la bodega no tiene usuario de Shopify.
- Sofía digita la factura mirando el correo del pedido en otra ventana (silla giratoria).
- Camila guarda en notas del celular los pedidos «a los que hay que avisarles».
- Nadie sabía cuántas direcciones llegan incompletas: el 6 % salió de contar una semana de la hoja.

## Oportunidades (hipótesis que el curso desarrolla)

| ID | Oportunidad | Proceso | Tipo de solución | Nota |
|---|---|---|---|---|
| O1 | Crear la factura en Siigo desde el pedido pagado | P1, paso 3 | Integración por API (antes: revisar si ya existe un conector y si el plan de Siigo habilita la API) | Quita la doble digitación y el 3 % de errores |
| O2 | Eliminar la hoja «Pedidos del día»: la bodega trabaja sobre los pedidos de Shopify | P1, paso 1 | Eliminar (ECRS) + funcionalidad nativa | No se automatiza la copia: se quita |
| O3 | Validar la dirección en el checkout y generar la guía por la API del agregador | P1, pasos 5 y 6 | Simplificar + integración | Ataca la causa del 6 % |
| O4 | Aviso de despacho automático | P1, paso 7 | Funcionalidad nativa (correo de Shopify); WhatsApp por Cloud API solo si se justifica el costo por mensaje | |
| O5 | Responder solo «¿dónde está mi pedido?» | P3 | Workflow con un paso de IA (clasificar la intención) y consulta determinista del estado; relevo a una persona | |
| O6 | Asistir garantías | P4 | IA como paso (extraer, clasificar según la política, redactar borrador) con aprobación humana | Autonomía nivel 2 |
| O7 | Conciliación automática | P5 | Código determinista; la IA, como mucho, explica excepciones | |
| O8 | Reporte semanal programado | P8 | Reporte nativo o workflow programado | |
| O9 | Borrador de ficha de producto desde la ficha técnica del fabricante | P7 | IA como paso con revisión humana | Nunca inventar especificaciones |
| O10 | Agente autónomo de ventas por WhatsApp | P2 | **Lista de «no hacer por ahora»** | Riesgo alto, catálogo con datos incompletos |
| O11 | Alerta de punto de reorden | P6 | Regla determinista | Semáforo de datos en amarillo: el inventario de Shopify no coincide con la hoja de bodega |
