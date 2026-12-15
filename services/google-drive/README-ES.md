# Google Drive

Tus archivos y carpetas: buscar, leer, exportar, ordenar, compartir.

## La aplicación

Lo más sencillo es el servicio **Google**: una sola conexión para toda la cuenta de Google, donde se marca este producto; aparece entonces entre los servicios con su propio nombre. Para conectarlo solo en su lugar:

La misma aplicación de Google Cloud que los demás servicios Google de Allkin: la que se crea siguiendo los pasos 1 a 6 de la ayuda del servicio «Google» — un proyecto, la API habilitada, la aplicación publicada, un cliente de tipo **Aplicación web**, con la URI de redirección mostrada en la pestaña «Servicio» copiada carácter por carácter. Introduce aquí su ID de cliente y su secreto, marca los ámbitos, **Conectar**.

Activa **Google Drive API** en la **Biblioteca** del mismo proyecto: un ámbito sobre una API desactivada da un rechazo que no dice por qué.

Mientras la pantalla de consentimiento esté en *Pruebas*, solo los usuarios de prueba pueden autorizar y el token muere a los siete días: pásala a *Producción* para una conexión duradera. Ver la ayuda de «Google» para el detalle.

## Conviene saber

«Los archivos que crea el agente» lo limita a lo que hizo él mismo; «Todos los archivos» abre todo el Drive. Compartir y eliminar piden tu confirmación. Un agente también puede subir uno de sus archivos a su Drive y, de paso, convertir un archivo de Word, Excel o PowerPoint en uno de Google.
