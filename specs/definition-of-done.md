# Definition of Done

Una tarea o especificación está terminada solo cuando se cumplen los criterios aplicables.

## Especificación y trazabilidad

- [ ] La especificación estaba aprobada antes de implementar.
- [ ] Los requisitos atendidos están identificados.
- [ ] Los criterios de aceptación tienen evidencia.
- [ ] La matriz de trazabilidad está actualizada.
- [ ] Los cambios funcionales están reflejados en la documentación.

## Implementación

- [ ] El código respeta `AGENTS.md` y la arquitectura aprobada.
- [ ] No se añadieron dependencias ni funciones fuera del alcance.
- [ ] El contenido está separado de la presentación.
- [ ] No existen secretos, claves privadas ni datos sensibles en el código.
- [ ] No se alteró el sistema heredado sin autorización.

## Calidad

- [ ] ESLint finaliza sin errores.
- [ ] La comprobación de Prettier finaliza sin diferencias.
- [ ] Las pruebas unitarias y de componentes aplicables pasan.
- [ ] Las pruebas E2E aplicables pasan.
- [ ] `npm run build` finaliza correctamente.
- [ ] No hay errores relevantes en la consola.

## Control de versiones, cuando forme parte de la entrega

- [ ] Se revisaron la rama activa, el estado de Git y todos los cambios incluidos.
- [ ] El commit fue solicitado expresamente por la persona usuaria.
- [ ] El encabezado comienza con la fecha actual y cumple `^\d{2}-\d{2}-\d{4} .+`.
- [ ] El mensaje describe ampliamente la iteración y no usa prefijos no solicitados.
- [ ] Antes de sincronizar se compararon la rama local y su rama remota.

## Experiencia y accesibilidad

- [ ] La funcionalidad fue revisada en móvil, tableta y escritorio.
- [ ] El recorrido funciona con teclado.
- [ ] El foco es visible y lógico.
- [ ] Los nombres y textos alternativos son apropiados.
- [ ] El contraste y el reflujo cumplen el objetivo AA.
- [ ] Se respeta la reducción de movimiento.

## Contenido y publicación

- [ ] Los enlaces y archivos locales funcionan.
- [ ] Los enlaces externos críticos fueron validados.
- [ ] Los textos y datos institucionales fueron revisados.
- [ ] Existe una estrategia de despliegue y, si aplica, reversión.
- [ ] El resultado puede demostrarse contra los criterios de aceptación.
