# SPEC-005: Integraciones externas

## Estado

En revisión.

## Objetivo

Controlar Analytics y Califícame sin acoplar claves o comportamientos externos al contenido visual.

## Alcance

Incluye Google Analytics si existe aprobación y el enlace Califícame si se confirma su vigencia. No incluye Google Maps.

## Requisitos

- Satisface `FR-008` y `FR-010`.
- Analytics debe permanecer inactivo si falta configuración.
- El identificador público se leerá desde una variable `VITE_` documentada.
- La carga debe respetar la política institucional de privacidad y consentimiento.
- Califícame se almacenará como enlace configurable y seguro.
- Un fallo de terceros no debe impedir el uso del sitio.

## Criterios de aceptación

- Sin variable de Analytics no se inserta su script ni se generan errores.
- Con configuración aprobada se inicializa una sola vez.
- El enlace Califícame posee nombre accesible y destino aprobado.
- Google Maps no forma parte del bundle ni de las solicitudes de red.

## Definition of Done particular

- Política de Analytics confirmada.
- Vigencia de Califícame confirmada.
- Configuración de despliegue documentada sin secretos.
