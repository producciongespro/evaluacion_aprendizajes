# SPEC-003: Contacto y enlaces institucionales

## Estado

En revisión.

## Objetivo

Proporcionar canales de contacto y accesos institucionales confiables.

## Alcance

Incluye teléfono, correo y enlaces aprobados. No incluye formulario de contacto ni mapa.

## Requisitos

- Satisface `FR-005` y `FR-006`.
- El teléfono debe poder activarse mediante `tel:` cuando el dispositivo lo soporte.
- El correo debe poder activarse mediante `mailto:`.
- Los enlaces institucionales deben proceder de datos centralizados.
- No se cargará Google Maps.

## Criterios de aceptación

- La ruta `/contacto` muestra teléfono y correo con nombres comprensibles.
- El teléfono y correo tienen destinos correctos.
- Los enlaces del pie son operables con teclado y poseen nombres accesibles.
- No existe una solicitud de red a Google Maps.

## Definition of Done particular

- Teléfono, correo y enlaces confirmados como vigentes.
- Créditos y política de atribución aprobados.
