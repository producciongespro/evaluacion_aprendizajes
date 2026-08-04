# Especificación de contenido

## Estado

En revisión.

## Fuente de verdad

El contenido publicado se almacenará en módulos JavaScript dentro de `src/data/`. Los componentes no deben contener listas duplicadas de documentos o enlaces.

## Recurso documental

Campos mínimos:

- `id`: identificador único, estable y legible.
- `title`: nombre visible y descriptivo.
- `description`: resumen breve del propósito.
- `category`: categoría aprobada.
- `url`: ruta local absoluta desde el dominio o URL HTTPS externa.
- `source`: `local` o `external`.
- `fileType`: tipo esperado, inicialmente `pdf` o `web`.
- `image`: imagen ilustrativa aprobada o recurso de reemplazo accesible.

Campos opcionales:

- `year`.
- `isFeatured`.
- `updatedAt`.
- `institution`.

## Reglas

- No usar el nombre físico del archivo como título visible.
- Normalizar nombres nuevos de archivos con minúsculas y guiones.
- No sobrescribir silenciosamente un PDF vigente con contenido diferente; registrar el cambio.
- Verificar existencia de todos los archivos locales antes de compilar o publicar.
- Validar vigencia de enlaces externos antes de una entrega.
- Cada imagen informativa debe tener alternativa textual; una imagen decorativa debe declararse como tal.
- Los textos visibles usarán español correcto y codificación UTF-8.
- El año del recurso no se inferirá si no puede comprobarse.

## Inventario heredado inicial

El sistema actual contiene 11 tarjetas: reglamento, evaluación diagnóstica, evaluación formativa, prueba escrita, prueba escrita de primer año, prueba de ejecución, orientaciones para comités, prueba oral de lenguas extranjeras, sitio del MEP, evaluación sumativa y prueba comprensiva de cierre de ciclo.

Este inventario es un baseline, no una confirmación de vigencia. Cada elemento debe revisarse antes de pasar su especificación a `Aprobada`.

## Información institucional pendiente de validación

- Nombre del departamento.
- Descripción y misión.
- Teléfono `2256-7011`.
- Correo `evaprendizaje@mep.go.cr`.
- Créditos institucionales.
- Enlaces a MEP, DDC, calendario, Educatico, Facebook y Califícame.
