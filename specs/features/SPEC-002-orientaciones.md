# SPEC-002: Catálogo de orientaciones

## Estado

Implementada.

## Objetivo

Facilitar la consulta de documentos y enlaces sobre evaluación de los aprendizajes.

La [SPEC-012](SPEC-012-apartados-publicos.md) organiza estas mismas entradas en cuatro apartados. La ruta de Orientaciones conserva el catálogo completo por compatibilidad.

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
- Cuando se activa un PDF que admite vista previa embebida, se abre un modal con descarga y cierre mediante iconos.
- El PDF del instrumento de evaluación sumativa abre en una pestaña nueva porque el servidor del MEP bloquea su vista previa en otros sitios.
- Cuando se abre un recurso externo en otra pestaña, el enlace aplica las medidas de seguridad definidas.
- Todas las tarjetas tienen un nombre accesible y son operables con teclado.
- La distribución se adapta a móvil, tableta y escritorio sin pérdida de información.
- En móvil, las tarjetas mantienen una densidad de lectura limpia sin ocultar título, descripción ni estado de disponibilidad.
- Cada tarjeta presenta una jerarquía documental reconocible mediante título, descripción y estado cuando aplica.
- Las categorías se diferencian mediante acento visual, sin mostrar metadatos administrativos en la superficie de la tarjeta.
- La acción principal se concentra en el módulo circular interactivo y conserva un nombre accesible.
- El refinamiento visual aprobado presenta cada recurso mediante un módulo circular interactivo con título centrado, acentos visuales y descripción asociada.
- Las animaciones del catálogo son sutiles, operables con teclado y respetan `prefers-reduced-motion`.

## Pruebas

- Validación del modelo de datos con Vitest.
- Tarjetas, estados y nombres accesibles con React Testing Library.
- Recurso local, externo y recorrido responsive con Playwright.
- Comprobación automatizada de referencias locales.

## Definition of Done particular

- Vigencia de los 11 elementos heredados revisada.
- Archivos renombrados y mapeados sin enlaces rotos.
- Títulos y descripciones aprobados.

## Evidencia de implementación

- Siete PDF locales migrados con nombres normalizados y comprobación automática de existencia.
- Once recursos modelados en `src/data/resources.js` y presentados mediante `ResourceCatalog` y `ResourceCard`.
- El Decreto 40862 no vigente fue sustituido por la ficha oficial del Decreto 45509 vigente desde 2026.
- El enlace de evaluación sumativa que devolvía 404 fue sustituido por un PDF oficial del MEP verificado.
- La prueba comprensiva de cierre de ciclo permanece visible como temporalmente no disponible porque el enlace heredado devuelve 404 y no se confirmó un reemplazo accesible.
- Pruebas unitarias, de componentes y E2E cubren inventario, archivos locales, tarjetas y estado no disponible.
- El refinamiento responsive reduce espaciado y escala visual en móvil sin retirar metadatos, descripciones, estados ni acciones de los 11 recursos.
- La revisión móvil confirma una sola columna, sin desplazamiento horizontal, y conserva acciones con altura táctil mínima.
- Las 11 tarjetas adoptan una ficha documental con encabezado categórico, metadatos agrupados y pie consistente para acción o indisponibilidad.
- Normativa, Evaluación, Instrumentos, Orientaciones e Institucional se distinguen mediante rótulo, icono y acento visual.
- La revisión de escritorio confirma alturas alineadas por fila; la revisión móvil conserva 343 px de ancho útil sin desbordamiento ni pérdida de contenido.
- La revisión de refinamiento visual sustituye la ficha rectangular por módulos circulares inspirados en la referencia aprobada, sin agregar bibliotecas de animación.
- La revisión de limpieza visual retira los metadatos visibles de categoría, tipo, año y texto de acción; el círculo conserva la apertura segura y el nombre accesible.
- La revisión del visor PDF abre documentos disponibles en un modal accesible con descarga y cierre mediante iconos.
