# SPEC-004: Navegación y rutas

## Estado

Implementada.

## Objetivo

Permitir navegación consistente entre páginas y responder correctamente ante rutas desconocidas.

## Requisitos

- Satisface `FR-004` y `FR-007`.
- Deben existir `/`, `/orientaciones` y `/contacto`, más las cuatro rutas definidas en [SPEC-012](SPEC-012-apartados-publicos.md). Orientaciones se mantiene como acceso directo, no como opción principal.
- El encabezado debe indicar la ubicación actual de forma accesible.
- El menú de celular y tableta comunica si está abierto o cerrado; en tableta distribuye los enlaces en dos columnas sin cambiar su orden de lectura.
- Una ruta desconocida debe presentar una página 404 con enlace al inicio.
- La navegación no debe depender de animaciones.

## Criterios de aceptación

- Cada opción principal lleva a la ruta esperada sin recarga completa.
- La ruta activa se identifica visualmente y mediante semántica accesible.
- El logotipo y las opciones de navegación conservan una proporción y áreas de interacción legibles en escritorio y móvil.
- El menú puede abrirse, recorrerse y cerrarse con teclado.
- Una URL desconocida muestra 404 y permite regresar al inicio.
- La recarga directa de cada ruta funciona en el entorno de despliegue acordado.
- El título del documento identifica la página o el apartado activos, incluida la ruta de compatibilidad y la página no encontrada.

## Definition of Done particular

- Estrategia de hosting para rutas documentada y probada.
- Navegación móvil y de escritorio verificada.

## Evidencia del incremento de refinamiento UI

- Las opciones de escritorio poseen 48 px de alto y el control del menú móvil mide 48 por 48 px.
- Inicio, Orientaciones, Contacto y la ruta 404 actualizan el título del documento y cuentan con pruebas unitarias y E2E.
- El foco dual fue comprobado sobre superficies claras y sobre el hero oscuro.
- Las opciones principales adoptan la paleta compartida mediante píldoras con estado activo celeste, acento teal y áreas de interacción de al menos 48 px.
