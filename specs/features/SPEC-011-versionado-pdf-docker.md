# SPEC-011: Segundo incremento local · reemplazo de PDF con Docker

**Estado: En preparación.** MySQL, integración del panel y prueba de descarga verificados en laboratorio local.

## Alcance

Usar MySQL 8.0 con Docker Compose como entorno local, tomando como referencia la separación de servicios y los volúmenes de OLCOMEP. Mantener un proyecto, una base y un volumen propios, sin puertos expuestos fuera de la máquina ni credenciales compartidas. No conectar Entra ID, desplegar ni usar documentos reales en este incremento.

- **PDF-01:** mantener una referencia pública estable por recurso y dos o más versiones registradas, con una sola versión publicada a la vez.
- **PDF-02:** cargar un PDF de reemplazo como borrador sin alterar el archivo visible. Al publicar, cambiar la versión vigente de forma atómica y conservar el historial. El borrador no debe poder descargarse por la vista pública.
- **PDF-03:** comprobar que la versión vigente y las anteriores sobreviven al reinicio del contenedor. El almacenamiento definitivo de archivos y la plataforma de producción siguen pendientes de aprobación.

## Evidencia y criterio de aceptación

- **Verificado en SQL (14 de diciembre de 2026):** con dos PDFs ficticios, la referencia `orientacion-ficticia` devolvió V1 mientras V2 era borrador; tras actualizar la publicación devolvió V2. Después de reiniciar MySQL, V2 seguía vigente y ambas versiones permanecían guardadas. Se dejó detenido el contenedor de laboratorio. No se reutilizó el servicio de OLCOMEP.
- **Criterio de extremo a extremo:** desde el panel, cargar V2, abrir el enlace público y descargar V1, publicar V2, recargar y comprobar que el mismo enlace descarga V2. Reiniciar el servicio y repetir la comprobación consultando además el historial de las dos versiones en el panel.

Relacionado con CAT-01, CAT-02, PUB-03 y MIG-02. Esta prueba SQL no acredita todavía las rutas web, los permisos institucionales ni la persistencia del panel.

## Verificación integrada

Chromium descargó V1, volvió a descargar V1 mientras V2 estaba en borrador y descargó V2 después de publicarla. La URL y el nombre del archivo fueron los mismos, y cada descarga se comparó byte por byte con su PDF ficticio. Después de reiniciar MySQL, se volvió a descargar V2 y se comprobaron las dos versiones en el panel. Este resultado aplica solo al laboratorio local; no valida autenticación, datos reales ni despliegue institucional.
