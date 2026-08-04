# Matriz de trazabilidad

## Estado inicial

| Requisito | Especificación | Implementación prevista | Verificación prevista | Estado |
|---|---|---|---|---|
| FR-001 | SPEC-001 | `HomePage`, `Hero`, `InstitutionalStatement` | RTL + Playwright | Especificado |
| FR-002 | SPEC-002 | `ResourcesPage`, `ResourceCatalog` | RTL + Playwright | Especificado |
| FR-003 | SPEC-002 | `ResourceCard` | RTL + Playwright | Especificado |
| FR-004 | SPEC-004 | `AppRouter`, `Header` | RTL + Playwright | Especificado |
| FR-005 | SPEC-003 | `ContactPage`, `ContactSection` | RTL + Playwright | Especificado |
| FR-006 | SPEC-003 | `Footer`, datos de enlaces | RTL + Playwright | Especificado |
| FR-007 | SPEC-004 | `NotFoundPage` | RTL + Playwright | Especificado |
| FR-008 | SPEC-005 | adaptador/configuración de Analytics | Vitest + Playwright | Especificado |
| FR-009 | SPEC-002 | estado de recurso no disponible | RTL | Especificado |
| FR-010 | SPEC-005 | enlace configurable de Califícame | RTL + Playwright | Especificado |
| NFR-001 | Todas | estructura y componentes | revisión + auditoría | Especificado |
| NFR-002 | Todas | Tailwind mobile-first | Playwright visual/manual | Especificado |
| NFR-003 | Arquitectura | configuración y frontend | matriz de navegadores + Playwright | Especificado |
| NFR-004 | Todas | aplicación completa | Playwright | Especificado |
| NFR-005 | Todas | aplicación y activos optimizados | Lighthouse | Especificado |
| NFR-006 | Arquitectura/SPEC-005 | configuración por entorno | revisión + pruebas | Especificado |
| NFR-007 | Arquitectura | configuración Vite | build | Especificado |
| NFR-008 | SPEC-002/003 | módulos en `src/data` | revisión + pruebas | Especificado |
| NFR-009 | Todas | estilos y componentes animados | revisión + prueba de preferencia | Especificado |
| NFR-010 | SPEC-002/003 | activos y enlaces | script/pruebas E2E | Especificado |

Los nombres de archivos de implementación son una proyección y pueden refinarse en la revisión arquitectónica sin alterar el comportamiento requerido.
