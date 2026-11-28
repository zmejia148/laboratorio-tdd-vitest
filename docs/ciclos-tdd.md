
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
