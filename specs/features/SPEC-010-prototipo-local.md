# SPEC-010: Primer incremento local del catálogo

**Estado: Aprobado para prototipo local (14 de diciembre de 2026).** No modifica el estado de aprobación institucional de las SPEC-006 a SPEC-009.

- Permitir crear por título un recurso ficticio en estado borrador y publicarlo desde un panel React local.
- Mostrar en una vista de prueba únicamente los recursos ficticios publicados. La API de lectura pública no muestra el estado editorial ni campos internos.
- El servidor es una prueba desechable en Node, con datos en memoria, accesible exclusivamente por loopback. No es la API institucional ni una elección de plataforma para producción. No utiliza Entra ID, datos reales, credenciales, base de datos ni despliegue. No expone un inicio de sesión ni sustituye las comprobaciones de roles previstas en SPEC-007.
- No modificar el catálogo en `public-web/` ni el legado en `app/`.

## Criterio de aceptación

Crear un borrador desde el panel, comprobar que no aparece en la vista de prueba, publicar y comprobar que aparece. Una solicitud con título vacío, una publicación inexistente y una publicación repetida no alteran el catálogo. Tras reiniciar el servidor, los datos ficticios no se conservan.

**Trazabilidad:** CAT-01 y CAT-02 (subconjunto editorial), API-01 (separación de lecturas), PUB-03 (visibilidad tras publicar). Verificar con pruebas HTTP y un recorrido de navegador local antes de dar por listo el incremento.

## Ampliación del prototipo

Una persona puede cambiar el título de un borrador antes de publicarlo. Puede retirar un recurso publicado tras confirmarlo; deja de aparecer en la vista pública y se conserva en el panel con estado «Retirado». No se modifica un recurso mientras está publicado, ni se vuelve a publicar uno retirado en este incremento. No se implementan todavía historial de versiones, sustitución de PDFs ni borrado definitivo. Verificar también que cancelar el retiro mantiene la publicación.
