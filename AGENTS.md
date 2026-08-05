# Contexto de agentes

## Propósito

Este repositorio contiene la reingeniería del sitio "Evaluación de los Aprendizajes" del MEP. El directorio `app/` es el sistema heredado y debe conservarse como referencia hasta que exista aprobación explícita para retirarlo.

El desarrollo se rige por Spec-Driven Development (SDD): especificar, revisar, aprobar, implementar, verificar y cerrar.

## Lectura obligatoria

Antes de modificar código, leer:

1. `specs/spec-driven-dev.md`.
2. `specs/product-spec.md`.
3. `specs/architecture-spec.md`.
4. La especificación funcional aplicable en `specs/features/`.
5. `specs/definition-of-done.md`.

## Stack autorizado

- React con JavaScript y JSX.
- Vite.
- Tailwind CSS.
- React Router.
- Lucide React.
- PropTypes.
- clsx.
- ESLint y Prettier.
- Vitest y React Testing Library.
- Playwright.
- EditorConfig.
- Git con la convención de commits específica de este repositorio.

No introducir TypeScript, backend, base de datos, Bootstrap, jQuery, Font Awesome, librerías de estado global, clientes HTTP ni frameworks adicionales sin una decisión arquitectónica aprobada.

## Reglas de implementación

- Usar componentes funcionales y JSX.
- Mantener el contenido separado de los componentes.
- Usar exportaciones nombradas en componentes reutilizables.
- Nombrar componentes en `PascalCase` y funciones en `camelCase`.
- Usar rutas y nombres técnicos en inglés; mantener el contenido visible en español.
- Diseñar mobile-first y cumplir WCAG 2.2 AA.
- Preferir HTML semántico y CSS antes de agregar JavaScript.
- Importar individualmente los iconos de Lucide.
- Usar `VITE_` para configuración pública del frontend.
- No colocar secretos ni claves privadas en el repositorio.
- No modificar ni borrar archivos del sistema heredado salvo que una especificación lo autorice.
- Preservar cambios del usuario que no pertenezcan a la tarea.

## Reglas de trabajo

- No ejecutar verificaciones exhaustivas, capturas visuales, pruebas E2E ni compilaciones completas por defecto en cada cambio menor.
- Ejecutar verificaciones exhaustivas cuando la persona usuaria lo solicite explícitamente, cuando indique que un cambio no se ejecutó o no se visualiza correctamente, o cuando el riesgo del cambio lo requiera para confirmar el resultado.
- Para cambios pequeños de estilo o documentación, realizar una verificación ligera acorde al alcance e indicar claramente qué verificaciones no se ejecutaron.
- Mantener las aplicaciones, mensajes de interfaz, documentación funcional y textos visibles en idioma español, salvo nombres técnicos, rutas, comandos, APIs o marcas.
- Mantener todos los archivos de texto en UTF-8 y no propagar mojibake; si se detectan tildes, eñes, signos o caracteres reemplazados por secuencias corruptas de codificación, corregirlos antes de cerrar la tarea.
- Antes de cerrar cambios que afecten contenido visible o documentación, realizar una revisión ortográfica básica y corregir errores evidentes de tildes, signos, concordancia y puntuación.

## Reglas SDD

- No implementar requisitos de producto ausentes o ambiguos.
- Una especificación debe estar en estado `Aprobada` antes de implementarse.
- Toda implementación debe indicar los requisitos que satisface.
- Todo requisito debe tener criterios de aceptación y evidencia de verificación.
- Si cambia el comportamiento esperado, actualizar primero la especificación.
- Mantener actualizada `specs/traceability-matrix.md`.

## Verificación

Cuando los scripts estén disponibles, ejecutar según el alcance:

```bash
npm run lint
npm run format:check
npm run test
npm run test:e2e
npm run build
```

Una tarea solo se cierra cuando cumple `specs/definition-of-done.md` y la Definition of Done particular de su especificación.

## Regla obligatoria y bloqueante de commits

- Aplicar esta regla a todo el repositorio y a todos los agentes.
- Crear un commit únicamente cuando la persona usuaria lo solicite.
- Antes de redactar el mensaje, revisar la rama activa, el estado real de Git y todos los cambios que se incluirán.
- El commit debe describir de forma amplia y clara todos los cambios incluidos en la iteración, salvo que la persona usuaria delimite otro alcance.
- El encabezado debe usar exactamente `DD-MM-YYYY Descripción amplia y clara de los cambios`.
- Usar al inicio la fecha actual, con dos dígitos para día y mes.
- No anteponer prefijos como `feat:`, `fix:`, `docs:` o `chore:`.
- Agregar un prefijo adicional solo cuando la persona usuaria lo solicite expresamente; la fecha debe permanecer al inicio.
- Antes de ejecutar `git commit`, comprobar que el encabezado empieza con la fecha actual y cumple la expresión `^\d{2}-\d{2}-\d{4} .+`.
- Si el mensaje no cumple, detener el commit y corregirlo.
- No modificar commits anteriores salvo solicitud explícita de la persona usuaria.

Ejemplo válido:

```text
03-07-2026 Ajusta iconos de roles
```

## Regla obligatoria de sincronización con GitHub

- No asumir que "sincronizar" significa únicamente `push` o únicamente `pull`.
- Antes de sincronizar, revisar la rama activa, el estado del árbol de trabajo, la rama remota asociada y la diferencia entre los historiales local y remoto.
- Si existe divergencia o hay cambios locales sin confirmar, actuar de forma segura y explicar claramente la situación antes de modificar el historial o transferir cambios.
- No ejecutar operaciones destructivas ni reescribir historial sin solicitud y autorización explícitas.
