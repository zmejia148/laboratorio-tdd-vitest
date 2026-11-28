
# Análisis de cobertura de código

## 1. Objetivo

Evaluar la cobertura del código fuente del carrito
de compras mediante pruebas automatizadas,
identificar ramas no ejecutadas e incorporar
casos adicionales que fortalezcan la calidad
del software.

## 2. Herramientas utilizadas

- JavaScript.
- Node.js.
- Vitest 5.1.1.
- Proveedor de cobertura V8.
- Visual Studio Code.
- Git.

## 3. Configuración de cobertura

Se configuró el archivo vitest.config.js para
evaluar los archivos JavaScript de la carpeta src/.

Se habilitaron los reportes text, html y
json-summary para facilitar la interpretación
y conservación de los resultados.

El comando utilizado fue:

    npm run coverage

## 4. Cobertura inicial

La primera medición se realizó con 24 casos
de prueba automatizados.

| Indicador | Resultado inicial |
| Sentencias | 96.96 % |
| Ramas | 94.73 % |
| Funciones | 100 % |
| Líneas | 96.96 % |
| Pruebas aprobadas | 24 |
| Pruebas fallidas | 0 |

Duración observada: 286 ms.

Evidencia: evidencias/cobertura-inicial.txt

Commit: 99f6ec1

## 5. Análisis de ramas no cubiertas

El reporte identificó la línea 28 del archivo
carrito.js como no cubierta.

Al analizar las validaciones y los casos
existentes, se identificó la ausencia de
pruebas para cantidades no numéricas y
valores no finitos.

Aunque las pruebas existentes aprobaban,
no se habían ejecutado todos los caminos
de validación.

## 6. Ampliación de casos de prueba

Se incorporaron seis casos adicionales.

| ID | Escenario | Resultado |
| CP-25 | Cantidad no numérica | Aprobado |
| CP-26 | Cantidad infinita | Aprobado |
| CP-27 | Actualizar cantidad con NaN | Aprobado |
| CP-28 | Precio igual a cero | Aprobado |
| CP-29 | Descuento decimal válido | Aprobado |
| CP-30 | Conservar estado ante producto inválido | Aprobado |

Los casos permitieron evaluar valores de frontera,
entradas inválidas y la conservación del estado
del carrito después de operaciones rechazadas.

## 7. Comparación de resultados

| Indicador | Inicial | Ampliada | Mejora |
| Sentencias | 96.96 % | 100 % | 3.04 pp |
| Ramas | 94.73 % | 100 % | 5.27 pp |
| Funciones | 100 % | 100 % | 0 pp |
| Líneas | 96.96 % | 100 % | 3.04 pp |
| Casos de prueba | 24 | 30 | 6 casos |
| Pruebas fallidas | 0 | 0 | Sin regresiones |

La cantidad de pruebas aumentó un 25 %.

La cobertura ampliada alcanzó el 100 % en
los cuatro indicadores.

Duración observada con cobertura: 269 ms.

Evidencias:

- evidencias/pruebas-ampliadas.txt
- evidencias/cobertura-ampliada.txt
- evidencias/cobertura-ampliada.json

Commit: 10fd632


## 8. Refactorización final

Se identificó una comprobación repetida de
valores numéricos finitos en los métodos
de validación de precio, cantidad y descuento.

Se centralizó esta lógica mediante el método
privado #validarNumeroFinito(valor, campo).

La refactorización permitió reducir la duplicación
de código, mejorar la mantenibilidad y centralizar
el tratamiento de errores de tipo.

Se aplicaron las siguientes buenas prácticas:

- Principio DRY (Don't Repeat Yourself).
- Técnica Extract Method.
- Encapsulamiento mediante métodos privados.
- Reutilización de código.
- Separación de responsabilidades.

Después de la refactorización se ejecutaron
nuevamente las 30 pruebas automatizadas sin
modificar los casos de prueba existentes.

### Resultados de regresión

| Indicador | Resultado |
| Pruebas ejecutadas | 30 |
| Pruebas aprobadas | 30 |
| Pruebas fallidas | 0 |
| Tasa de aprobación | 100 % |
| Duración de pruebas | 244 ms |
| Duración con cobertura | 274 ms |

### Cobertura final

| Indicador | Antes de refactorizar | Después de refactorizar |
| Sentencias | 100 % | 100 % |
| Ramas | 100 % | 100 % |
| Funciones | 100 % | 100 % |
| Líneas | 100 % | 100 % |

Los resultados demuestran que los comportamientos
evaluados se conservaron después de modificar
la estructura interna del código.

No se identificaron regresiones en los escenarios
cubiertos por las 30 pruebas automatizadas.

### Evidencias

- evidencias/pruebas-finales.txt
- evidencias/cobertura-final.txt
- evidencias/cobertura-final.json

Commit: a1a7258

Los tiempos registrados corresponden a ejecuciones
individuales y no constituyen una evaluación
formal de rendimiento.


## 9. Limitaciones de la cobertura

Alcanzar el 100 % de cobertura no garantiza
la ausencia de defectos.

La cobertura mide la ejecución del código,
pero no garantiza que todas las combinaciones
de entradas, estados y reglas de negocio
hayan sido evaluadas.

Entre las limitaciones identificadas se
encuentran:

- Ausencia de una política para IDs duplicados.
- Falta de validaciones explícitas de nombres
  e identificadores.
- Posibilidad de modificar el estado interno
  mediante referencias externas.
- Ausencia de una política de redondeo monetario.
- Ausencia de pruebas específicas de rendimiento.
- Ausencia de pruebas de integración con otros
  componentes o servicios.

## 10. Mejoras futuras

Se recomienda:

1. Proteger el estado interno del carrito
   mediante copias defensivas.

2. Definir reglas para identificadores
   duplicados y nombres inválidos.

3. Establecer una política de precisión
   y redondeo monetario.

4. Incorporar pruebas basadas en propiedades
   y combinaciones de entradas.

5. Aplicar pruebas de mutación para evaluar
   la capacidad de detección de defectos.

6. Automatizar las pruebas y la medición de
   cobertura mediante GitHub Actions.

## 11. Conclusión

El análisis de cobertura permitió identificar
escenarios que no habían sido considerados
durante los ciclos TDD iniciales.

La ampliación de las pruebas permitió alcanzar
una cobertura estructural del 100 %, manteniendo
las 30 pruebas aprobadas.

Los resultados aportan evidencia de la calidad
del código en los escenarios evaluados, aunque
no constituyen una garantía absoluta de
ausencia de defectos.
