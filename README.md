
# Laboratorio de desarrollo dirigido por pruebas (TDD)

## Carrito de compras con JavaScript, Vitest y GitHub Actions

### Información académica

- Universidad: Universidad Politécnica Salesiana.
- Carrera: Ingeniería de Software.
- Asignatura: Verificación y Validación de Software.
- Unidad: 3 - Desarrollo dirigido por pruebas.
- Estudiante: Zaida Mejía.

## 1. Descripción del proyecto

Este proyecto implementa un carrito de compras mediante JavaScript, aplicando la metodología Test-Driven Development (TDD).El desarrollo se realizó de manera incremental mediante ciclos RED-GREEN-REFACTOR, utilizando Vitest para automatizar las pruebas unitarias, V8 para medir la cobertura de código y GitHub Actions para configurar la integración continua.
El proyecto busca garantizar el cumplimiento de los requisitos funcionales en los escenarios evaluados y promover buenas prácticas de desarrollo, mantenibilidad y calidad de software.

## 2. Objetivos

### Objetivo general

Desarrollar un carrito de compras mediante la metodología TDD, aplicando pruebas automatizadas, refactorización, análisis de cobertura e integración continua.

### Objetivos específicos

- Diseñar casos de prueba antes de implementar
  las funcionalidades.
- Aplicar ciclos RED-GREEN-REFACTOR.
- Validar escenarios normales, negativos
  y de frontera.
- Identificar y corregir defectos mediante
  pruebas automatizadas.
- Evaluar la cobertura del código fuente.
- Mejorar la mantenibilidad mediante
  refactorizaciones.
- Automatizar las verificaciones mediante
  GitHub Actions.

## 3. Tecnologías utilizadas

| Tecnología | Versión o herramienta |
| Lenguaje | JavaScript (ES Modules) |
| Node.js | 22.21.0 |
| npm | 10.9.4 |
| Vitest | 5.1.1 |
| @vitest/coverage-v8 | 5.1.1 |
| Editor | Visual Studio Code |
| Control de versiones | Git |
| Integración continua | GitHub Actions |
| Entorno local | Windows |
| Entorno CI configurado | Ubuntu |

## 4. Requisitos funcionales

| ID | Requisito |
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva. |
| RF-02 | Calcular el subtotal y total del carrito. |
| RF-03 | Aplicar descuentos entre 0 y 100 %. |
| RF-04 | Actualizar cantidades y eliminar productos. |
| RF-05 | Rechazar entradas inválidas mediante errores descriptivos. |

## 5. Reglas de negocio

- El precio debe ser un número finito mayor
  o igual a cero.
- La cantidad debe ser un número entero positivo.
- El descuento debe ser un número finito
  comprendido entre 0 y 100.
- El total de un carrito vacío es cero.
- Un descuento del 100 % genera un total de cero
  para importes finitos.
- No se permite actualizar ni eliminar un
  producto inexistente.
- Las entradas no numéricas o no finitas
  generan TypeError.
- Los valores fuera de los límites establecidos
  generan RangeError.
- Las validaciones se realizan antes de modificar
  el estado del carrito.

## 6. Estructura del proyecto

    laboratorio-tdd-vitest/
    |
    |-- .github/
    |   |-- workflows/
    |       |-- pruebas.yml
    |
    |-- docs/
    |   |-- matriz-casos.md
    |   |-- ciclos-tdd.md
    |   |-- analisis-cobertura.md
    |
    |-- evidencias/
    |   |-- ciclo1-red.txt
    |   |-- ciclo1-green.txt
    |   |-- ciclo1-refactor.txt
    |   |-- ciclo2-red.txt
    |   |-- ciclo2-green.txt
    |   |-- ciclo2-refactor.txt
    |   |-- ciclo3-red.txt
    |   |-- ciclo3-green.txt
    |   |-- ciclo3-refactor.txt
    |   |-- ciclo4-red.txt
    |   |-- ciclo4-green.txt
    |   |-- ciclo4-refactor.txt
    |   |-- cobertura-inicial.txt
    |   |-- pruebas-ampliadas.txt
    |   |-- cobertura-ampliada.txt
    |   |-- cobertura-ampliada.json
    |   |-- pruebas-finales.txt
    |   |-- cobertura-final.txt
    |   |-- cobertura-final.json
    |   |-- verificacion-umbrales.txt
    |
    |-- src/
    |   |-- carrito.js
    |
    |-- tests/
    |   |-- carrito.test.js
    |
    |-- .gitignore
    |-- package.json
    |-- package-lock.json
    |-- vitest.config.js
    |-- README.md

Las carpetas node_modules/ y coverage/ se generan automáticamente y están excluidas del control de versiones.

## 7. Instalación y ejecución

### 7.1. Requisitos previos

- Node.js 22 compatible con las dependencias.
- npm.
- Git.
- Visual Studio Code (opcional).

### 7.2. Clonar el repositorio

    git clone https://github.com/zmejia148/laboratorio-tdd-vitest.git

    cd laboratorio-tdd-vitest

### 7.3. Instalar las dependencias

    npm ci

Este comando instala las dependencias utilizando las versiones registradas en package-lock.json.

### 7.4. Ejecutar las pruebas

    npm test

### 7.5. Ejecutar las pruebas con cobertura

    npm run coverage

### 7.6. Visualizar el reporte HTML

Abrir el archivo:

    coverage/index.html

En Windows PowerShell también puede utilizarse:

    Start-Process .\coverage\index.html

## 8. Ejemplo de utilización

```javascript
import { Carrito } from './src/carrito.js';

const carrito = new Carrito();

carrito.agregarProducto({
  id: 1,
  nombre: 'Teclado',
  precio: 25,
  cantidad: 2
});

carrito.agregarProducto({
  id: 2,
  nombre: 'Mouse',
  precio: 15,
  cantidad: 2
});

console.log(carrito.calcularSubtotal());
// Resultado: 80

console.log(carrito.calcularTotal(10));
// Resultado: 72

carrito.actualizarCantidad(1, 4);

console.log(carrito.calcularTotal());
// Resultado: 130

carrito.eliminarProducto(2);

console.log(carrito.calcularTotal());
// Resultado: 100
```

## 9. Metodología TDD

El desarrollo se realizó mediante tres etapas:

- RED: escribir una prueba y comprobar
  que falla por el comportamiento pendiente.
- GREEN: implementar el código necesario
  para satisfacer la prueba.
- REFACTOR: mejorar la estructura interna
  sin alterar los comportamientos evaluados.

Se completaron cuatro ciclos TDD.

| Ciclo | Funcionalidad | RED | GREEN | REFACTOR |
| 1 | Agregar productos | 0/1 | 1/1 | 1/1 |
| 2 | Subtotal, total y descuentos | 1/7 | 7/7 | 7/7 |
| 3 | Actualizar y eliminar | 7/10 | 10/10 | 10/10 |
| 4 | Validaciones de entradas | 13/24 | 24/24 | 24/24 |

Los valores representan pruebas aprobadas respecto al total de pruebas ejecutadas. Posteriormente se incorporaron seis casos adicionales para mejorar la cobertura, alcanzando 30 pruebas automatizadas. 

Consultar la documentación completa en:

[Registro de ciclos TDD](docs/ciclos-tdd.md)

## 10. Diseño y trazabilidad de pruebas

Se diseñaron casos normales, negativos y de frontera asociados a los cinco requisitos funcionales.

| Requisito | Casos asociados |
| RF-01 | CP-01, CP-02, CP-03, CP-28, CP-30 |
| RF-02 | CP-04, CP-05, CP-06, CP-28 |
| RF-03 | CP-07, CP-08, CP-09, CP-29 |
| RF-04 | CP-10, CP-11, CP-12, CP-21, CP-22, CP-27 |
| RF-05 | CP-13 al CP-21, CP-23 al CP-27, CP-30 |

Consultar:

[Matriz de casos de prueba](docs/matriz-casos.md)

## 11. Resultados finales de pruebas

| Indicador | Resultado |
| Casos automatizados | 30 |
| Casos ejecutados | 30 |
| Casos aprobados | 30 |
| Casos fallidos | 0 |
| Tasa de aprobación | 100 % |
| Ciclos TDD completos | 4 |

## 12. Análisis de cobertura

La cobertura inicial identificó una línea no ejecutada relacionada con las validaciones. Se incorporaron seis pruebas adicionales para evaluar cantidades no numéricas, valores no finitos, casos de frontera y conservación del estado del carrito.

| Indicador | Inicial | Final | Umbral mínimo |
| Sentencias | 96.96 % | 100 % | 95 % |
| Ramas | 94.73 % | 100 % | 95 % |
| Funciones | 100 % | 100 % | 95 % |
| Líneas | 96.96 % | 100 % | 95 % |

La refactorización final mantuvo las 30 pruebas aprobadas y el 100 % de cobertura.

Consultar:

[Análisis de cobertura](docs/analisis-cobertura.md)

## 13. Arquitectura y buenas prácticas

La clase Carrito encapsula las operaciones y reglas de validación del sistema. Se utilizaron métodos privados para centralizar las validaciones y la búsqueda de productos.

Principales prácticas aplicadas:

- Encapsulamiento.
- Separación de responsabilidades.
- Principio DRY.
- Técnica Extract Method.
- Pruebas unitarias independientes.
- Pruebas de regresión.
- Control de versiones incremental.
- Trazabilidad entre requisitos y pruebas.

## 14. Integración continua

Se configuró GitHub Actions mediante el archivo:

    .github/workflows/pruebas.yml

El workflow se activa mediante los eventos:

- push.
- pull_request.

Las etapas configuradas son:

1. Obtener el código fuente.
2. Configurar Node.js 22.
3. Instalar dependencias mediante npm ci.
4. Ejecutar las pruebas automatizadas.
5. Evaluar la cobertura y los umbrales mínimos.
6. Guardar el reporte como artefacto.

Se estableció un umbral mínimo de cobertura del 95 % para sentencias, ramas, funciones y líneas. La verificación local de estos comandos se completó satisfactoriamente.


### Resultados de integración continua

La primera ejecución de GitHub Actions se completó exitosamente el 28 de noviembre de 2026.

| Indicador | Resultado |
| Ejecución | #1 |
| Rama | main |
| Commit | d9cc88e |
| Evento | push |
| Estado | Exitoso |
| Pruebas aprobadas | 30 de 30 |
| Pruebas fallidas | 0 |
| Cobertura de sentencias | 100 % |
| Cobertura de ramas | 100 % |
| Cobertura de funciones | 100 % |
| Cobertura de líneas | 100 % |
| Duración del workflow | 15 segundos |
| Duración del trabajo | 12 segundos |
| Duración con cobertura | 187 ms |
| Artefacto generado | reporte-cobertura |

Los resultados confirman que el proyecto puede ejecutarse correctamente tanto en Windows como en el entorno Ubuntu de GitHub Actions. Se presentó una advertencia relacionada con la obsolescencia del entorno Node.js 20 utilizado originalmente por las acciones de GitHub en su versión v4.

Esta advertencia no impidió la ejecución exitosa del workflow.

[Consultar ejecución de GitHub Actions](https://github.com/zmejia148/laboratorio-tdd-vitest/actions/runs/46201760151)


## 15. Evidencias

La carpeta evidencias/ contiene los resultados de las etapas RED, GREEN y REFACTOR, así como las mediciones de cobertura y verificaciones de regresión.

Evidencias principales:

- [Pruebas finales](evidencias/pruebas-finales.txt)
- [Cobertura inicial](evidencias/cobertura-inicial.txt)
- [Cobertura final](evidencias/cobertura-final.txt)
- [Resumen JSON](evidencias/cobertura-final.json)
- [Verificación de umbrales](evidencias/verificacion-umbrales.txt)

El historial de Git permite comprobar la evolución incremental del proyecto.

## 16. Limitaciones y mejoras futuras

El 100 % de cobertura no garantiza que el software esté libre de defectos.

Se identificaron las siguientes oportunidades de mejora:

- Validar nombres e identificadores.
- Definir una política para IDs duplicados.
- Proteger el estado interno mediante
  copias defensivas.
- Definir reglas de precisión y redondeo
  monetario.
- Controlar posibles desbordamientos en
  operaciones numéricas.
- Incorporar pruebas de rendimiento.
- Incorporar pruebas de integración.
- Aplicar pruebas de mutación.
- Incorporar pruebas basadas en propiedades.

## 17. Conclusiones

La aplicación de TDD permitió desarrollar las funcionalidades del carrito de manera incremental, detectando defectos desde las primeras etapas del desarrollo. Las pruebas automatizadas proporcionaron evidencia para verificar los requisitos y realizar refactorizaciones con mayor confianza. El análisis de cobertura permitió identificar escenarios pendientes y ampliar las pruebas hasta alcanzar el 100 % en los cuatro indicadores evaluados.
La integración continua configurada permitirá automatizar las verificaciones ante futuros cambios del código.

## 18. Referencias técnicas

- Vitest: https://vitest.dev/
- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- GitHub Actions: https://docs.github.com/actions

## 19. Autoría

Zaida Mejía.

Universidad Politécnica Salesiana.

Proyecto académico de la asignatura Verificación y Validación de Software.
