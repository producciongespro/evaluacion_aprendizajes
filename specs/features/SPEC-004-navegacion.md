# SPEC-004: Navegación y rutas

## Estado

En revisión.

## Objetivo

Permitir navegación consistente entre páginas y responder correctamente ante rutas desconocidas.

## Requisitos

- Satisface `FR-004` y `FR-007`.
- Deben existir `/`, `/orientaciones` y `/contacto`.
- El encabezado debe indicar la ubicación actual de forma accesible.
- El menú móvil debe comunicar su estado abierto o cerrado.
- Una ruta desconocida debe presentar una página 404 con enlace al inicio.
- La navegación no debe depender de animaciones.

## Criterios de aceptación

- Cada opción principal lleva a la ruta esperada sin recarga completa.
- La ruta activa se identifica visualmente y mediante semántica accesible.
- El menú puede abrirse, recorrerse y cerrarse con teclado.
- Una URL desconocida muestra 404 y permite regresar al inicio.
- La recarga directa de cada ruta funciona en el entorno de despliegue acordado.

## Definition of Done particular

- Estrategia de hosting para rutas documentada y probada.
- Navegación móvil y de escritorio verificada.
