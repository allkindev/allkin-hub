# Gmail

Su buzón de Gmail: leer, buscar, etiquetar, redactar borradores, responder y enviar, con adjuntos.

## Conectarse

Lo más sencillo es el servicio **Google**: una sola conexión para toda su cuenta de Google, donde usted marca Gmail y lo que sus agentes pueden hacer en él. Gmail aparece entonces entre sus servicios con su propio nombre. Consulte la ayuda de «Google».

Gmail también puede conectarse solo, aquí, con la misma aplicación de Google Cloud que todos los servicios de Google: la que se crea siguiendo los pasos 1 a 6 de la ayuda del servicio «Google» — un proyecto, la API habilitada, la aplicación publicada, un cliente de tipo **Aplicación web**, con la URI de redirección de la pestaña «Servicio» copiada carácter por carácter. Introduzca su ID de cliente y su secreto, marque los permisos, **Conectar**.

En ambos casos, active **Gmail API** en la **Biblioteca** del proyecto.

## Los permisos

- **Leer los correos**: basta para un agente que ordena, resume o responde a sus preguntas.
- **Leer, etiquetar, archivar, redactar borradores y enviar**: todo el buzón, salvo eliminar definitivamente.
- **Redactar borradores y enviar**, **Solo enviar**: para un agente que escribe sin leer sus correos.
- **Filtros, firma, respuesta automática**: los ajustes del buzón.

## Lo que un agente hace con él

Lee un mensaje como texto, guarda un adjunto en sus archivos y escribe un correo con adjuntos tomados de sus archivos. Pídale un **borrador** cuando quiera releer antes de que salga nada: el borrador espera en Gmail, y usted mismo lo envía.

## Salvaguardas

Enviar — un correo o un borrador —, crear un filtro, cambiar un ajuste y eliminar definitivamente piden cada uno su confirmación; dar a otra cuenta acceso al buzón se niega a todos los agentes. El interruptor «solo lectura en los servicios» de un agente cierra toda escritura.

## Cuando llega un correo

Una acción puede despertar a un agente cuando un correo llega a este buzón: en la página de una acción, elija el evento «Correo recibido» y luego el buzón. Allkin mira entonces la bandeja de entrada cada dos minutos.
