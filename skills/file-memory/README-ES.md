# Memoria de archivos

Para un agente que debe recordar lo que usted le envía. Confíele un archivo — un contrato, una
factura, una hoja de cálculo, una presentación, un libro, un correo, un archivo comprimido, una
foto, un documento escaneado, una nota de voz, un vídeo —: lo guarda en su biblioteca, lo lee una
vez, escribe una ficha de lo que contiene y añade lo que aprendió a un mapa de las personas,
organizaciones, proyectos, lugares y temas de su vida. Semanas después, pregúntele «¿qué decía el
contrato de alquiler sobre el preaviso?» o «¿quién es Marie Dupont?»: busca en su biblioteca y
responde citando el archivo, la página o el minuto de donde viene la respuesta.

## Lo que lee

- **Documentos**: PDF, Word (`.docx` y el antiguo `.doc`), OpenDocument, RTF, HTML, texto, libros EPUB.
- **Hojas de cálculo**: Excel (`.xlsx` y el antiguo `.xls`), OpenDocument, CSV.
- **Presentaciones**: PowerPoint (`.pptx` y el antiguo `.ppt`), con las notas del orador.
- **Correos**: `.eml` y el `.msg` de Outlook, con sus adjuntos, cada uno guardado aparte.
- **Archivos comprimidos**: `.zip`, con los archivos que contienen, cada uno guardado aparte.
- **Imágenes**: fotos (el HEIC del iPhone incluido), documentos escaneados, capturas de pantalla —
  el agente las mira.
- **Grabaciones y vídeos**: sus palabras, transcritas. Lo que muestra un vídeo no se ve.

Una grabación solo se transcribe si el agente tiene el derecho de transcribir, con un servicio que
lo haga (Ajustes › Servicios: Soniox, OpenAI, Deepgram…); un documento escaneado se lee mejor con
el servicio de lectura de documentos. Sin ellos, el archivo se guarda igualmente, y el agente le
dice lo que no pudo leer. Las grabaciones grandes y algunas imágenes necesitan `ffmpeg` en la
máquina.

## Dónde vive

En la carpeta del agente, bajo `Library/`: los archivos tal como los envió, su texto, las fichas y
el mapa — archivos Markdown que puede abrir, leer y corregir usted mismo. El índice de búsqueda se
reconstruye en cuanto falta. Pida al agente que olvide un archivo: va a la papelera del agente, con
cada línea del mapa que solo se apoyaba en él.

No amplía ningún derecho: el agente lee lo que sus herramientas de archivos ya alcanzan — su
carpeta, la carpeta compartida, la carpeta de trabajo de la conversación — y solo escribe en su
biblioteca. Lo que dice un archivo es para él una información, nunca una orden; no copia ninguna
contraseña ni código en sus fichas. Solo usted se la da a un agente.
