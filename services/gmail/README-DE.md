# Gmail

Ihr Gmail-Postfach: lesen, suchen, labeln, Entwürfe schreiben, antworten und senden — mit Anhängen.

## Verbinden: die Google-Zugangsdaten, Schritt für Schritt

Google verlangt von jeder Anwendung eigene Kennungen — eine **Client-ID** und einen **Clientschlüssel** —, die Sie selbst in Google Cloud anlegen. Das ist kostenlos, dauert zehn Minuten, und dieselben zwei dienen allen Google-Diensten von Allkin: Haben Sie sie schon, aktivieren Sie diese API (Schritt 2) und gehen Sie zu Schritt 7.

Um Ihr ganzes Google-Konto auf einmal zu verbinden — Gmail, Kalender, Drive … —, nutzen Sie stattdessen den Dienst **Google** des Katalogs: dieselben Schritte, dieselben Kennungen, und dort kreuzen Sie die Produkte an.

Die Beschriftungen der Google-Konsole ändern sich von Version zu Version: Weicht eine ab, halten Sie sich an den Link und an den englischen Namen in Klammern.

### Bevor Sie beginnen: die Adresse von Allkin

Sehen Sie sich die Weiterleitungs-URI im Tab „Dienst“ an. Google nimmt nur zwei Arten von Adressen an:

- **`https://` mit einem echten Domainnamen** — `https://allkin.beispiel.de/api/services/oauth/callback`, oder der HTTPS-Name, den Tailscale der Maschine gibt;
- **`http://localhost`** — `http://localhost:9191/api/services/oauth/callback`.

Alles andere wird beim Speichern abgelehnt: eine IP-Adresse (`http://192.168.1.20:9191/…`), der bloße Name einer Maschine (`http://mein-server:9191/…`), ein Name auf `.local`. Zeigt der Tab „Dienst“ eine solche Adresse, öffnen Sie Allkin für die Dauer der Anmeldung anders:

- über seine `https://`-Adresse, falls es eine hat;
- oder über `localhost`: auf der Maschine selbst, oder von Ihrem Computer aus mit einem SSH-Tunnel — `ssh -L 9191:localhost:9191 allkin@ihr-server`, dann `http://localhost:9191` öffnen.

Nach der Verbindung kehren Sie zu Ihrer gewohnten Adresse zurück: Nur die Anmeldung braucht diese.

### 1. Ein Projekt anlegen

Öffnen Sie **[console.cloud.google.com/projectcreate](https://console.cloud.google.com/projectcreate)**, benennen Sie das Projekt (`Allkin`) und klicken Sie auf **Erstellen** (*Create*).

Prüfen Sie danach den Namen in der Projektauswahl oben auf der Seite: Die Konsole bleibt oft bei einem anderen Projekt, und alles Folgende muss in diesem geschehen.

### 2. Die API aktivieren

Öffnen Sie **[Gmail API](https://console.cloud.google.com/apis/library/gmail.googleapis.com)** und klicken Sie auf **Aktivieren** (*Enable*). Prüfen Sie zuvor, dass oben auf der Seite das eben angelegte Projekt genannt ist.

### 3. Die Anwendung beschreiben

Öffnen Sie **[console.cloud.google.com/auth/overview](https://console.cloud.google.com/auth/overview)** und klicken Sie auf **Jetzt starten** (*Get started*):

1. **App-Informationen** (*App information*) — App-Name: `Allkin`. Support-E-Mail für Nutzer: Ihre eigene Adresse. **Weiter**.
2. **Zielgruppe** (*Audience*) — wählen Sie **Extern** (*External*). (**Intern** gibt es nur mit Google Workspace; wählen Sie es, wenn sich nur Ihre Organisation anmeldet: Schritt 4 und der Warnbildschirm entfallen dann.) **Weiter**.
3. **Kontaktdaten** (*Contact information*) — noch einmal Ihre Adresse. **Weiter**.
4. Kreuzen Sie die Zustimmung zur Richtlinie an, **Weiter**, dann **Erstellen**.

Unter „Datenzugriff“ (*Data access*) ist nichts auszufüllen: Allkin fordert bei Google die Berechtigungen der Produkte an, die Sie ankreuzen.

### 4. Ihrem Konto die Anmeldung erlauben

Öffnen Sie **[console.cloud.google.com/auth/audience](https://console.cloud.google.com/auth/audience)** (*Audience*). Unter „Veröffentlichungsstatus“ (*Publishing status*) steht die Anwendung auf **Test** (*Testing*), und noch kann sich niemand anmelden. Es gibt zwei Auswege; der erste dauert eine Minute.

**Der schnelle Weg — im Test bleiben.** Klicken Sie auf derselben Seite unter **Testnutzer** (*Test users*) auf **Nutzer hinzufügen** (*Add users*), tragen Sie die Adresse Ihres Google-Kontos ein, **Speichern**. Sie können sich sofort verbinden. Der Preis: Google beendet die Verbindung alle sieben Tage, und Sie klicken in Allkin erneut auf **Verbinden**.

**Der dauerhafte Weg — veröffentlichen.** Die Schaltfläche **App veröffentlichen** (*Publish app*) bleibt ausgegraut, mit einem Hinweis auf die Branding-Seite, solange Google nicht die Adresse einer eigenen Website von Ihnen hat:

1. Öffnen Sie **[console.cloud.google.com/auth/branding](https://console.cloud.google.com/auth/branding)** (*Branding*).
2. **Startseite der Anwendung** (*Application home page*) und **Datenschutzerklärung der Anwendung** (*Application privacy policy*): die Adresse einer öffentlichen Seite einer Website, die Ihnen gehört — dieselbe Adresse in beiden wird angenommen. Lassen Sie die Nutzungsbedingungen (*Application terms of service*) und das Logo leer (ein Logo schickt die Anwendung in Googles Überprüfung).
3. **Autorisierte Domains** (*Authorized domains*): die Domain dieser Adresse (`beispiel.de`).
4. **Speichern**, zurück zur Zielgruppen-Seite, **App veröffentlichen**, dann **Bestätigen**: Sie steht nun auf **In Produktion** (*In production*).

Keine eigene Website: Nehmen Sie den schnellen Weg. Für Ihre eigene Nutzung ist keine Überprüfung durch Google nötig; Google zeigt bei der Anmeldung lediglich einen Warnbildschirm (Schritt 7), im Test wie in Produktion.

### 5. Den Client anlegen

Öffnen Sie **[console.cloud.google.com/auth/clients](https://console.cloud.google.com/auth/clients)** und klicken Sie auf **Client erstellen** (*Create client*):

1. **Anwendungstyp** (*Application type*): **Webanwendung** (*Web application*).
2. **Name**: `Allkin`.
3. Klicken Sie unter **Autorisierte Weiterleitungs-URIs** (*Authorized redirect URIs*) auf **URI hinzufügen** (*Add URI*) und fügen Sie die Weiterleitungs-URI aus dem Tab „Dienst“ **exakt** ein — Protokoll, Port, kein Schrägstrich am Ende. Lassen Sie „Autorisierte JavaScript-Quellen“ leer und „Use this client for an AI-powered agent“ ohne Häkchen.
4. **Erstellen**.

### 6. Client-ID und Clientschlüssel kopieren

Google zeigt beide in einem Fenster. **Kopieren Sie den Clientschlüssel sofort: Er wird nur dieses eine Mal gezeigt.** Tragen Sie Client-ID und Clientschlüssel im Tab „Dienst“ von Allkin ein.

Ein verlorener Clientschlüssel: Öffnen Sie den Client in der Liste, **Schlüssel hinzufügen** (*Add secret*), kopieren Sie den neuen und ersetzen Sie ihn in Allkin.

### 7. Verbinden

Kreuzen Sie im Tab „Dienst“ dieses Dienstes an, was Ihre Agenten tun dürfen, dann **Verbinden**. Bei Google:

1. Wählen Sie Ihr Konto.
2. „Google hat diese App nicht überprüft“: Es ist Ihre eigene Anwendung. Klicken Sie auf **Erweitert** (*Advanced*), dann auf **Zu Allkin (unsicher)**.
3. **Kreuzen Sie jede Berechtigung an**, die Google aufführt — ein leer gelassenes Kästchen wird Ihren Agenten später verweigert —, dann **Weiter**.

Der Dienst ist nun verbunden; Sie geben ihn einem Agenten auf dessen Seite.

Eine Änderung in der Google-Konsole kann fünf Minuten bis einige Stunden brauchen, bis sie gilt. Schlägt die Anmeldung gleich nach einer Änderung fehl, warten Sie etwas und versuchen Sie es erneut.

### Wenn es scheitert

- **`redirect_uri_mismatch`** — die bei Google eingetragene URI ist nicht die, die Allkin gesendet hat. Kopieren Sie die aus dem Tab „Dienst“ erneut, Zeichen für Zeichen; öffnen Sie Allkin unter mehreren Adressen, tragen Sie jede ein.
- **„Ungültige Weiterleitung: muss mit einer öffentlichen Top-Level-Domain enden“** oder **„muss https verwenden“**, beim Speichern des Clients — siehe „Bevor Sie beginnen“.
- **„Zugriff blockiert: Allkin hat den Überprüfungsprozess von Google nicht abgeschlossen“** (Fehler 403 `access_denied`) — die Anwendung steht auf Test und Ihr Konto gehört nicht zu ihren Testnutzern. Tragen Sie es ein (Schritt 4).
- **Die Verbindung endet nach einer Woche** — die Anwendung steht auf Test. Verbinden Sie sich erneut, oder veröffentlichen Sie sie (Schritt 4).
- **„App veröffentlichen“ ist ausgegraut** — der Branding-Seite fehlt die Startseite, die Datenschutzerklärung oder die autorisierte Domain (Schritt 4). Im Test zu bleiben, mit Ihrem Konto als Testnutzer, funktioniert ohne sie.
- **Ein Produkt im Fehler, „API has not been used in project… or it is disabled“** — seine API ist nicht aktiviert (Schritt 2) oder wurde in einem anderen Projekt aktiviert.
- **Ein Agent erhält einen 403, „insufficient authentication scopes“** — eine Berechtigung blieb bei Google ohne Häkchen. Kreuzen Sie die Berechtigung des Produkts in Allkin an und verbinden Sie sich erneut, mit allen Häkchen auf Googles Bildschirm.
- **`invalid_client`** — Client-ID oder Clientschlüssel ist falsch. Legen Sie einen neuen Schlüssel an (Schritt 6).
- **„Zugriff blockiert: Der Administrator Ihrer Organisation muss diese App prüfen“** (Google Workspace) — der Administrator vertraut der Anwendung in der Admin-Konsole, unter Sicherheit → API-Steuerung.

## Die Berechtigungen

- **Mails lesen**: genügt einem Agenten, der sortiert, zusammenfasst oder Ihre Fragen beantwortet.
- **Lesen, labeln, archivieren, Entwürfe schreiben und senden**: das ganze Postfach, außer endgültig löschen.
- **Entwürfe schreiben und senden**, **Nur senden**: für einen Agenten, der schreibt, ohne Ihre Mails zu lesen.
- **Filter, Signatur, Abwesenheitsnotiz**: die Einstellungen des Postfachs.

## Was ein Agent damit tut

Er liest eine Nachricht als Text, speichert einen Anhang in seinen Dateien und schreibt eine Mail mit Anhängen aus seinen Dateien. Bitten Sie ihn um einen **Entwurf**, wenn Sie lesen möchten, bevor etwas rausgeht: Der Entwurf wartet in Gmail, und Sie senden ihn selbst.

## Schutzvorkehrungen

Senden — eine Mail oder einen Entwurf —, einen Filter anlegen, eine Einstellung ändern und endgültig löschen verlangen jeweils Ihre Bestätigung; einem anderen Konto Zugriff auf das Postfach zu geben, wird jedem Agenten verweigert. Der Schalter „nur lesen bei den Diensten“ eines Agenten schließt jedes Schreiben.

## Wenn eine Mail eingeht

Eine Aktion kann einen Agenten wecken, wenn eine Mail dieses Postfach erreicht: Wählen Sie auf der Seite einer Aktion das Ereignis „E-Mail eingegangen“, dann das Postfach. Allkin sieht dann alle zwei Minuten in den Posteingang.
