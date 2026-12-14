# Estado del proyecto: Evaluación de los Aprendizajes

**Actualizado:** 14 de diciembre de 2026.

**Etapa:** planificación del monorepo y verificación de la vista pública. El panel y la API aún no están implementados.

## Ramas y punto de partida

- [`dev-Ulate`](https://github.com/producciongespro/evaluacion_aprendizajes/tree/dev-Ulate): conserva la vista pública React, el catálogo de Orientaciones, el visor y los enlaces vigentes en esa versión. Incluye la planificación, no la implementación del monorepo.
- [`dev-Ulate-Admin`](https://github.com/producciongespro/evaluacion_aprendizajes/tree/dev-Ulate-Admin): rama activa de trabajo, vinculada a su remoto. Se creó a partir del [commit de planificación `e70e1e8`](https://github.com/producciongespro/evaluacion_aprendizajes/commit/e70e1e8138f8f57f0b572ab7754b403a62f99f5d).
- El `app/` actual contiene el sitio heredado y permanece intacto. La vista React ahora está en `public-web/`. No se desplegó esta etapa.

## Planificación registrada

La [especificación de arquitectura](specs/architecture-spec.md) propone tres carpetas hermanas en la raíz: `public-web/` para la vista pública, `admin-web/` para la gestión editorial y `api/` para datos y permisos. OLCOMEP es la referencia de estructura. CodeIgniter 4 y Microsoft Entra ID son opciones por validar con GESPRO, no integraciones implementadas. La vista pública seguirá sin cuenta y podrá consultar solo los recursos publicados.

| Borrador | Alcance |
| --- | --- |
| [SPEC-006](specs/features/SPEC-006-administracion-catalogo.md) | Crear, consultar, editar, sustituir, publicar y retirar recursos desde el panel. |
| [SPEC-007](specs/features/SPEC-007-api-acceso-editorial.md) | API, acceso institucional, permisos e historial editorial. |
| [SPEC-008](specs/features/SPEC-008-continuidad-vista-publica.md) | Preservar Inicio, Orientaciones, Contacto y los enlaces a los documentos. |
| [SPEC-009](specs/features/SPEC-009-migracion-operacion.md) | Migración gradual, pruebas de paridad, operación y reversión. |

Los requisitos y las evidencias previstas se relacionan en la [matriz de trazabilidad](specs/traceability-matrix.md).

## Verificaciones realizadas

- En `dev-Ulate-Admin`: pasaron 11 pruebas de componentes y la compilación de la vista pública.
- En una copia temporal independiente: React compiló desde `app/`, los siete PDF locales coincidieron con los originales y pasaron cuatro pruebas de navegación en escritorio y móvil. En esa prueba, `admin/` y `api/` eran carpetas sin servicios. No valida aún el servidor institucional.

- En una copia temporal con la organización definitiva, React compiló en `public-web/dist/`, los siete PDF se compararon íntegros y pasaron 11 pruebas de componentes y cuatro de navegador. `admin-web/` y `api/` solo reservan espacio; no se probaron servicios en el servidor institucional.

## Próximo paso

1. Validar la URL base, las rutas directas y las descargas en un ambiente institucional antes de publicar. El sitio heredado continúa en `app/`.
2. Aprobar el alcance del primer incremento de panel y API y confirmar con GESPRO la infraestructura, Microsoft Entra ID y los permisos. Confirmar con el Departamento la vigencia de los recursos.
3. Implementar por etapas en `dev-Ulate-Admin`: primero el contrato de datos y el acceso por rol, luego el recorrido de crear, publicar, sustituir y retirar un recurso.
