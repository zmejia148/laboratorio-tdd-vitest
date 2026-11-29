
# Reflexiones críticas del laboratorio TDD

## Fase A. Preparación y diseño

### ¿Qué requisito se aclaró al escribir una prueba?

Durante el diseño de los casos de prueba,identifiqué que el requisito relacionado con las cantidades positivas necesitaba mayor precisión.
No era suficiente establecer que una cantidad debía ser mayor que cero, ya que también era necesario determinar si se aceptarían valores decimales o no numéricos.
Por esta razón, establecí que las cantidades debían ser números enteros positivos.
También comprendí la importancia de definir los límites del descuento, incluyendo los valores de 0 % y 100 %.
Esta experiencia me permitió reconocer que diseñar pruebas antes de programar ayuda a identificar ambigüedades y establecer criterios de aceptación verificables.

## Fase B. Desarrollo dirigido por pruebas

### ¿Qué decisión cambió después de observar un fallo?

Durante el cuarto ciclo TDD, observé que el carrito permitía entradas inválidas sin generar excepciones.
De los 24 casos ejecutados, 13 aprobaron y 11 fallaron durante la etapa RED.
Estos resultados evidenciaron la necesidad de incorporar validaciones explícitas para precios, cantidades y descuentos.
Decidí diferenciar los errores de tipo mediante TypeError y los valores fuera de los límites mediante RangeError.
Posteriormente, centralicé las validaciones en métodos privados para evitar duplicación de código.
Después de implementar las correcciones y realizar la refactorización, las 24 pruebas aprobaron correctamente. 
Comprendí que una prueba fallida no representa necesariamente un fracaso, sino una oportunidad para identificar comportamientos pendientes y orientar las decisiones de implementación.

## Fase C. Cobertura e integración continua

### ¿Qué limitaciones tiene la cobertura y qué mejora priorizaría?

La cobertura inicial alcanzó el 96.96% en sentencias y líneas, el 94.73% en ramas y el 100 % en funciones. El análisis permitió identificar escenarios no evaluados relacionados con cantidades no numéricas y valores no finitos. Incorporé seis pruebas adicionales, alcanzando un total de 30 casos y una cobertura del 100 % en los cuatro indicadores.
Sin embargo, comprendí que alcanzar el 100 % de cobertura no significa que el software esté libre de defectos. La cobertura indica qué partes del código fueron ejecutadas, pero no garantiza que todas las combinaciones de datos y reglas de negocio sean correctas.
Como mejora prioritaria, protegería el estado interno del carrito mediante copias defensivas, debido a que las referencias externas podrían permitir modificaciones sin ejecutar las
validaciones correspondientes.
También incorporaría pruebas de mutación para evaluar la capacidad de las pruebas existentes de detectar defectos. Finalmente, GitHub Actions me permitió comprobar que las pruebas pueden reproducirse en un entorno independiente, fortaleciendo la confianza en los resultados del laboratorio.

## Reflexión general

La aplicación de TDD cambió mi manera de abordar el desarrollo de software. Comprendí que las pruebas no deben considerarse únicamente como una actividad posterior a la implementación, sino como una herramienta que orienta el diseño y permite mejorar continuamente el código. El registro de evidencias y commits también permitió mantener la razabilidad del proceso y demostrar los resultados obtenidos en cada etapa.
