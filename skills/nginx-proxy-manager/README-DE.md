# Nginx-Proxy-Manager-Verwaltung

Für jeden Agenten, der sich um Ihren Reverse Proxy kümmert, erreicht über den
Dienst **Nginx Proxy Manager** von Allkin. Der Dienst öffnet die Tür; diese
Fähigkeit lehrt den Agenten, dahinter zu arbeiten:

- **Veröffentlichen** — einen Dienst unter einer Domain, mit dem richtigen Ziel,
  HTTPS und einem Wort dazu, wer ihn öffnen kann.
- **Zertifikate** — er prüft, ob eine Anforderung gelingen kann, bevor er sie
  stellt, behält die Daten im Blick und sagt, warum eine Erneuerung scheitert.
- **Zugriff** — per Passwort, per Adresse oder mit Passwort nur von außen.
- **Weiterleitungen, Unterpfade, Streams** — mit ihren Fallen im Voraus bekannt.
- **Diagnose** — von dem, was Sie sehen (502, eine Schleife, eine
  Zertifikatswarnung, die Standardseite), bis zur Ursache.

Jede Arbeit folgt derselben Reihenfolge: lesen, vorschlagen, Ihre Zustimmung
einholen, den Rückweg sichern, ändern, die Seite zur Prüfung öffnen, berichten.

## Was sie braucht

1. Auf der Seite **Dienste** auf **Dienst hinzufügen** drücken und **Nginx Proxy
   Manager** wählen.
2. Die Adresse der Oberfläche gefolgt von `/api` eingeben (zum Beispiel
   `http://192.168.1.10:81/api`), dann E-Mail-Adresse und Passwort eines Kontos
   ohne Zwei-Faktor-Authentifizierung.
3. Dem Agenten auf seiner Seite diesen Dienst und diese Fähigkeit gewähren.

Sie gewährt nichts: Der Agent behält genau die Rechte, die er hat. Mit „Externe
Dienste nur lesend“ liest und diagnostiziert er und sagt Ihnen, was zu ändern
ist. Um die Seiten zu öffnen und zu prüfen, braucht er das Web oder den Browser.

## Was Sie sehen werden

Das Lesen verlangt nichts von Ihnen. Veröffentlichen, ändern, deaktivieren,
löschen, ein Zertifikat anfordern: jedes Mal eine Freigabekarte, nachdem der
Agent gesagt hat, was er tut.

## Grenzen

- Passwörter von Zugriffslisten, Schlüssel von DNS-Anbietern und importierte
  Zertifikate geben Sie selbst ein, in Nginx Proxy Manager: nie in der
  Unterhaltung. Das gilt auch für Wildcard-Zertifikate.
- DNS-Einträge, die Ports des Routers, die Einstellungen des Containers und seine
  Aktualisierung liegen außerhalb von Nginx Proxy Manager. Der Agent sagt Ihnen,
  was zu tun ist, oder tut es, wenn Sie ihm die Mittel dazu gegeben haben.
