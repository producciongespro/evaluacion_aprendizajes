# SPEC-007: API, acceso y permisos editoriales

**Estado: Borrador.**

## Alcance y requisitos
- API-01. La vista pública consulta recursos publicados sin cuenta, mediante respuestas que no contienen datos internos. El panel requiere una cuenta institucional individual. Se propone Microsoft Entra ID como mecanismo de inicio de sesión, sujeto a validación con GESPRO. Roles propuestos: personal editor del Departamento para contenido; GESPRO para cuentas, roles y configuración. Confirmar autoridad de publicación y mecanismo institucional de autenticación.
- API-02. El servidor valida el rol en toda acción privilegiada, incluyendo acceso a borradores, historial, cargas y operaciones editoriales. Registrar actor, fecha, recurso y acción sin guardar secretos ni datos innecesarios. Los archivos de borradores no se sirven por enlaces públicos.
- API-03. Antes de implementar, acordar y documentar el contrato entre las tres apps: campos, estados, errores, paginación si aplica, accesibilidad de mensajes y compatibilidad de versiones. Mantener secretos fuera del repositorio.

## Aceptación
Una persona anónima puede consultar un recurso publicado, pero no su borrador, historial ni archivo privado, ni editarlo llamando a la API directamente. Comprobar que el rol editor puede gestionar recursos pero no cambiar roles o cuentas.
