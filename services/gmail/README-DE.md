# Gmail

Ihr Gmail-Postfach: lesen, suchen, labeln, Entwürfe schreiben, antworten und senden — mit Anhängen.

## Verbinden

Am einfachsten über den Dienst **Google**: eine Anmeldung für Ihr ganzes Google-Konto, in der Sie Gmail ankreuzen und was Ihre Agenten darin tun dürfen. Gmail erscheint dann unter eigenem Namen unter Ihren Diensten. Siehe die Hilfe zu „Google“.

Gmail lässt sich auch einzeln verbinden, hier, mit derselben Google-Cloud-Anwendung wie alle Google-Dienste; sie entsteht nach den Schritten 1 bis 6 der Hilfe des Dienstes „Google“ — ein Projekt, die aktivierte API, die veröffentlichte Anwendung, ein Client vom Typ **Webanwendung**, mit der Weiterleitungs-URI aus dem Tab „Dienst“, Zeichen für Zeichen kopiert. Tragen Sie Client-ID und Clientschlüssel ein, kreuzen Sie die Berechtigungen an, **Verbinden**.

In beiden Fällen aktivieren Sie **Gmail API** in der **Bibliothek** des Projekts.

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
