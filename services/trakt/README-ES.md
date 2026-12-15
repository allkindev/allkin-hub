# Trakt

Lo que se ve, según Trakt: las películas y las series del momento, populares o esperadas, los calendarios de estrenos y episodios, las valoraciones — y lo que un miembro con perfil público ha visto, valorado o puesto en su lista de seguimiento, usted incluido.

## El Client ID

Trakt no tiene «clave de API»: el **Client ID** de una aplicación suya hace ese papel.

1. Abra **[developer.trakt.tv/apps](https://developer.trakt.tv/apps)** (*My Apps*) e inicie sesión con su cuenta de Trakt.
2. Trakt pide una cuenta de GitHub verificada antes de crear una aplicación: en el panel **Developer**, pulse **Connect GitHub** y siga la pantalla de GitHub. Se hace una sola vez.
3. Pulse **Create app**. **App name**: `Allkin` (el nombre es libre). **App type**: deje **Development**. **Redirect URIs**: Allkin no usa ninguna; si el formulario exige una, escriba `http://localhost`. Guarde.
4. Abra la aplicación: en **Credentials**, copie el **Client ID** y péguelo como clave en la pestaña «Servicio» de Allkin. El Client Secret no hace falta.

## Cuando la prueba falla

- `403`: el Client ID es incorrecto o se cortó al copiarlo, o Trakt no autoriza la aplicación.
- Una página web en lugar de una respuesta («Attention Required»): la protección de Trakt rechazó la dirección de su máquina. Inténtelo más tarde.

## Conviene saber

- **Solo lectura.** Marcar como visto, añadir a la lista de seguimiento, valorar: todo eso requiere un inicio de sesión en Trakt que este servicio no hace. Sus agentes lo dicen en lugar de intentarlo.
- **Sus propias listas** se leen en su perfil público: dé su nombre de usuario de Trakt al agente. Si ha hecho privado su perfil, Trakt lo rechaza (`401`).
- Las estadísticas de un perfil solo son reales para los miembros Trakt VIP.
- 500 llamadas cada cinco minutos: mucho más de lo que necesita una conversación.
- Las condiciones de Trakt: una herramienta para usted es una aplicación *Development*, y lo sigue siendo; los datos de Trakt no deben servir a la piratería. Una aplicación «uses Trakt but is not endorsed or certified by Trakt».
