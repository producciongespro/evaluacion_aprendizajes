# SPEC-001: Inicio institucional

## Estado

Aprobada.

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

- Dado que una persona visita `/`, cuando termina la carga, entonces encuentra un `h1` con el nombre «Centro de Recursos para la Evaluación de los Aprendizajes».
- Dado que usa teclado, puede llegar y activar los accesos principales.
- Dado un viewport móvil, el contenido no produce desplazamiento horizontal.
- Dado un viewport móvil, el icono de la sección Nuestra labor conserva un contenedor compacto y no se extiende como una franja decorativa.
- Las imágenes informativas poseen alternativa textual apropiada.

## Pruebas

- Renderizado y encabezado accesible con React Testing Library.
- Navegación desde inicio con Playwright.
- Revisión responsive y de teclado.

## Definition of Done particular

- Contenido institucional validado por la persona responsable.
- Metadatos de la ruta definidos.
- Criterios anteriores verificados.

## Evidencia del incremento de refinamiento UI

- El contenedor del icono de Nuestra labor conserva 68 px de ancho en la revisión móvil y no genera desbordamiento horizontal.
- La ruta Inicio mantiene su identidad, contenido y CTA aprobados.
- La ruta Inicio adopta la paleta compartida del sitio mediante acentos circulares teal, ámbar, índigo y celeste, sin modificar contenido ni navegación aprobados.
