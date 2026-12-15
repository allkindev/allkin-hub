# Google Drive

Deine Dateien und Ordner: suchen, lesen, exportieren, ordnen, freigeben.

## Die Anwendung

Am einfachsten über den Dienst **Google**: eine Anmeldung für das ganze Google-Konto, in der dieses Produkt angekreuzt wird; es erscheint dann unter eigenem Namen unter den Diensten. Um es stattdessen einzeln zu verbinden:

Dieselbe Google-Cloud-Anwendung wie bei jedem anderen Google-Dienst von Allkin: diejenige, die nach den Schritten 1 bis 6 der Hilfe des Dienstes „Google“ entsteht — ein Projekt, die aktivierte API, die veröffentlichte Anwendung, ein Client vom Typ **Webanwendung**, mit der im Reiter „Dienst“ gezeigten Umleitungs-URI zeichengenau kopiert. Hier Client-ID und Geheimnis eingeben, Bereiche anhaken, **Verbinden**.

Aktiviere **Google Drive API** in der **Bibliothek** desselben Projekts: Ein Bereich auf einer deaktivierten API ergibt eine Ablehnung, die nicht sagt, warum.

Solange der Zustimmungsbildschirm auf *Test* steht, können nur Testnutzer autorisieren und das Token stirbt nach sieben Tagen: Auf *Produktion* umstellen für eine dauerhafte Verbindung. Siehe die Hilfe von „Google“ für die Details.

## Gut zu wissen

„Die Dateien, die der Agent anlegt“ beschränkt ihn auf sein Eigenes; „Alle Dateien“ öffnet das ganze Drive. Freigeben und Löschen fragen nach deiner Bestätigung. Ein Agent kann auch eine seiner Dateien in Ihr Drive hochladen und dabei eine Word-, Excel- oder PowerPoint-Datei in eine Google-Datei umwandeln.
