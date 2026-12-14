# Estado del proyecto: Evaluación de los Aprendizajes

**Actualizado:** 14 de diciembre de 2026.

**Etapa:** monorepo local y dos incrementos de prueba verificados; la integración institucional sigue pendiente.

## Retoma después del almuerzo · 14 de diciembre de 2026

**Punto de partida:** `dev-Ulate-Admin`. El commit publicado de la reorganización es `3c6f44a`. Los incrementos 1 y 2 están en la copia local, **sin commit ni push**, por decisión de Allan. La rama base `dev-Ulate`, el catálogo real y el legado `app/` no se modificaron.

| Entrega | Qué quedó hecho y probado |
| --- | --- |
| Planificación | Arquitectura y trazabilidad, SPEC-006 a SPEC-009. Entra ID se anotó como opción institucional por validar; no se configuró. |
| Reorganización del monorepo | `public-web/`, `admin-web/` y `api/` están en la raíz; `app/` sigue como legado. Compilación, lint y 11 pruebas de componentes en la rama; 4 pruebas de navegación en la copia aislada y 7 PDFs originales sin cambios. |
| [Incremento 1](specs/features/SPEC-010-prototipo-local.md) | Panel y vista de prueba con datos ficticios: crear y editar el título de un borrador, publicar y retirar con confirmación. La API y Chromium verificaron que el borrador no se muestra, que publicar lo vuelve visible y que retirar lo quita del público sin borrarlo del panel. Esta parte conserva los títulos solo en memoria. |
| [Incremento 2](specs/features/SPEC-011-versionado-pdf-docker.md) | Panel conectado a MySQL 8.0 en Docker para versiones de un PDF ficticio. Chromium descargó V1 con V2 en borrador y V2 al publicarla, desde la misma URL. Comparó los archivos byte por byte; después de reiniciar MySQL descargó V2 de nuevo y el panel conservó ambas versiones. El contenedor de esa prueba se dejó detenido. |

**Qué revisar al volver:** abrir este archivo y retomar aquí. El siguiente incremento propuesto es **acceso editorial y permisos**: revisar SPEC-007 con Allan, acordar quién puede editar, publicar y retirar, y probar primero con perfiles ficticios que el servidor rechaza las acciones que no corresponden. Verificar que la vista pública sigue sin iniciar sesión y sin acceso a borradores. No iniciar la integración de Entra ID hasta confirmar el mecanismo y los permisos con GESPRO. También queda pendiente validar las rutas en el servidor institucional antes de cualquier despliegue.

**Pausa:** no iniciar esta implementación ni hacer commit o push durante el almuerzo.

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

## Segundo incremento · sustitución de PDFs con Docker

Se registró la [SPEC-011](specs/features/SPEC-011-versionado-pdf-docker.md). MySQL 8.0 pasó la prueba aislada: V1 siguió disponible mientras V2 era borrador; al publicar V2, la referencia no cambió. Ambas versiones se conservaron tras reiniciar MySQL.

El panel original de títulos sigue usando memoria. La ampliación de PDFs usa MySQL en el laboratorio; el resultado está abajo. No se cambió el catálogo real, Entra ID ni la configuración de OLCOMEP.

### Resultado de la integración local

El panel de prueba ya usa el MySQL aislado para las versiones del PDF ficticio. Chromium descargó V1 mientras V2 estaba en borrador, luego V2 desde la misma URL y volvió a descargar V2 tras reiniciar MySQL. Ambas versiones siguen en el historial. El catálogo real, Entra ID y el despliegue quedan fuera de este incremento.
