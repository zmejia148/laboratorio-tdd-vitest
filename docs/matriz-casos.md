
# Matriz de casos de prueba
## Unidad 3 - Desarrollo dirigido por pruebas (TDD)

**Proyecto:** Laboratorio TDD con JavaScript y Vitest
**Módulo:** Carrito de compras
**Metodología:** Test-Driven Development (TDD)

## 1. Objetivo

Diseñar los casos de prueba del carrito de compras
antes de implementar sus funcionalidades, aplicando
la metodología TDD.

Se consideran escenarios normales, valores límite
y entradas inválidas para verificar el cumplimiento
de los requisitos funcionales.

## 2. Requisitos funcionales

| ID | Descripción |
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva. |
| RF-02 | Calcular subtotal y total de la compra. |
| RF-03 | Aplicar descuentos de 0 a 100 % sin generar totales negativos. |
| RF-04 | Actualizar cantidades y eliminar productos. |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango mediante errores claros. |

## 3. Matriz de casos

| ID | Requisito | Escenario | Resultado esperado | Tipo |
| CP-01 | RF-01 | Agregar producto válido | Producto almacenado correctamente | Normal |
| CP-02 | RF-01 | Agregar dos productos | Ambos productos registrados | Normal |
| CP-03 | RF-01 | Cantidad igual a 1 | Producto agregado correctamente | Límite |
| CP-04 | RF-02 | Calcular subtotal de un producto | Precio multiplicado por cantidad | Normal |
| CP-05 | RF-02 | Calcular total de varios productos | Suma de los subtotales | Normal |
| CP-06 | RF-02 | Carrito vacío | Total igual a 0 | Límite |
| CP-07 | RF-03 | Aplicar descuento del 10 % | Total reducido correctamente | Normal |
| CP-08 | RF-03 | Aplicar descuento del 0 % | Total sin modificación | Límite |
| CP-09 | RF-03 | Aplicar descuento del 100 % | Total igual a 0 | Límite |
| CP-10 | RF-04 | Actualizar cantidad | Subtotal actualizado | Normal |
| CP-11 | RF-04 | Eliminar producto existente | Producto eliminado | Normal |
| CP-12 | RF-04 | Eliminar producto inexistente | Error descriptivo | Inválido |
| CP-13 | RF-05 | Precio negativo | RangeError | Inválido |
| CP-14 | RF-05 | Cantidad igual a 0 | RangeError | Límite inválido |
| CP-15 | RF-05 | Cantidad negativa | RangeError | Inválido |
| CP-16 | RF-05 | Descuento mayor a 100 % | RangeError | Límite inválido |
| CP-17 | RF-05 | Descuento negativo | RangeError | Inválido |
| CP-18 | RF-05 | Precio no numérico | TypeError | Inválido |
| CP-19 | RF-05 | Cantidad decimal | RangeError | Inválido |
| CP-20 | RF-05 | Descuento no numérico | TypeError | Inválido |
| CP-21 | RF-04, RF-05 | Actualizar cantidad a 0 | RangeError y cantidad original conservada | Inválido |
| CP-22 | RF-04 | Actualizar producto inexistente | Error descriptivo | Inválido |
| CP-23 | RF-05 | Precio infinito | TypeError | Inválido |
| CP-24 | RF-05 | Descuento NaN | TypeError | Inválido |
| CP-25 | RF-05 | Cantidad no numérica | TypeError y carrito vacío | Inválido |
| CP-26 | RF-05 | Cantidad infinita | TypeError | Inválido |
| CP-27 | RF-04, RF-05 | Actualizar cantidad con NaN | TypeError y estado conservado | Inválido |
| CP-28 | RF-01, RF-02 | Precio igual a cero | Producto agregado y total igual a 0 | Límite |
| CP-29 | RF-03 | Descuento decimal de 12.5 % | Total igual a 175 | Normal |
| CP-30 | RF-01, RF-05 | Agregar producto inválido a carrito existente | RangeError y estado conservado | Inválido |


## 4. Técnicas de diseño

### Particiones de equivalencia

Se identifican clases de entradas válidas e
inválidas para precios, cantidades y descuentos.

Ejemplos:

- Precio válido: número mayor o igual a cero.
- Precio inválido: número negativo.
- Cantidad válida: entero positivo.
- Cantidad inválida: cero, negativo o decimal.
- Descuento válido: número entre 0 y 100.
- Descuento inválido: número fuera del intervalo.

### Análisis de valores límite

Se consideran especialmente:

- Cantidad mínima válida: 1.
- Cantidad inválida: 0.
- Descuento mínimo válido: 0 %.
- Descuento máximo válido: 100 %.
- Descuento inválido: 101 %.

### Pruebas negativas

Se diseñan pruebas que comprueban el rechazo
de entradas inválidas y la generación de
mensajes de error comprensibles.

## 5. Criterios de aceptación

- Los productos válidos pueden agregarse.
- Los subtotales y totales son correctos.
- Los descuentos respetan el rango permitido.
- Los productos pueden actualizarse y eliminarse.
- Las entradas inválidas generan errores claros.
- Las pruebas automatizadas permiten verificar
  cada comportamiento implementado.

## 6. Estado inicial

Los casos se encuentran diseñados y pendientes
de implementación.

Se ejecutarán progresivamente mediante los
ciclos RED-GREEN-REFACTOR de TDD.

Los resultados y evidencias se registrarán
durante el desarrollo.

## Resultados finales de ejecución

Los 30 casos de prueba definidos en la matriz
fueron automatizados mediante Vitest.

| Requisito | Casos de prueba asociados | Estado |
| RF-01 | CP-01, CP-02, CP-03, CP-28, CP-30 | Aprobado |
| RF-02 | CP-04, CP-05, CP-06, CP-28 | Aprobado |
| RF-03 | CP-07, CP-08, CP-09, CP-29 | Aprobado |
| RF-04 | CP-10, CP-11, CP-12, CP-21, CP-22, CP-27 | Aprobado |
| RF-05 | CP-13 al CP-21, CP-23 al CP-27, CP-30 | Aprobado |

### Resumen de ejecución

- Casos diseñados: 30.
- Casos automatizados: 30.
- Casos ejecutados: 30.
- Casos aprobados: 30.
- Casos fallidos: 0.
- Casos pendientes: 0.
- Tasa de aprobación: 100 %.

### Cobertura final

- Sentencias: 100 %.
- Ramas: 100 %.
- Funciones: 100 %.
- Líneas: 100 %.

### Evidencias de verificación

- evidencias/pruebas-finales.txt
- evidencias/cobertura-final.txt
- evidencias/cobertura-final.json

Commit de referencia: a1a7258.

Los cinco requisitos funcionales cuentan con
evidencia de pruebas aprobadas para los
escenarios definidos en la matriz.

La aprobación de las pruebas no garantiza
la ausencia de defectos en escenarios que
no hayan sido considerados.
