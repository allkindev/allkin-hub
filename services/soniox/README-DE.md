# Soniox

Spracherkennung, live und für aufgezeichnete Dateien, mit Trennung der Sprecher, und Sprachausgabe. Soniox berechnet jede Minute Audio.

## Der Schlüssel

**<https://console.soniox.com>** → ein Projekt → **API Keys → Create API key**.

## Gut zu wissen

Ein Soniox-Projekt lebt in **einer Region**, und sein Schlüssel funktioniert nur dort. Die vorausgefüllte Adresse ist die der Vereinigten Staaten; für ein Projekt in einer anderen Region ersetzen Sie sie durch `https://api.eu.soniox.com` (Europäische Union), `https://api.jp.soniox.com` (Japan) oder `https://api.in.soniox.com` (Indien). Ein Schlüssel gegen die falsche Region wird wie ein falscher Schlüssel abgelehnt.

Das Mithören eines Mikrofons läuft über die Integration **Recorder**: Wählen Sie diesen Dienst in dessen Einstellungen. Der Ton geht dann vom Browser direkt zu Soniox, mit einem Schlüssel, der zwei Minuten gilt; der echte Schlüssel bleibt in Allkin.

Auf der Seite dieses Dienstes schaltet **Was dieser Dienst für die Agenten tut** die Transkription und die Stimme ein. Jeder Agent, dem dieser Dienst gewährt wird, kann dann eine Audio- oder Videodatei seines Ordners transkribieren (höchstens 64 MB, fünf Stunden Ton) und einen Text sprechen. Sprechen mehrere Personen, bezeichnet der Text jede mit einer Nummer. Ist der Text gelesen, löscht Allkin die Datei und ihre Transkription bei Soniox.

Die Stimme ist Maya, sofern Sie dem Agenten keine andere nennen: Daniel, Emma, Claire, Adrian, Lucia…
