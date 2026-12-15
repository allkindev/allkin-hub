# YouTube

Tu canal: vídeos, listas, comentarios, suscripciones, búsqueda.

## La aplicación

Lo más sencillo es el servicio **Google**: una sola conexión para toda la cuenta de Google, donde se marca este producto; aparece entonces entre los servicios con su propio nombre. Para conectarlo solo en su lugar:

La misma aplicación de Google Cloud que los demás servicios Google de Allkin: la que se crea siguiendo los pasos 1 a 6 de la ayuda del servicio «Google» — un proyecto, la API habilitada, la aplicación publicada, un cliente de tipo **Aplicación web**, con la URI de redirección mostrada en la pestaña «Servicio» copiada carácter por carácter. Introduce aquí su ID de cliente y su secreto, marca los ámbitos, **Conectar**.

Activa **YouTube Data API v3** en la **Biblioteca** del mismo proyecto: un ámbito sobre una API desactivada da un rechazo que no dice por qué.

Mientras la pantalla de consentimiento esté en *Pruebas*, solo los usuarios de prueba pueden autorizar y el token muere a los siete días: pásala a *Producción* para una conexión duradera. Ver la ayuda de «Google» para el detalle.

## Conviene saber

La cuota diaria es de 10 000 unidades y una búsqueda cuesta 100: el agente tiene la consigna de buscar con moderación. Editar un vídeo y eliminar piden tu confirmación. Las subidas no se ofrecen por este relevo.
