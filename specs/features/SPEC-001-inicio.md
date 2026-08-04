# SPEC-001: Inicio institucional

## Estado

En revisión.

## Objetivo

Presentar la identidad, propósito y función del Departamento de Evaluación de los Aprendizajes.

## Alcance

Incluye portada, introducción institucional, declaración destacada y accesos principales. No incluye catálogo completo ni formularios.

## Requisitos

- Satisface `FR-001`.
- La ruta `/` debe identificar claramente la institución y el propósito del sitio.
- Debe ofrecer un acceso visible a Orientaciones y Contacto.
- El contenido institucional debe proceder de una fuente de datos mantenible.

## Criterios de aceptación

- Dado que una persona visita `/`, cuando termina la carga, entonces encuentra un `h1` con el nombre del servicio.
- Dado que usa teclado, puede llegar y activar los accesos principales.
- Dado un viewport móvil, el contenido no produce desplazamiento horizontal.
- Las imágenes informativas poseen alternativa textual apropiada.

## Pruebas

- Renderizado y encabezado accesible con React Testing Library.
- Navegación desde inicio con Playwright.
- Revisión responsive y de teclado.

## Definition of Done particular

- Contenido institucional validado por la persona responsable.
- Metadatos de la ruta definidos.
- Criterios anteriores verificados.
