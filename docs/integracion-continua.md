
# Integración continua con GitHub Actions

## 1. Objetivo

Automatizar la instalación de dependencias, la ejecución de pruebas unitarias y la medición de cobertura ante cambios en el repositorio del proyecto.

## 2. Configuración

El workflow se encuentra en:

.github/workflows/pruebas.yml

Se configuraron los eventos push y pull_request para activar las verificaciones automáticas del proyecto.

El entorno utiliza Ubuntu y Node.js 22.

## 3. Etapas del workflow

1. Preparación del entorno.
2. Obtención del código fuente.
3. Configuración de Node.js.
4. Instalación de dependencias con npm ci.
5. Ejecución de pruebas con npm test.
6. Medición de cobertura con npm run coverage.
7. Almacenamiento del reporte como artefacto.
8. Finalización del trabajo.

## 4. Criterios de aceptación

- Instalación correcta de dependencias.
- Aprobación de todas las pruebas.
- Cobertura mínima del 95 % en los cuatro
  indicadores.
- Generación del reporte de cobertura.
- Finalización exitosa del workflow.

## 5. Resultados obtenidos

Fecha: 28 de noviembre de 2026.

| Indicador | Resultado |
| Ejecución | #1 |
| Commit | d9cc88e |
| Rama | main |
| Evento | push |
| Estado | Exitoso |
| Pruebas aprobadas | 30 |
| Pruebas fallidas | 0 |
| Sentencias | 100 % |
| Ramas | 100 % |
| Funciones | 100 % |
| Líneas | 100 % |
| Duración total | 15 segundos |
| Duración del trabajo | 12 segundos |
| Duración con cobertura | 187 ms |
| Artefactos generados | 1 |
| Nombre del artefacto | reporte-cobertura |
| Tamaño del artefacto | 54.9 KB |

## 6. Análisis de resultados

La integración continua permitió reproducir los resultados obtenidos en el entorno local mediante un entorno remoto independiente. Las 30 pruebas automatizadas aprobaron y se alcanzó el 100 % de cobertura en sentencias, ramas, funciones y líneas.
Los resultados superaron los umbrales mínimos establecidos en la configuración de Vitest.
La generación del artefacto de cobertura facilita la revisión de los resultados.

## 7. Advertencias y limitaciones

GitHub Actions presentó una advertencia relacionada con la obsolescencia de Node.js 20 en las acciones utilizadas con la versión v4.La advertencia no afectó los resultados
de las pruebas ni la cobertura.
Como mejora futura se recomienda actualizar las acciones a versiones compatibles con el entorno de ejecución vigente. 
Se verificó la activación mediante push.
El evento pull_request está configurado,
pero no se realizó una ejecución específica
para comprobarlo.

El 100 % de cobertura no garantiza la
ausencia de defectos.

## 8. Evidencia de ejecución

Repositorio:

https://github.com/zmejia148/laboratorio-tdd-vitest

Ejecución de GitHub Actions:

https://github.com/zmejia148/laboratorio-tdd-vitest/actions/runs/46201760151

## 9. Conclusión

La integración continua proporciona un mecanismo automatizado de verificación que facilita la detección temprana de regresiones y contribuye a mantener la calidad del software ante futuros cambios del código fuente.
