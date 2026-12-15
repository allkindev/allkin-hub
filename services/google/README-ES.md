# Google

Una sola conexión para toda su cuenta de Google. Usted se conecta una vez, marca los productos que sus agentes pueden usar — Gmail, Calendar, Drive, Docs, Sheets, Slides, Forms, Tasks, Contactos, YouTube — y cada producto marcado se convierte en un servicio propio, que usted da a sus agentes uno por uno.

Google pide a cada aplicación sus propios identificadores; Allkin no tiene ninguno que prestarle, así que usted crea una pequeña aplicación suya en Google Cloud. Es gratis, lleva diez minutos y se hace una sola vez. Los enlaces siguientes abren directamente cada pantalla.

Los textos de la consola de Google cambian de una versión a otra: cuando uno difiera, fíese del enlace y del nombre inglés indicado entre paréntesis.

## Antes de empezar: la dirección de Allkin

Mire la URI de redirección que aparece en la pestaña «Servicio». Google solo acepta dos clases de dirección:

- **`https://` con un nombre de dominio real** — `https://allkin.ejemplo.es/api/services/oauth/callback`, o el nombre HTTPS que Tailscale da a la máquina;
- **`http://localhost`** — `http://localhost:9191/api/services/oauth/callback`.

Todo lo demás se rechaza al guardar: una dirección IP (`http://192.168.1.20:9191/…`), el simple nombre de una máquina (`http://mi-servidor:9191/…`), un nombre en `.local`. Si eso es lo que muestra la pestaña «Servicio», abra Allkin de otra manera durante la conexión:

- por su dirección `https://`, si la tiene;
- o por `localhost`: en la propia máquina, o desde su ordenador con un túnel SSH — `ssh -L 9191:localhost:9191 allkin@su-servidor`, y luego abra `http://localhost:9191`.

Una vez conectado, vuelva a su dirección habitual: solo la conexión necesita esta.

## 1. Crear un proyecto

Abra **[console.cloud.google.com/projectcreate](https://console.cloud.google.com/projectcreate)**, dé un nombre al proyecto (`Allkin`) y haga clic en **Crear** (*Create*).

Compruebe después el nombre que aparece en el selector de proyectos, en la parte superior de la página: la consola suele quedarse en otro proyecto, y todo lo que sigue debe hacerse en este.

## 2. Habilitar las API

Cada producto es una API distinta. Abra el enlace de cada producto que vaya a marcar y haga clic en **Habilitar** (*Enable*):

- [Gmail](https://console.cloud.google.com/apis/library/gmail.googleapis.com)
- [Calendar](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com)
- [Drive](https://console.cloud.google.com/apis/library/drive.googleapis.com)
- [Docs](https://console.cloud.google.com/apis/library/docs.googleapis.com)
- [Sheets](https://console.cloud.google.com/apis/library/sheets.googleapis.com)
- [Slides](https://console.cloud.google.com/apis/library/slides.googleapis.com)
- [Forms](https://console.cloud.google.com/apis/library/forms.googleapis.com)
- [Tasks](https://console.cloud.google.com/apis/library/tasks.googleapis.com)
- [Contactos (People API)](https://console.cloud.google.com/apis/library/people.googleapis.com)
- [YouTube](https://console.cloud.google.com/apis/library/youtube.googleapis.com)

Un producto marcado en Allkin cuya API no está habilitada aparece en error en su propio servicio, con el mensaje de Google y el enlace que la habilita.

## 3. Describir la aplicación

Abra **[console.cloud.google.com/auth/overview](https://console.cloud.google.com/auth/overview)** y haga clic en **Comenzar** (*Get started*):

1. **Información de la aplicación** (*App information*) — Nombre de la aplicación: `Allkin`. Correo de asistencia al usuario: el suyo. **Siguiente**.
2. **Público** (*Audience*) — elija **Externo** (*External*). (**Interno** solo existe con Google Workspace; elíjalo si solo su organización va a conectarse: el paso 4 y la pantalla de advertencia desaparecen entonces.) **Siguiente**.
3. **Información de contacto** (*Contact information*) — su dirección, de nuevo. **Siguiente**.
4. Marque la aceptación de la política, **Continuar**, y luego **Crear**.

Nada que rellenar en «Acceso a los datos» (*Data access*): Allkin pide a Google los permisos de los productos que usted marca.

## 4. Autorizar su cuenta a conectarse

Abra **[console.cloud.google.com/auth/audience](https://console.cloud.google.com/auth/audience)** (*Audience*). En «Estado de publicación» (*Publishing status*), la aplicación está en **Prueba** (*Testing*), y nadie puede conectarse todavía. Hay dos salidas; la primera lleva un minuto.

**La vía rápida — seguir en Prueba.** En la misma página, en **Usuarios de prueba** (*Test users*), haga clic en **Agregar usuarios** (*Add users*), escriba la dirección de su cuenta de Google, **Guardar**. Puede conectarse enseguida. El precio: Google corta la conexión cada siete días, y usted vuelve a hacer clic en **Conectar** en Allkin.

**La vía duradera — publicar.** El botón **Publicar aplicación** (*Publish app*) sigue atenuado, con un mensaje que remite a la página de marca (*Branding*), mientras Google no tenga la dirección de un sitio suyo:

1. Abra **[console.cloud.google.com/auth/branding](https://console.cloud.google.com/auth/branding)** (*Branding*).
2. **Página principal de la aplicación** (*Application home page*) y **Política de privacidad de la aplicación** (*Application privacy policy*): la dirección de una página pública de un sitio que le pertenece — se acepta la misma dirección en ambas. Deje vacíos las condiciones del servicio (*Application terms of service*) y el logotipo (un logotipo envía la aplicación a la verificación de Google).
3. **Dominios autorizados** (*Authorized domains*): el dominio de esa dirección (`ejemplo.es`).
4. **Guardar**, vuelva a la página de público, **Publicar aplicación**, y luego **Confirmar**: pasa a **En producción** (*In production*).

Sin sitio propio: tome la vía rápida. Ninguna verificación de Google es necesaria para su propio uso; Google muestra simplemente una pantalla de advertencia al conectarse (paso 7), en Prueba igual que en producción.

## 5. Crear el cliente

Abra **[console.cloud.google.com/auth/clients](https://console.cloud.google.com/auth/clients)** y haga clic en **Crear cliente** (*Create client*):

1. **Tipo de aplicación** (*Application type*): **Aplicación web** (*Web application*).
2. **Nombre**: `Allkin`.
3. En **URI de redireccionamiento autorizados** (*Authorized redirect URIs*), haga clic en **Agregar URI** (*Add URI*) y pegue la URI de redirección de la pestaña «Servicio», **exactamente** — protocolo, puerto, sin barra final. Deje vacío «Orígenes autorizados de JavaScript», y sin marcar «Use this client for an AI-powered agent».
4. **Crear**.

## 6. Copiar el ID de cliente y el secreto

Google muestra ambos en una ventana. **Copie el secreto ahora: solo se muestra esta vez.** Pegue el ID de cliente y el secreto en la pestaña «Servicio» de Allkin.

Un secreto perdido: abra el cliente en la lista, **Agregar secreto** (*Add secret*), copie el nuevo y sustitúyalo en Allkin.

## 7. Conectar

En Allkin, marque los productos y lo que sus agentes pueden hacer con cada uno, y luego **Conectar**. En Google:

1. Elija su cuenta.
2. «Google no ha verificado esta aplicación»: es su propia aplicación. Haga clic en **Configuración avanzada** (*Advanced*), y luego en **Ir a Allkin (no seguro)**.
3. **Marque todos los permisos** que Google enumera — una casilla sin marcar se negará después a sus agentes — y luego **Continuar**.

Cada producto marcado figura ahora en la lista de sus servicios con su propio nombre; usted lo da a un agente desde la página del agente, como cualquier servicio. Un agente que tiene Calendar no alcanza sus correos.

Un cambio hecho en la consola de Google puede tardar de cinco minutos a unas horas en aplicarse. Si la conexión falla justo después de un cambio, espere un poco y vuelva a intentarlo.

## Cuando falla

- **`redirect_uri_mismatch`** — la URI declarada en Google no es la que Allkin envió. Copie de nuevo la de la pestaña «Servicio», carácter por carácter; si abre Allkin con varias direcciones, declare cada una.
- **«Redireccionamiento no válido: debe terminar con un dominio público de nivel superior»** o **«debe usar https»**, al guardar el cliente — vea «Antes de empezar».
- **«Acceso bloqueado: Allkin no ha completado el proceso de verificación de Google»** (error 403 `access_denied`) — la aplicación está en Prueba y su cuenta no figura entre sus usuarios de prueba. Añádala (paso 4).
- **La conexión se corta al cabo de una semana** — la aplicación está en Prueba. Conéctese de nuevo, o publíquela (paso 4).
- **«Publicar aplicación» está atenuado** — a la página de marca le falta la página principal, la política de privacidad o el dominio autorizado (paso 4). Seguir en Prueba con su cuenta como usuario de prueba funciona sin ellos.
- **Un producto en error, «API has not been used in project… or it is disabled»** — su API no está habilitada (paso 2), o se habilitó en otro proyecto.
- **Un agente recibe un 403, «insufficient authentication scopes»** — un permiso quedó sin marcar en Google. Marque el permiso del producto en Allkin y conéctese de nuevo, marcando todo en la pantalla de Google.
- **`invalid_client`** — el ID de cliente o el secreto es incorrecto. Cree un secreto nuevo (paso 6).
- **«Acceso bloqueado: el administrador de su organización debe revisar esta aplicación»** (Google Workspace) — el administrador aprueba la aplicación en la consola de administración, en Seguridad → Controles de API.

## Los productos

Marque solo lo que sus agentes necesitan: «Leer los correos» basta para un agente que solo lee. Marcar o desmarcar un producto cambia lo que Google debe conceder: se le envía de nuevo a Google para aprobar la nueva lista. Un producto desmarcado pierde su servicio, y los agentes que lo tenían lo pierden.

## Conviene saber

Enviar un correo, compartir un archivo y eliminar piden su confirmación cada vez, sea cual sea el agente. Un producto puede seguir conectándose solo, con sus propios identificadores, desde su propia entrada del catálogo.
