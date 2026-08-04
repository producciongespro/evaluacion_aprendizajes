# Especificación de pruebas

## Estado

En revisión.

## Estrategia

Las pruebas se seleccionan por riesgo y comportamiento. No se buscará cobertura numérica aislada de los criterios de aceptación.

## Capas

### ESLint y formato

- Detectar errores estáticos y patrones prohibidos.
- Verificar formato sin reescribir durante CI.

### Vitest

- Validar utilidades y transformaciones de datos.
- Validar reglas de recursos cuando exista lógica.

### React Testing Library

- Renderizado de componentes clave.
- Nombres accesibles, estados y acciones del usuario.
- Comportamiento del catálogo, navegación y mensajes de error.

### Playwright

- Carga de cada ruta pública.
- Navegación desde encabezado y pie.
- Acceso a un recurso local y uno externo.
- Ruta 404.
- Recorrido mediante tamaños móvil y escritorio.
- Ausencia de errores de consola relevantes.

## Casos mínimos de regresión

- Todas las rutas aprobadas renderizan contenido identificable.
- El inventario esperado de recursos aparece completo.
- Ningún activo local referenciado falta.
- El menú es utilizable con teclado.
- La analítica no se carga sin configuración.
- La compilación de producción finaliza correctamente.

## Evidencia

Cada entrega debe registrar comandos ejecutados, resultado y cualquier verificación manual. Las pruebas omitidas deben justificarse.
