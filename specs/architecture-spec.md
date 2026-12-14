# Especificación de arquitectura

## Estado

Aprobada.

## Decisiones aprobadas de base

- Node.js 24 o superior y npm como gestor de paquetes.
- React con JavaScript y JSX.
- Vite para desarrollo y compilación.
- Tailwind CSS para estilos.
- React Router para navegación.
- Lucide React para iconografía.
- PropTypes para validación de propiedades durante desarrollo.
- clsx para clases condicionales.
- ESLint y Prettier para calidad y formato.
- Vitest y React Testing Library para pruebas unitarias y de componentes.
- Playwright para pruebas de extremo a extremo.
- EditorConfig y la convención de commits fechados definida en `AGENTS.md`.
- Arquitectura exclusivamente frontend, sin backend ni base de datos.

## Rutas previstas

| Ruta                  | Página                                | Especificación |
| --------------------- | ------------------------------------- | -------------- |
| `/`                   | Inicio                                | `SPEC-001`     |
| `/orientaciones`      | Catálogo anterior, por compatibilidad | `SPEC-002`     |
| `/official-documents` | Documentos oficiales                  | `SPEC-012`     |
| `/circulars`          | Circulares                            | `SPEC-012`     |
| `/resources`          | Recursos                              | `SPEC-012`     |
| `/regulations`        | Reglamentos                           | `SPEC-012`     |
| `/contacto`           | Contacto                              | `SPEC-003`     |
| `*`                   | No encontrada                         | `SPEC-004`     |

La estrategia de historial y la configuración del servidor se deben verificar antes del despliegue. Si el servidor no admite fallback de SPA, se documentará y aprobará una alternativa.

## Estructura objetivo

```text
public/
  documents/
  images/
src/
  assets/
  components/
    common/
    layout/
    resources/
  data/
  hooks/
  layouts/
  pages/
  router/
  utils/
  App.jsx
  main.jsx
  index.css
tests/
  e2e/
```

## Responsabilidades

- `pages`: composición de cada ruta.
- `components`: elementos reutilizables sin contenido duplicado.
- `data`: fuente de verdad de documentos, navegación y enlaces.
- `layouts`: estructura compartida de encabezado, contenido y pie.
- `router`: definición central de rutas.
- `utils`: funciones puras sin dependencias visuales.
- `public`: archivos que deben conservar nombre y URL pública.

## Modelo base de recurso

```js
{
  id: "evaluacion-diagnostica",
  title: "Evaluación diagnóstica",
  description: "...",
  category: "orientaciones",
  year: 2023,
  image: "/images/resources/evaluacion-diagnostica.png",
  url: "/documents/evaluacion-diagnostica.pdf",
  source: "local",
  fileType: "pdf"
}
```

Los campos obligatorios y sus reglas se detallan en `content-spec.md`.

## Principios

- Componentes funcionales, pequeños y orientados a una responsabilidad.
- Contenido fuera del JSX siempre que forme parte del catálogo o configuración.
- Estado local por defecto; no agregar una biblioteca de estado global sin necesidad demostrada.
- No usar Axios ni una biblioteca de consulta mientras no exista API.
- Evitar abstracciones anticipadas.
- Usar Tailwind mobile-first y extraer componentes cuando exista repetición significativa.
- Usar variables de entorno únicamente para configuración pública, nunca para secretos.

## Control de versiones

- Todo trabajo de reingeniería se realiza en la rama `dev-Ulate`.
- Los commits requieren solicitud explícita y revisión previa de todos los cambios incluidos.
- El encabezado usa `DD-MM-YYYY Descripción amplia y clara de los cambios`, sin prefijos de Conventional Commits.
- Antes de sincronizar con GitHub se comparan el estado local, la rama remota asociada y sus historiales; "sincronizar" no equivale automáticamente a `push` o `pull`.
- No se reescribe el historial existente sin solicitud explícita.

## Integraciones

- Analytics debe estar desactivado si no existe un identificador configurado.
- "Califícame" se implementará como enlace externo configurable.
- Google Maps se elimina, salvo que una especificación posterior requiera un mapa visible.
- Los enlaces externos abiertos en una pestaña nueva usarán medidas contra acceso a `window.opener`.

## Decisiones pendientes

- Identidad visual definitiva.
- Estrategia de hosting y fallback de rutas.
- Política de Analytics y consentimiento.
- Conservación o sustitución de imágenes heredadas.

## Evolución propuesta: monorepo institucional

**Estado: Borrador para revisión.** La arquitectura frontend descrita arriba sigue vigente para la versión actual. No se autoriza mover archivos, introducir dependencias ni desplegar con este borrador.

| Aplicación | Responsabilidad propuesta                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| `app/`     | Conservar el frontend React. Consultar recursos publicados sin inicio de sesión.                             |
| `admin/`   | Permitir al Departamento de Evaluación gestionar el catálogo mediante cuentas y permisos, sin editar código. |
| `api/`     | Reunir persistencia, permisos y reglas del ciclo editorial. Separar datos públicos, borradores e historial.  |

OLCOMEP sirve de referencia para la separación, no como plantilla para copiar sin revisión. La tecnología de la API, la base de datos, el almacenamiento y la autenticación se decidirán tras validar infraestructura con GESPRO. El sistema heredado `app/` se preserva. La migración será incremental y se comprobará la paridad pública antes de cambiar la fuente del catálogo.

### Especificaciones funcionales en revisión

- [SPEC-006: Administración del catálogo](features/SPEC-006-administracion-catalogo.md).
- [SPEC-007: API, acceso y permisos editoriales](features/SPEC-007-api-acceso-editorial.md).
- [SPEC-008: Continuidad de la vista pública](features/SPEC-008-continuidad-vista-publica.md).
- [SPEC-009: Migración y operación](features/SPEC-009-migracion-operacion.md).

### Estructura de carpetas propuesta

En la raíz de Evaluación de los Aprendizajes se verán `app/` (vista pública React), `admin/` (panel editorial) y `api/` (servidor y acceso a la base de datos). Las tres serán hermanas, junto con `specs/`; no se anidarán dentro de `app/`. CodeIgniter 4 es la opción de referencia para `api/`, basada en OLCOMEP y pendiente de validar con la infraestructura institucional.

Hoy `app/` contiene el sitio heredado. Su reutilización como nombre final exige una migración validada y autorización explícita: primero ensayar la vista React en una copia independiente y conservar el legado sin moverlo ni sobrescribirlo.
