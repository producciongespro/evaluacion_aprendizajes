# Especificación del producto

## Estado

Aprobada.

## Visión

Proporcionar un sitio moderno, accesible y mantenible para consultar información y orientaciones del Departamento de Evaluación de los Aprendizajes del Ministerio de Educación Pública de Costa Rica.

## Audiencias

- Personal docente.
- Comités de evaluación.
- Direcciones de centros educativos.
- Personas estudiantes y familias.
- Personal técnico y administrativo del MEP.
- Público interesado en normativa y evaluación educativa.

## Objetivos

- Presentar información institucional clara.
- Facilitar el acceso a documentos y orientaciones vigentes.
- Mantener contacto y enlaces institucionales visibles.
- Mejorar accesibilidad, experiencia móvil, rendimiento y mantenimiento.
- Eliminar la dependencia de la plantilla Bootstrap/jQuery heredada.

## Alcance de la primera versión

- Inicio institucional.
- Catálogo público organizado en Documentos oficiales, Circulares, Recursos y Reglamentos, con compatibilidad para Orientaciones.
- Información de contacto.
- Navegación mediante rutas.
- Enlaces institucionales y a servicios externos aprobados.
- Página de recurso no encontrado.
- Analítica configurable, sujeta a aprobación institucional.
- Publicación estática sin backend.

## Fuera de alcance

- Autenticación y usuarios.
- Base de datos.
- API propia.
- Panel administrativo o CMS.
- Carga de documentos desde el navegador.
- Formularios de contacto con envío.
- Estado global complejo.
- Búsqueda y filtros avanzados en la primera versión, salvo aprobación posterior.

## Requisitos funcionales

- `FR-001`: mostrar la identidad e información institucional.
- `FR-002`: listar los documentos y orientaciones aprobados.
- `FR-003`: abrir recursos locales y externos de forma segura y comprensible.
- `FR-004`: permitir navegar entre Inicio, Documentos oficiales, Circulares, Recursos, Reglamentos y Contacto, manteniendo el acceso directo a Orientaciones.
- `FR-005`: mostrar teléfono y correo institucionales.
- `FR-006`: mostrar enlaces institucionales aprobados.
- `FR-007`: responder con una página 404 para rutas desconocidas.
- `FR-008`: habilitar analítica únicamente mediante configuración aprobada.
- `FR-009`: comunicar recursos no disponibles sin romper la aplicación.
- `FR-010`: conservar la integración externa "Califícame" si se confirma su vigencia.

## Requisitos no funcionales

- `NFR-001`: cumplir WCAG 2.2 nivel AA.
- `NFR-002`: aplicar diseño mobile-first.
- `NFR-003`: funcionar en versiones modernas de Chrome, Edge, Firefox y Safari.
- `NFR-004`: no presentar errores de consola en recorridos aprobados.
- `NFR-005`: alcanzar un objetivo Lighthouse de 90 o más por categoría en páginas principales, sujeto a condiciones reproducibles.
- `NFR-006`: no incorporar secretos en el frontend.
- `NFR-007`: generar una compilación estática desplegable.
- `NFR-008`: separar datos de contenido y presentación.
- `NFR-009`: respetar `prefers-reduced-motion`.
- `NFR-010`: mantener enlaces y activos locales libres de referencias rotas.

## Supuestos pendientes de validación

- Se conservarán los textos institucionales actuales hasta recibir contenido corregido.
- Los PDF actuales pueden redistribuirse en el nuevo sitio.
- El sitio se desplegará bajo un servidor capaz de redirigir rutas de React al `index.html` o se elegirá una estrategia compatible.
- La identidad visual definitiva y la vigencia de contactos y enlaces serán validadas por el responsable del producto.

## Éxito del producto

La primera versión es exitosa cuando ofrece paridad funcional aprobada, todos los recursos vigentes son accesibles, las rutas funcionan en despliegue directo, cumple la Definition of Done y puede mantenerse actualizando datos sin editar la estructura de los componentes.
