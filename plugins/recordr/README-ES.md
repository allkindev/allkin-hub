# Recorder

Graba una reunión, una llamada o una nota para ti, escribe lo que se dice a medida que se habla y
separa a los interlocutores: un bloque por intervención, un color por voz. El audio puede
guardarse para volver a escuchar; cada grabación se encuentra por sus palabras, sus etiquetas y
sus marcadores, y se envía a uno de tus agentes para un informe. El reconocimiento lo hace un
**servicio de audio** conectado a Allkin — hoy [Soniox](https://soniox.com), un servicio en línea
de pago por uso.

Recorder se llamaba Recordr hasta la versión 1.0.10. Sus grabaciones son las mismas; están todas
en la biblioteca.

## Puesta en marcha

1. **Servicios › Añadir › Soniox**: pega la clave API creada en
   [console.soniox.com](https://console.soniox.com). La clave la guarda Allkin, no la integración.
2. En la página de la integración, concede los derechos **Red** e **Interfaz**, elige ese servicio
   en **Servicio de audio**, marca **Permitir el arranque como servicio**, guarda y recarga la
   página.
3. Abre **Recorder** desde la ventana Sistema (el logotipo), pulsa **Nueva grabación** y después
   **Grabar**, y permite el micrófono cuando el navegador lo pida.

## El micrófono requiere HTTPS

Un navegador solo da el micrófono a una página servida por **HTTPS** (o en `localhost`). Allkin
abierto por `http://192.168.x.x:9191` no lo obtendrá: pasa por su dirección HTTPS
(`tailscale serve`, Caddy…). Recorder lo dice cuando es el caso.

## La biblioteca

La página se abre con tus grabaciones, día por día: el título, las primeras palabras, las
etiquetas, las voces, la hora, la duración y dos señales — el audio se guardó, la grabación se
envió a un agente.

- **Buscar en todo lo que se dijo** — el campo de la barra lee el texto de todas las grabaciones,
  sus títulos, sus etiquetas y sus marcadores; cada fila muestra entonces el pasaje encontrado y
  cuántas veces.
- **Todas / Con audio / No enviadas**, **Etiquetas**, **Por fecha / duración / título** — para
  acotar y ordenar la lista.
- Un clic abre una grabación; «⋯» la abre, la envía a un agente o la elimina.
- El pie cuenta las grabaciones, el tiempo de palabra y el audio guardado, y lleva **Nueva
  grabación**.

## Nueva grabación

La ventana pregunta de dónde viene el sonido y qué hacer con él. Sus opciones se guardan para la
próxima vez, en todos tus dispositivos.

- **Micrófono**, **Sonido del ordenador** o **Los dos** — el sonido del ordenador es una pestaña o
  una ventana que compartes con su audio (una videollamada): el navegador muestra su propio
  selector. Chrome y Edge en un ordenador saben hacerlo; los demás navegadores —Firefox, Safari,
  Allkin Client en un Mac— solo comparten la imagen, y los teléfonos solo ofrecen el micrófono.
  Activa el sonido en el selector antes de confirmar. **En un Mac**, el sonido de una ventana o de
  toda la pantalla requiere una versión reciente de Chrome y de macOS; si el selector no lo
  ofrece, abre el vídeo o la videollamada en una pestaña de Chrome y comparte esa pestaña. Si lo
  compartido llega sin sonido no se graba nada: la ventana vuelve y lo dice.
- **Micrófono** — cuál, con su nivel: se mueve cuando hablas. **Atenuar el ruido** pide al
  navegador que amortigüe el teclado, una ventilación, el eco de la sala.
- **Guardar el audio** — unos 30 MB por hora, en la máquina de Allkin. **Eliminar el audio después
  de** 30 días, 90 días o un año: el texto se queda.
- **Parada automática** — tras 2, 5 o 15 minutos sin una palabra: el servicio de audio factura el
  tiempo de conexión, silencios incluidos.
- **Idioma hablado** — indicado, mejora el reconocimiento; «Automático» deja que el servicio lo
  reconozca.
- **Vocabulario** — nombres propios y términos del oficio que el servicio debe reconocer.
- **Al detener** — enviar el texto a un agente para un informe, y copiarlo en la carpeta
  compartida.

## Durante la grabación

La grabación en curso está a la cabeza de la biblioteca en una tarjeta oscura — su estado, sus
últimas palabras, el sonido escuchado, su duración — con **marcador**, **pausa** y **detener**;
**Abrir** muestra su texto a medida que llega. Las palabras en gris aún no son definitivas: el
servicio puede corregirlas durante uno o dos segundos.

- **Marcadores** — la bandera, o la tecla **M**, marca el instante. Un marcador se nombra después
  con un clic; aparece en el texto y en el reproductor.
- **Pausa** — o la barra espaciadora. Una pausa mantiene la conexión (y la numeración de las
  voces); tras diez minutos se suelta, y al reanudar se abre una nueva.
- **Sigue en segundo plano** — puedes pasar a otra pestaña de Allkin, del navegador, o a otra
  ventana. Cerrar la pestaña de Recorder detiene la grabación, que queda guardada.
- **Reconexión automática** — si la conexión con el servicio de audio se cae, Recorder la
  restablece solo (durante cinco minutos como máximo). Una línea «Escucha reanudada» marca el
  lugar: el servicio numera entonces las voces de nuevo.

## Una grabación

- **Voces** — el servicio distingue las voces; no sabe quién habla. Un clic en «Interlocutor 1»
  nombra la voz en todas partes, dice «Soy yo» o la **fusiona** con otra cuando el servicio tomó a
  una persona por dos.
- **Reproductor** — cuando se guardó el audio: reproducción, ± 10 s, velocidad, y toda la
  grabación en forma de onda donde hacer clic. Un clic en la hora de una intervención reproduce
  desde ahí; la intervención que se escucha queda iluminada.
- **Corregir** — un clic en un texto permite corregirlo: Intro guarda el cambio, Escape lo
  descarta. Un texto vaciado quita la intervención.
- **Buscar** — el campo de la barra (o Ctrl/⌘ + F) busca en esta grabación; Intro pasa al
  resultado siguiente.
- **Etiquetas** — «+ Etiqueta» clasifica la grabación; la biblioteca filtra por etiqueta.
- **Exportar** — Markdown (`.md`), texto sin formato (`.txt`) o subtítulos (`.srt`), copiar el
  texto, o copiar un archivo Markdown en la carpeta compartida (`recordr/`), que leen todos los
  agentes.
- **⋯** — mostrar u ocultar las horas, eliminar solo el audio, eliminar la grabación.

## Enviar a un agente

**Enviar a un agente** pregunta a quién, para qué — un informe, una lista de tareas, un correo de
seguimiento, citas exactas, o una petición tuya — y envía el texto, con sus nombres, sus horas y
sus marcadores, a la conversación de ese agente, que se abre junto a la página. El agente conserva
exactamente los derechos de su página y nunca recibe el audio.

## Adónde va el audio, dónde se queda la clave

La clave del servicio de audio no sale de Allkin. En cada grabación, Recorder pide a Allkin una
**clave temporal** (dos minutos, el tiempo de abrir la conexión); el audio que se transcribe va
después del navegador directamente al servicio. El audio que guardas lo graba el navegador y lo
envía a la máquina de Allkin trozo a trozo (`plugin-data/recordr/data/audio/`), junto a los textos
(`plugin-data/recordr/data/transcripts/`). La integración en sí no ve ninguna clave.

## Límites

- **Cerrar la pestaña de Recorder, o recargar la página, detiene la grabación.** Lo transcrito y
  grabado ya está guardado.
- **Un solo micrófono para varias personas**: cuando se pisan al hablar o están lejos del
  micrófono, la atribución se equivoca. Un micrófono de mesa en el centro ayuda mucho.
- **En un teléfono**, la pantalla debe seguir encendida y el navegador en primer plano: Recorder
  pide al sistema que no bloquee la pantalla, pero puede negarse en modo de ahorro de energía, y
  un teléfono corta el micrófono de un navegador en segundo plano.
- **Una grabación de varias horas**: el reproductor lee todo el audio una vez para hallar su
  duración.
- **Soniox factura el tiempo de conexión**, pausa incluida (de ahí que se suelte tras diez
  minutos), y una conexión dura cinco horas como máximo; pasado ese tiempo, Recorder abre otra.
- **Confidencialidad**: el audio va al servicio de audio, desde el navegador. Grabar a personas
  requiere su consentimiento.

## Ajustes

| Ajuste | Función |
|---|---|
| Puerto local | Puerto del servicio en `127.0.0.1`; cámbialo solo si ya está ocupado. |
| Servicio de audio | El servicio conectado que transcribe (añadido en **Servicios**). Obligatorio. |
| Modelo | Vacío = el modelo en tiempo real por defecto del servicio; si no, su nombre exacto. |

El idioma hablado se elige en la ventana «Nueva grabación».

## Derechos solicitados

- **Red** — el servicio escucha en un puerto local, para guardar las grabaciones.
- **Interfaz** — la página de Recorder: su pestaña y su entrada en la ventana Sistema.

## Cuando no funciona

- **«El servicio de Recorder no está en marcha»** — abre la página de la integración: ahí están
  su estado, su registro y el botón Reiniciar.
- **«No hay ningún servicio de audio elegido»** — añade Soniox en Servicios y elígelo en los
  ajustes de la integración.
- **No se escribe nada** — comprueba el nivel del micrófono en la ventana «Nueva grabación» y el
  saldo de la cuenta del servicio de audio.
