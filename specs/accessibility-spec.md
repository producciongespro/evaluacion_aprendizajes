# Especificación de accesibilidad

## Estado

Aprobada.

## Objetivo

Cumplir WCAG 2.2 nivel AA en las páginas y recorridos incluidos en la primera versión.

## Requisitos

- Estructura semántica con `header`, `nav`, `main`, secciones y `footer`.
- Un encabezado principal claro por página y jerarquía sin saltos injustificados.
- Enlace para saltar al contenido principal.
- Navegación completa por teclado.
- Indicador de foco visible con contraste suficiente tanto sobre superficies claras como oscuras.
- Menú móvil con nombre, estado expandido y control de foco apropiados.
- Textos alternativos útiles para imágenes informativas.
- Iconos decorativos ocultos para tecnologías de asistencia.
- Enlaces con propósito comprensible fuera de contexto.
- Aviso comprensible cuando un enlace abre un recurso externo o PDF, cuando sea necesario.
- Contraste AA para texto, controles y estados.
- Áreas de interacción adecuadas para dispositivos táctiles.
- Respeto de zoom, reflujo y preferencias de reducción de movimiento.
- Mensajes de error perceptibles y no dependientes únicamente del color.
- El título y la descripción de cada ruta deben identificar su contenido.

## Criterios del incremento de refinamiento UI

- El indicador de foco combina señales claras y oscuras para conservar su percepción sobre las superficies del sitio.
- Los controles equivalentes conservan estados de reposo, hover, foco y activación coherentes.
- La compactación visual no elimina nombres accesibles, metadatos, descripciones ni áreas táctiles adecuadas.

## Verificación

- Revisión mediante teclado.
- Inspección semántica y de nombres accesibles.
- Pruebas automatizadas aplicables.
- Comprobación de contraste.
- Prueba en vistas móvil y escritorio.
- Auditoría Lighthouse como apoyo, no como única evidencia.
