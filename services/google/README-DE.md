# Google

Eine Anmeldung für Ihr ganzes Google-Konto. Sie verbinden sich einmal, kreuzen die Produkte an, die Ihre Agenten nutzen dürfen — Gmail, Kalender, Drive, Docs, Sheets, Slides, Forms, Tasks, Kontakte, YouTube — und jedes angekreuzte Produkt wird zu einem eigenen Dienst, den Sie Ihren Agenten einzeln geben.

Google verlangt von jeder Anwendung eigene Kennungen; Allkin hat keine zu verleihen, Sie legen also eine kleine eigene Anwendung in Google Cloud an. Das ist kostenlos, dauert zehn Minuten und geschieht ein einziges Mal. Die Links unten öffnen jeden Bildschirm direkt.

Die Beschriftungen der Google-Konsole ändern sich von Version zu Version: Weicht eine ab, halten Sie sich an den Link und an den englischen Namen in Klammern.

## Bevor Sie beginnen: die Adresse von Allkin

Sehen Sie sich die Weiterleitungs-URI im Tab „Dienst“ an. Google nimmt nur zwei Arten von Adressen an:

- **`https://` mit einem echten Domainnamen** — `https://allkin.beispiel.de/api/services/oauth/callback`, oder der HTTPS-Name, den Tailscale der Maschine gibt;
- **`http://localhost`** — `http://localhost:9191/api/services/oauth/callback`.

Alles andere wird beim Speichern abgelehnt: eine IP-Adresse (`http://192.168.1.20:9191/…`), der bloße Name einer Maschine (`http://mein-server:9191/…`), ein Name auf `.local`. Zeigt der Tab „Dienst“ eine solche Adresse, öffnen Sie Allkin für die Dauer der Anmeldung anders:

- über seine `https://`-Adresse, falls es eine hat;
- oder über `localhost`: auf der Maschine selbst, oder von Ihrem Computer aus mit einem SSH-Tunnel — `ssh -L 9191:localhost:9191 allkin@ihr-server`, dann `http://localhost:9191` öffnen.

Nach der Verbindung kehren Sie zu Ihrer gewohnten Adresse zurück: Nur die Anmeldung braucht diese.

## 1. Ein Projekt anlegen

Öffnen Sie **[console.cloud.google.com/projectcreate](https://console.cloud.google.com/projectcreate)**, benennen Sie das Projekt (`Allkin`) und klicken Sie auf **Erstellen** (*Create*).

Prüfen Sie danach den Namen in der Projektauswahl oben auf der Seite: Die Konsole bleibt oft bei einem anderen Projekt, und alles Folgende muss in diesem geschehen.

## 2. Die APIs aktivieren

Jedes Produkt ist eine eigene API. Öffnen Sie den Link jedes Produkts, das Sie ankreuzen werden, und klicken Sie auf **Aktivieren** (*Enable*):

- [Gmail](https://console.cloud.google.com/apis/library/gmail.googleapis.com)
- [Kalender](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com)
- [Drive](https://console.cloud.google.com/apis/library/drive.googleapis.com)
- [Docs](https://console.cloud.google.com/apis/library/docs.googleapis.com)
- [Sheets](https://console.cloud.google.com/apis/library/sheets.googleapis.com)
- [Slides](https://console.cloud.google.com/apis/library/slides.googleapis.com)
- [Forms](https://console.cloud.google.com/apis/library/forms.googleapis.com)
- [Tasks](https://console.cloud.google.com/apis/library/tasks.googleapis.com)
- [Kontakte (People API)](https://console.cloud.google.com/apis/library/people.googleapis.com)
- [YouTube](https://console.cloud.google.com/apis/library/youtube.googleapis.com)

Ein in Allkin angekreuztes Produkt, dessen API nicht aktiviert ist, erscheint als Fehler an seinem eigenen Dienst, mit Googles Meldung und dem Link, der sie aktiviert.

## 3. Die Anwendung beschreiben

Öffnen Sie **[console.cloud.google.com/auth/overview](https://console.cloud.google.com/auth/overview)** und klicken Sie auf **Jetzt starten** (*Get started*):

1. **App-Informationen** (*App information*) — App-Name: `Allkin`. Support-E-Mail für Nutzer: Ihre eigene Adresse. **Weiter**.
2. **Zielgruppe** (*Audience*) — wählen Sie **Extern** (*External*). (**Intern** gibt es nur mit Google Workspace; wählen Sie es, wenn sich nur Ihre Organisation anmeldet: Schritt 4 und der Warnbildschirm entfallen dann.) **Weiter**.
3. **Kontaktdaten** (*Contact information*) — noch einmal Ihre Adresse. **Weiter**.
4. Kreuzen Sie die Zustimmung zur Richtlinie an, **Weiter**, dann **Erstellen**.

Unter „Datenzugriff“ (*Data access*) ist nichts auszufüllen: Allkin fordert bei Google die Berechtigungen der Produkte an, die Sie ankreuzen.

## 4. Ihrem Konto die Anmeldung erlauben

Öffnen Sie **[console.cloud.google.com/auth/audience](https://console.cloud.google.com/auth/audience)** (*Audience*). Unter „Veröffentlichungsstatus“ (*Publishing status*) steht die Anwendung auf **Test** (*Testing*), und noch kann sich niemand anmelden. Es gibt zwei Auswege; der erste dauert eine Minute.

**Der schnelle Weg — im Test bleiben.** Klicken Sie auf derselben Seite unter **Testnutzer** (*Test users*) auf **Nutzer hinzufügen** (*Add users*), tragen Sie die Adresse Ihres Google-Kontos ein, **Speichern**. Sie können sich sofort verbinden. Der Preis: Google beendet die Verbindung alle sieben Tage, und Sie klicken in Allkin erneut auf **Verbinden**.

**Der dauerhafte Weg — veröffentlichen.** Die Schaltfläche **App veröffentlichen** (*Publish app*) bleibt ausgegraut, mit einem Hinweis auf die Branding-Seite, solange Google nicht die Adresse einer eigenen Website von Ihnen hat:

1. Öffnen Sie **[console.cloud.google.com/auth/branding](https://console.cloud.google.com/auth/branding)** (*Branding*).
2. **Startseite der Anwendung** (*Application home page*) und **Datenschutzerklärung der Anwendung** (*Application privacy policy*): die Adresse einer öffentlichen Seite einer Website, die Ihnen gehört — dieselbe Adresse in beiden wird angenommen. Lassen Sie die Nutzungsbedingungen (*Application terms of service*) und das Logo leer (ein Logo schickt die Anwendung in Googles Überprüfung).
3. **Autorisierte Domains** (*Authorized domains*): die Domain dieser Adresse (`beispiel.de`).
4. **Speichern**, zurück zur Zielgruppen-Seite, **App veröffentlichen**, dann **Bestätigen**: Sie steht nun auf **In Produktion** (*In production*).

Keine eigene Website: Nehmen Sie den schnellen Weg. Für Ihre eigene Nutzung ist keine Überprüfung durch Google nötig; Google zeigt bei der Anmeldung lediglich einen Warnbildschirm (Schritt 7), im Test wie in Produktion.

## 5. Den Client anlegen

Öffnen Sie **[console.cloud.google.com/auth/clients](https://console.cloud.google.com/auth/clients)** und klicken Sie auf **Client erstellen** (*Create client*):

1. **Anwendungstyp** (*Application type*): **Webanwendung** (*Web application*).
2. **Name**: `Allkin`.
3. Klicken Sie unter **Autorisierte Weiterleitungs-URIs** (*Authorized redirect URIs*) auf **URI hinzufügen** (*Add URI*) und fügen Sie die Weiterleitungs-URI aus dem Tab „Dienst“ **exakt** ein — Protokoll, Port, kein Schrägstrich am Ende. Lassen Sie „Autorisierte JavaScript-Quellen“ leer und „Use this client for an AI-powered agent“ ohne Häkchen.
4. **Erstellen**.

## 6. Client-ID und Clientschlüssel kopieren

Google zeigt beide in einem Fenster. **Kopieren Sie den Clientschlüssel sofort: Er wird nur dieses eine Mal gezeigt.** Tragen Sie Client-ID und Clientschlüssel im Tab „Dienst“ von Allkin ein.

Ein verlorener Clientschlüssel: Öffnen Sie den Client in der Liste, **Schlüssel hinzufügen** (*Add secret*), kopieren Sie den neuen und ersetzen Sie ihn in Allkin.

## 7. Verbinden

Kreuzen Sie in Allkin die Produkte an und was Ihre Agenten mit jedem tun dürfen, dann **Verbinden**. Bei Google:

1. Wählen Sie Ihr Konto.
2. „Google hat diese App nicht überprüft“: Es ist Ihre eigene Anwendung. Klicken Sie auf **Erweitert** (*Advanced*), dann auf **Zu Allkin (unsicher)**.
3. **Kreuzen Sie jede Berechtigung an**, die Google aufführt — ein leer gelassenes Kästchen wird Ihren Agenten später verweigert —, dann **Weiter**.

Jedes angekreuzte Produkt steht nun unter eigenem Namen in der Liste Ihrer Dienste; Sie geben es einem Agenten auf dessen Seite, wie jeden Dienst. Ein Agent, der den Kalender hat, erreicht Ihre Mails nicht.

Eine Änderung in der Google-Konsole kann fünf Minuten bis einige Stunden brauchen, bis sie gilt. Schlägt die Anmeldung gleich nach einer Änderung fehl, warten Sie etwas und versuchen Sie es erneut.

## Wenn es scheitert

- **`redirect_uri_mismatch`** — die bei Google eingetragene URI ist nicht die, die Allkin gesendet hat. Kopieren Sie die aus dem Tab „Dienst“ erneut, Zeichen für Zeichen; öffnen Sie Allkin unter mehreren Adressen, tragen Sie jede ein.
- **„Ungültige Weiterleitung: muss mit einer öffentlichen Top-Level-Domain enden“** oder **„muss https verwenden“**, beim Speichern des Clients — siehe „Bevor Sie beginnen“.
- **„Zugriff blockiert: Allkin hat den Überprüfungsprozess von Google nicht abgeschlossen“** (Fehler 403 `access_denied`) — die Anwendung steht auf Test und Ihr Konto gehört nicht zu ihren Testnutzern. Tragen Sie es ein (Schritt 4).
- **Die Verbindung endet nach einer Woche** — die Anwendung steht auf Test. Verbinden Sie sich erneut, oder veröffentlichen Sie sie (Schritt 4).
- **„App veröffentlichen“ ist ausgegraut** — der Branding-Seite fehlt die Startseite, die Datenschutzerklärung oder die autorisierte Domain (Schritt 4). Im Test zu bleiben, mit Ihrem Konto als Testnutzer, funktioniert ohne sie.
- **Ein Produkt im Fehler, „API has not been used in project… or it is disabled“** — seine API ist nicht aktiviert (Schritt 2) oder wurde in einem anderen Projekt aktiviert.
- **Ein Agent erhält einen 403, „insufficient authentication scopes“** — eine Berechtigung blieb bei Google ohne Häkchen. Kreuzen Sie die Berechtigung des Produkts in Allkin an und verbinden Sie sich erneut, mit allen Häkchen auf Googles Bildschirm.
- **`invalid_client`** — Client-ID oder Clientschlüssel ist falsch. Legen Sie einen neuen Schlüssel an (Schritt 6).
- **„Zugriff blockiert: Der Administrator Ihrer Organisation muss diese App prüfen“** (Google Workspace) — der Administrator vertraut der Anwendung in der Admin-Konsole, unter Sicherheit → API-Steuerung.

## Die Produkte

Kreuzen Sie nur an, was Ihre Agenten brauchen: „Mails lesen“ genügt einem Agenten, der nur liest. Ein Produkt an- oder abzuwählen ändert, was Google gewähren muss: Sie werden erneut zu Google geschickt, um die neue Liste zu bestätigen. Ein abgewähltes Produkt verliert seinen Dienst, und die Agenten, die ihn hatten, verlieren ihn.

## Gut zu wissen

Eine Mail senden, eine Datei freigeben und löschen verlangen jedes Mal Ihre Bestätigung, bei jedem Agenten. Ein Produkt kann weiterhin einzeln verbunden werden, mit eigenen Kennungen, über seinen eigenen Eintrag im Katalog.
