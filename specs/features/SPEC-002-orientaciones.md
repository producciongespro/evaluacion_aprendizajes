# SPEC-002: Catálogo de orientaciones

## Estado

En revisión.

## Objetivo

Facilitar la consulta de documentos y enlaces sobre evaluación de los aprendizajes.

## Alcance

Incluye listado, tarjetas, metadatos básicos y apertura segura. No incluye carga administrativa, búsqueda avanzada ni edición en línea.

## Requisitos

- Satisface `FR-002`, `FR-003` y `FR-009`.
- Cada recurso debe tener identificador, título, descripción, tipo, origen y URL.
- Los recursos locales deben existir en `public/documents`.
- Los recursos externos deben usar HTTPS cuando el proveedor lo permita.
- El usuario debe poder distinguir un PDF de una página web.
- Un recurso no disponible debe comunicar su estado sin romper el resto del catálogo.

## Criterios de aceptación

- Dado el inventario aprobado, el catálogo presenta todos sus elementos una sola vez.
- Cuando se activa un PDF local, su URL responde al archivo esperado.
- Cuando se abre un recurso externo en otra pestaña, el enlace aplica las medidas de seguridad definidas.
- Todas las tarjetas tienen un nombre accesible y son operables con teclado.
- La distribución se adapta a móvil, tableta y escritorio sin pérdida de información.

## Pruebas

- Validación del modelo de datos con Vitest.
- Tarjetas, estados y nombres accesibles con React Testing Library.
- Recurso local, externo y recorrido responsive con Playwright.
- Comprobación automatizada de referencias locales.

## Definition of Done particular

- Vigencia de los 11 elementos heredados revisada.
- Archivos renombrados y mapeados sin enlaces rotos.
- Títulos y descripciones aprobados.
