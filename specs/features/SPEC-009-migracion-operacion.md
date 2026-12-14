# SPEC-009: Migración y operación del monorepo

**Estado: Borrador.**

## Alcance y requisitos
- MIG-01. Migrar primero la app pública sin cambiar su comportamiento; luego incorporar API y persistencia, y finalmente el panel. Hacer inventario de registros, archivos y enlaces; importar con identificadores estables y sin duplicados, sin declarar vigentes documentos que el cliente no haya validado.
- MIG-02. Verificar infraestructura y responsables antes de elegir tecnologías para API, almacenamiento y autenticación. Definir qué se despliega junto, qué puede actualizarse separado, configuración por ambiente, monitoreo, respaldos y reversión. GESPRO y el Departamento deben acordar quién opera y quién mantiene el contenido.

## Aceptación
En ambiente de pruebas, conciliar el inventario con el catálogo anterior, comprobar enlaces y archivos, y ensayar la restauración de base y adjuntos y un regreso a la versión anterior. No sustituir la versión institucional hasta pasar las verificaciones y contar con autorización.

## Verificación previa de factibilidad

La organización en desarrollo usa `public-web/`, `admin-web/` y `api/` al mismo nivel. `app/` permanece como legado. En una copia temporal se verificaron la compilación, los siete PDF locales, las pruebas de componentes y la navegación en escritorio y móvil. Las carpetas reservadas para panel y API no contienen servicios.

Antes de publicar, comprobar la URL base y las reglas de navegación en un ambiente institucional de pruebas. Verificar Inicio, Orientaciones, Contacto, los enlaces directos a documentos y el enlace oficial de evaluación sumativa. Esta verificación no autoriza un despliegue.
