# SPEC-012: Apartados del catálogo público

## Estado

Aprobada y verificada localmente el 14 de diciembre de 2026. No desplegada.

## Alcance y aceptación

- `FR-002` y `FR-004`: el menú presenta Inicio, Documentos oficiales, Circulares, Recursos, Reglamentos y Contacto, en ese orden. Cada apartado tiene ruta, título y descripción propios y funciona en escritorio y móvil.
- `FR-003` y `FR-009`: se reutilizan las 11 entradas del catálogo, sin cambiar archivos, URLs, visor ni disponibilidad. Nueve documentos técnicos van en Documentos oficiales (uno permanece no disponible), el portal del MEP en Recursos y el reglamento vigente existente en Reglamentos.
- Circulares muestra un estado vacío claro hasta que el Departamento entregue contenido. No se publica contenido nuevo ni se da por confirmada la vigencia de documentos que ya estaban en el catálogo.
- `/orientaciones` conserva el catálogo anterior y sus enlaces para que los accesos guardados sigan funcionando. Inicio y Contacto permanecen disponibles.
- Sin cambios en `app/`, panel administrativo, base de datos, dependencias ni despliegue institucional.

## Evidencia local

- Pasaron 16 pruebas de datos y componentes, y seis recorridos de Playwright en Chromium de escritorio y móvil.
- La compilación y el lint de `src/` y `tests/` pasaron. El lint global encuentra archivos compilados locales de la rama Admin, ajenos a este cambio.
- La revisión institucional de la vigencia de los recursos y de las rutas de despliegue sigue pendiente.

## Ajuste para celulares y tabletas

- Inicio conserva todas las acciones y prioriza el contenido sobre la decoración. Los apartados y Contacto reducen el espacio vertical en pantallas estrechas. El visor PDF aprovecha la altura visible y conserva cierre y descarga operables.
