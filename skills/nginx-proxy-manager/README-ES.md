# Gestión de Nginx Proxy Manager

Para cualquier agente que se ocupe de su proxy inverso, al que llega por el
servicio **Nginx Proxy Manager** de Allkin. El servicio abre la puerta; esta
competencia enseña al agente a trabajar detrás:

- **Publicar** — un servicio en un dominio, con el destino correcto, HTTPS, y
  diciendo quién podrá abrirlo.
- **Certificados** — comprueba que una solicitud puede tener éxito antes de
  hacerla, vigila las fechas y dice por qué falla una renovación.
- **Acceso** — por contraseña, por dirección, o con contraseña solo desde fuera.
- **Redirecciones, subrutas, flujos** — conociendo sus trampas de antemano.
- **Diagnóstico** — de lo que usted ve (502, un bucle, un aviso de certificado,
  la página por defecto) hasta la causa.

Cada trabajo sigue el mismo orden: leer, proponer, obtener su acuerdo, guardar la
vuelta atrás, modificar, abrir el sitio para comprobar, informar.

## Lo que necesita

1. En la página **Servicios**, pulse **Añadir un servicio** y elija **Nginx Proxy
   Manager**.
2. Escriba la dirección de su interfaz seguida de `/api` (por ejemplo
   `http://192.168.1.10:81/api`), y después el correo electrónico y la contraseña
   de una cuenta sin autenticación en dos pasos.
3. En la página del agente, concédale este servicio y esta competencia.

No concede nada: el agente conserva exactamente los derechos que tiene. Con «Servicios
externos en solo lectura», lee, diagnostica y le dice qué cambiar. Para abrir los
sitios y comprobarlos necesita la web o el navegador.

## Lo que verá

Leer no le pide nada. Publicar, modificar, desactivar, eliminar, solicitar un
certificado: una tarjeta de validación cada vez, después de que el agente haya
dicho lo que hace.

## Límites

- Las contraseñas de las listas de acceso, las claves de los proveedores DNS y
  los certificados importados los escribe usted, en Nginx Proxy Manager: nunca en
  la conversación. Esto incluye los certificados comodín.
- Los registros DNS, los puertos del router, los ajustes del contenedor y su
  actualización quedan fuera de Nginx Proxy Manager. El agente le dice qué hacer,
  o lo hace si usted le ha dado los medios.
