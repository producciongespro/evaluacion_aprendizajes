# Matriz de trazabilidad

## Estado del incremento de catálogo

| Requisito | Especificación        | Implementación                       | Verificación                       | Estado                                                    |
| --------- | --------------------- | ------------------------------------ | ---------------------------------- | --------------------------------------------------------- |
| FR-001    | SPEC-001              | `HomePage`                           | RTL + Playwright                   | Paleta compartida aplicada; contenido pendiente           |
| FR-002    | SPEC-002              | `ResourcesPage`, `ResourceCatalog`   | RTL + Playwright                   | Módulos circulares de orientaciones verificados           |
| FR-003    | SPEC-002              | `ResourceCard`, `PdfPreviewModal`    | RTL + Playwright                   | PDF en modal; evaluación sumativa en pestaña nueva      |
| FR-004    | SPEC-004              | `App`, `SiteLayout`, `Header`        | RTL + Playwright                   | Navegación con paleta compartida verificada               |
| FR-005    | SPEC-003              | `ContactPage`                        | RTL + Playwright                   | Paleta compartida y affordance verificados                |
| FR-006    | SPEC-003              | `Footer`, `navigation.js`            | RTL + Playwright                   | Implementación parcial                                    |
| FR-007    | SPEC-004              | `NotFoundPage`                       | RTL + Playwright                   | Implementado y probado                                    |
| FR-008    | SPEC-005              | Adaptador/configuración de Analytics | Vitest + Playwright                | Pendiente                                                 |
| FR-009    | SPEC-002              | Estado de recurso no disponible      | RTL + Playwright                   | Implementado y probado                                    |
| FR-010    | SPEC-005              | `Header`, `navigation.js`            | RTL                                | Enlace Califícame aprobado en encabezado                  |
| NFR-001   | Todas                 | Foco global y estados interactivos   | Revisión + auditoría + Playwright  | Foco dual y estados verificados                           |
| NFR-002   | Todas                 | Tailwind mobile-first                | Playwright visual/manual           | Refinamiento responsive verificado                        |
| NFR-003   | Arquitectura          | Configuración y frontend             | Matriz de navegadores + Playwright | Prueba inicial en Chromium                                |
| NFR-004   | Todas                 | Aplicación completa                  | Playwright                         | Rutas y catálogo probados                                 |
| NFR-005   | Todas                 | Aplicación y activos optimizados     | Lighthouse                         | Pendiente                                                 |
| NFR-006   | Arquitectura/SPEC-005 | `.env.example`                       | Revisión + pruebas                 | Base implementada                                         |
| NFR-007   | Arquitectura          | Configuración Vite                   | Build                              | Implementado y probado                                    |
| NFR-008   | SPEC-002/003          | `resources.js`, `navigation.js`      | Revisión + pruebas                 | Implementado para catálogo y enlaces                      |
| NFR-009   | Todas                 | `index.css`                          | Revisión + prueba de preferencia   | Base implementada                                         |
| NFR-010   | SPEC-002/003          | Activos y enlaces                    | Pruebas + verificación HTTP        | PDF locales verificados; un externo marcado no disponible |

Los estados describen evidencia disponible y no sustituyen la Definition of Done de cada especificación.

## Evolución propuesta al monorepo (pendiente de aprobación)

| Requisitos | Especificación | Evidencia prevista |
| --- | --- | --- |
| CAT-01 a CAT-03 | SPEC-006 | Recorrido editorial y validaciones de carga. |
| API-01 a API-03 | SPEC-007 | Pruebas de contrato y acceso por perfil. |
| PUB-01 a PUB-03 | SPEC-008 | Comparación pública y regresión de rutas y descargas. |
| MIG-01 y MIG-02 | SPEC-009 | Conciliación de inventario, restauración y reversión en pruebas. |

## Evidencia del primer incremento local

| Requisitos | Especificación | Alcance de la evidencia |
| --- | --- | --- |
| CAT-01, CAT-02, API-01, PUB-03 | [SPEC-010](features/SPEC-010-prototipo-local.md) | Subconjunto local de borrador, publicación y visibilidad. Pruebas de API y Chromium. No valida autenticación institucional ni publicación en el sitio real. |

## Segundo incremento: versiones de PDF

| Requisitos | Especificación | Evidencia |
| --- | --- | --- |
| PDF-01, PDF-02 y PDF-03 | [SPEC-011](features/SPEC-011-versionado-pdf-docker.md) | SQL, descarga con URL estable y persistencia tras reiniciar MySQL verificados en el laboratorio. |
