# Soniox

Transcripción de voz, en directo y sobre archivos grabados, con separación de interlocutores, y síntesis de voz. Soniox factura cada minuto de audio.

## La clave

**<https://console.soniox.com>** → un proyecto → **API Keys → Create API key**.

## Conviene saber

Un proyecto de Soniox vive en **una región**, y su clave solo funciona allí. La dirección que aparece es la de Estados Unidos; para un proyecto creado en otra región, sustitúyala por `https://api.eu.soniox.com` (Unión Europea), `https://api.jp.soniox.com` (Japón) o `https://api.in.soniox.com` (India). Una clave usada contra la región equivocada se rechaza como una clave falsa.

La escucha de un micrófono pasa por la integración **Recorder**: elija este servicio en sus ajustes. El audio va entonces del navegador directamente a Soniox, con una clave que vive dos minutos; la clave real se queda en Allkin.

En la página de este servicio, **Lo que este servicio hace para los agentes** activa la transcripción y la voz. Todo agente al que se concede este servicio puede entonces transcribir un archivo de audio o vídeo de su carpeta (64 MB como máximo, cinco horas de sonido) y decir un texto. Cuando hablan varias personas, el texto designa a cada una con un número. Una vez leído el texto, Allkin borra el archivo y su transcripción en Soniox.

La voz es Maya, salvo que usted nombre otra al agente: Daniel, Emma, Claire, Adrian, Lucia…
