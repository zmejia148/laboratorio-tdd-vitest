
# Registro de ciclos TDD

## Proyecto: Carrito de compras con JavaScript y Vitest

## 1. Ciclo TDD 1: Agregar productos

### Requisito asociado

RF-01: Agregar productos con ID, nombre, precio
y cantidad positiva.

### Caso de prueba

CP-01: Agregar un producto válido.

Datos de entrada:

- ID: 1
- Nombre: Teclado
- Precio: 25
- Cantidad: 2

Resultado esperado: el producto debe almacenarse
correctamente dentro del carrito.

### Etapa RED

Se escribió la prueba antes de implementar
la funcionalidad del método agregarProducto().

La ejecución generó un AssertionError debido
a que el carrito devolvía un arreglo vacío.

- Pruebas aprobadas: 0
- Pruebas fallidas: 1
- Duración observada: 444 ms
- Evidencia: evidencias/ciclo1-red.txt
- Commit: 367dd7a

### Etapa GREEN

Se implementó el código mínimo necesario
mediante el método push(), permitiendo agregar
el producto al arreglo.

- Pruebas aprobadas: 1
- Pruebas fallidas: 0
- Duración observada: 227 ms
- Evidencia: evidencias/ciclo1-green.txt
- Commit: 716b0ac

### Etapa REFACTOR

Se sustituyó el atributo público productos
por el atributo privado #productos para
mejorar la encapsulación de la clase.

Se ejecutó nuevamente la prueba sin modificar
su resultado esperado.

- Pruebas aprobadas: 1
- Pruebas fallidas: 0
- Duración observada: 223 ms
- Evidencia: evidencias/ciclo1-refactor.txt
- Commit: c0ac1d9

### Decisión de arquitectura

Se utilizó una clase Carrito para organizar
el estado y las operaciones relacionadas con
los productos.

La encapsulación facilita el mantenimiento
y reduce el acceso directo al estado interno.

### Limitaciones identificadas

El método obtenerProductos() todavía devuelve
una referencia al arreglo interno.

Las validaciones de entradas y los demás
escenarios de RF-01 se incorporarán mediante
pruebas posteriores.

### Aprendizaje del ciclo

La escritura previa de la prueba permitió
definir el comportamiento esperado antes
de implementar la funcionalidad.

El fallo inicial orientó la implementación
mínima y la prueba automatizada permitió
verificar el comportamiento después de
la refactorización.

## 2. Ciclo TDD 2: Subtotal, total y descuentos

### Requisitos asociados

- RF-02: Calcular subtotal y total de la compra.
- RF-03: Aplicar descuentos válidos de 0 a 100 %
  sin generar totales negativos.

### Casos de prueba

| ID | Escenario | Resultado esperado |
| CP-04 | Subtotal de un producto | 50 |
| CP-05 | Total de varios productos | 80 |
| CP-06 | Carrito vacío | 0 |
| CP-07 | Descuento del 10 % | 180 |
| CP-08 | Descuento del 0 % | 200 |
| CP-09 | Descuento del 100 % | 0 |

### Etapa RED

Se incorporaron seis pruebas automatizadas antes
de implementar los métodos calcularSubtotal()
y calcularTotal().

Las nuevas pruebas fallaron porque los métodos
devolvían undefined en lugar de los valores
numéricos esperados.

La prueba CP-01 del ciclo anterior continuó
aprobando.

- Pruebas ejecutadas: 7
- Pruebas aprobadas: 1
- Pruebas fallidas: 6
- Duración observada: 333 ms
- Evidencia: evidencias/ciclo2-red.txt
- Commit: 8c2d86f

### Etapa GREEN

Se implementó el cálculo del subtotal mediante
un ciclo for que recorre los productos y acumula
el resultado de multiplicar precio por cantidad.

El método calcularTotal() reutiliza el subtotal
y aplica el porcentaje de descuento correspondiente.

- Pruebas ejecutadas: 7
- Pruebas aprobadas: 7
- Pruebas fallidas: 0
- Duración observada: 226 ms
- Evidencia: evidencias/ciclo2-green.txt
- Commit: 0118b62

### Etapa REFACTOR

Se reemplazó el ciclo for por el método reduce()
para expresar la acumulación de manera más
concisa y declarativa.

También se eliminó una variable intermedia
innecesaria en calcularTotal().

Las siete pruebas continuaron aprobando sin
modificar los resultados esperados.

- Pruebas ejecutadas: 7
- Pruebas aprobadas: 7
- Pruebas fallidas: 0
- Duración observada: 233 ms
- Evidencia: evidencias/ciclo2-refactor.txt
- Commit: 43832a2

### Decisiones de arquitectura

Se separó el cálculo del subtotal del cálculo
del total para evitar duplicación de lógica.

El descuento se definió como un parámetro
opcional cuyo valor predeterminado es 0 %.

Esta separación facilita el mantenimiento
y la incorporación posterior de validaciones.

### Limitaciones identificadas

Todavía no se validan descuentos fuera de rango,
precios negativos ni cantidades inválidas.

No se ha establecido una política de redondeo
monetario para operaciones con decimales.

Los tiempos registrados corresponden a la
ejecución de las pruebas y no constituyen
una evaluación formal de rendimiento.

### Aprendizaje del ciclo

Las pruebas permitieron definir el comportamiento
del carrito vacío y los descuentos en los límites
de 0 % y 100 %.

La automatización proporcionó evidencia de que
la refactorización mantuvo los comportamientos
verificados, reduciendo el riesgo de regresiones.
