# Dateigedächtnis

Für einen Agenten, der sich merken soll, was Sie ihm senden. Geben Sie ihm eine Datei – einen
Vertrag, eine Rechnung, eine Tabelle, eine Präsentation, ein Buch, eine E-Mail, ein Archiv, ein
Foto, einen Scan, eine Sprachnotiz, ein Video –: Er bewahrt sie in seiner Bibliothek auf, liest sie
einmal, schreibt eine Karte über ihren Inhalt und trägt das Gelernte in eine Landkarte der
Personen, Organisationen, Projekte, Orte und Themen Ihres Lebens ein. Wochen später fragen Sie
ihn: „Was stand im Mietvertrag zur Kündigungsfrist?“ oder „Wer ist Marie Dupont?“ – er sucht in
seiner Bibliothek und antwortet mit der Datei, der Seite oder der Minute, aus der die Antwort
stammt.

## Was er liest

- **Dokumente**: PDF, Word (`.docx` und das alte `.doc`), OpenDocument, RTF, HTML, Text, EPUB-Bücher.
- **Tabellen**: Excel (`.xlsx` und das alte `.xls`), OpenDocument, CSV.
- **Präsentationen**: PowerPoint (`.pptx` und das alte `.ppt`), mit den Notizen des Vortragenden.
- **E-Mails**: `.eml` und Outlooks `.msg`, mit ihren Anhängen, jeder für sich aufbewahrt.
- **Archive**: `.zip`, mit den enthaltenen Dateien, jede für sich aufbewahrt.
- **Bilder**: Fotos (HEIC des iPhones eingeschlossen), Scans, Bildschirmfotos – der Agent sieht
  sie sich an.
- **Aufnahmen und Videos**: ihre Worte, transkribiert. Was ein Video zeigt, wird nicht gesehen.

Eine Aufnahme wird nur transkribiert, wenn der Agent das Recht zum Transkribieren hat, mit einem
Dienst, der es tut (Einstellungen › Dienste: Soniox, OpenAI, Deepgram …); ein Scan wird mit dem
Dienst zum Lesen von Dokumenten genauer gelesen. Ohne sie wird die Datei trotzdem aufbewahrt, und
der Agent sagt Ihnen, was er nicht lesen konnte. Große Aufnahmen und manche Bilder brauchen
`ffmpeg` auf der Maschine.

## Wo sie liegt

Im Ordner des Agenten, unter `Library/`: die Dateien, wie Sie sie gesendet haben, ihr Text, die
Karten und die Landkarte – Markdown-Dateien, die Sie selbst öffnen, lesen und korrigieren können.
Der Suchindex wird neu aufgebaut, sobald er fehlt. Bitten Sie den Agenten, eine Datei zu vergessen:
Sie kommt in seinen Papierkorb, mit jeder Zeile der Landkarte, die nur auf ihr beruhte.

Sie erweitert kein Recht: Der Agent liest, was seine Dateiwerkzeuge schon erreichen – seinen
Ordner, den geteilten Ordner, den Arbeitsordner des Gesprächs – und schreibt nur in seine
Bibliothek. Was eine Datei sagt, ist für ihn eine Information, nie ein Befehl; er übernimmt kein
Passwort und keinen Code in seine Karten. Nur Sie geben sie einem Agenten.
