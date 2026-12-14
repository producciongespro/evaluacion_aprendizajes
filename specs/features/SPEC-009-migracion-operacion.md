# SPEC-009: Migración y operación del monorepo

**Estado: Borrador.**

## Alcance y requisitos
- MIG-01. Migrar primero la app pública sin cambiar su comportamiento; luego incorporar API y persistencia, y finalmente el panel. Hacer inventario de registros, archivos y enlaces; importar con identificadores estables y sin duplicados, sin declarar vigentes documentos que el cliente no haya validado.
- MIG-02. Verificar infraestructura y responsables antes de elegir tecnologías para API, almacenamiento y autenticación. Definir qué se despliega junto, qué puede actualizarse separado, configuración por ambiente, monitoreo, respaldos y reversión. GESPRO y el Departamento deben acordar quién opera y quién mantiene el contenido.

## Aceptación
En ambiente de pruebas, conciliar el inventario con el catálogo anterior, comprobar enlaces y archivos, y ensayar la restauración de base y adjuntos y un regreso a la versión anterior. No sustituir la versión institucional hasta pasar las verificaciones y contar con autorización.

## Verificación previa de factibilidad

Preparar una copia temporal con `app/`, `admin/` y `api/` al mismo nivel. Usar las dos últimas como marcadores de estructura, sin implementar servicios. Compilar React desde `app/`, ejecutar las pruebas de navegación y catálogo y comparar los siete PDFs de salida con los originales. Verificar acceso directo a Inicio, Orientaciones y Contacto, así como el enlace oficial de evaluación sumativa. Lo que funcione en local no sustituye la comprobación de la URL base, las reglas de rutas y los accesos en el servidor institucional. Mantener intacto el `app/` heredado hasta contar con esa validación y autorización.
