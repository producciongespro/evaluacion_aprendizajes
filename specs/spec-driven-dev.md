# Proceso de desarrollo guiado por especificaciones

## Objetivo

Establecer el flujo de trabajo de la reingeniería y evitar que decisiones de producto se introduzcan accidentalmente durante la implementación.

## Ciclo de trabajo

1. **Descubrir:** estudiar el sistema heredado, el contenido y las restricciones.
2. **Especificar:** describir el comportamiento, escenarios y criterios de aceptación.
3. **Revisar:** comprobar claridad, consistencia, riesgos y dependencias.
4. **Aprobar:** obtener aceptación de la persona responsable del producto.
5. **Implementar:** realizar únicamente el alcance aprobado.
6. **Verificar:** ejecutar pruebas y recopilar evidencia contra los criterios.
7. **Cerrar:** actualizar trazabilidad, documentación y estado.

## Estados de una especificación

- `Borrador`: puede cambiar y no autoriza implementación.
- `En revisión`: lista para recibir observaciones.
- `Aprobada`: autoriza implementación.
- `Implementada`: el código existe, pero falta completar la verificación.
- `Verificada`: satisface criterios y Definition of Done.
- `Obsoleta`: reemplazada por otra decisión documentada.

## Regla de cambio

Un cambio funcional sigue este orden:

1. Registrar la necesidad y el requisito afectado.
2. Actualizar la especificación y sus criterios de aceptación.
3. Revisar impacto en arquitectura, contenido, accesibilidad y pruebas.
4. Aprobar el cambio.
5. Implementar y verificar.
6. Actualizar la matriz de trazabilidad.

Los defectos que contradigan una especificación aprobada pueden corregirse sin crear una función nueva, pero deben incluir una prueba de regresión cuando sea razonable.

## Manejo de ambigüedades

El agente debe detener la decisión de producto cuando existan varias interpretaciones con impacto material. Puede continuar con análisis, inventario y validaciones de solo lectura. La duda y su resolución deben quedar incorporadas en la especificación correspondiente.

## Unidad de entrega

Cada incremento debe ser pequeño, demostrable y trazable a una especificación de `specs/features/`. No se considera terminado por el solo hecho de compilar.

## Evidencia mínima

- Requisitos atendidos.
- Archivos modificados.
- Pruebas ejecutadas y resultado.
- Criterios comprobados manualmente, si aplica.
- Riesgos o asuntos pendientes.
- Actualización de la matriz de trazabilidad.
