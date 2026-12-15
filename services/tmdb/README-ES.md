# TMDB

The Movie Database: películas, series y personas — sus fichas, su reparto, sus tráileres y sus fechas de estreno, lo que está en cartelera o en emisión, y dónde se puede ver cada título en su país.

## El token

1. Cree una cuenta en [themoviedb.org/signup](https://www.themoviedb.org/signup), o inicie sesión, y confirme su dirección de correo.
2. Abra **[Ajustes → API](https://www.themoviedb.org/settings/api)** (su imagen arriba a la derecha → **Ajustes** → **API** en la columna izquierda). Hágalo desde un ordenador: el formulario de solicitud de TMDB no está pensado para un teléfono.
3. La primera vez, TMDB le hace solicitar una clave: acepte las condiciones de uso y describa su uso. El uso personal es gratuito.
4. La página muestra entonces dos valores. Copie el largo, **API Read Access Token** (el token de acceso de lectura) — no la corta **API Key** (la clave de la API) — y péguelo como clave en la pestaña «Servicio» de Allkin.

## Cuando la prueba falla

`401 Invalid API key`: se pegó la corta **API Key** en lugar del **API Read Access Token**, o el token se cortó al copiarlo. El token es un texto muy largo que empieza por `eyJ`.

## Conviene saber

- Sus agentes leen TMDB; no cambian nada en su cuenta de TMDB. Las valoraciones, la lista de seguimiento y las listas requieren un inicio de sesión que este servicio no hace.
- La API es gratuita para un uso no comercial, siempre que se cite a TMDB: «This product uses the TMDB API but is not endorsed or certified by TMDB.»
- «Dónde ver» procede de JustWatch a través de TMDB; sus agentes tienen la consigna de decirlo. Se obtienen los servicios, no enlaces directos a ellos.
- Los títulos y los resúmenes llegan en su idioma cuando TMDB los tiene, en inglés si no.
