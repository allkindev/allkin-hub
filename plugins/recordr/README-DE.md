# Recorder

Nimmt eine Besprechung, einen Anruf oder eine Notiz an dich selbst auf, schreibt mit, was gesagt
wird, und trennt die Sprecher: ein Block pro Redebeitrag, eine Farbe pro Stimme. Der Ton kann zum
Wiederanhören behalten werden; jede Aufnahme findet sich über ihre Wörter, ihre Etiketten und ihre
Marker wieder und geht für ein Protokoll an einen deiner Agenten. Die Erkennung übernimmt ein mit
Allkin verbundener **Audiodienst** — derzeit [Soniox](https://soniox.com), ein nutzungsabhängig
abgerechneter Onlinedienst.

Recorder hieß bis Version 1.0.10 Recordr. Seine Aufnahmen sind dieselben; sie stehen alle in der
Bibliothek.

## Erste Schritte

1. **Dienste › Hinzufügen › Soniox**: Füge den API-Schlüssel ein, den du auf
   [console.soniox.com](https://console.soniox.com) erstellt hast. Den Schlüssel bewahrt Allkin
   auf, nicht die Integration.
2. Erteile auf der Seite der Integration die Rechte **Netzwerk** und **Oberfläche**, wähle diesen
   Dienst unter **Audiodienst**, setze den Haken bei **Start als Dienst erlauben**, speichere und
   lade die Seite neu.
3. Öffne **Recorder** über das Systemfenster (das Logo), drücke **Neue Aufnahme**, dann
   **Aufnehmen**, und erlaube das Mikrofon, wenn der Browser fragt.

## Das Mikrofon braucht HTTPS

Ein Browser gibt das Mikrofon nur einer Seite, die über **HTTPS** (oder auf `localhost`)
ausgeliefert wird. Allkin unter `http://192.168.x.x:9191` bekommt es nicht: Nutze seine
HTTPS-Adresse (`tailscale serve`, Caddy…). Recorder sagt es, wenn das der Fall ist.

## Die Bibliothek

Die Seite öffnet sich mit deinen Aufnahmen, Tag für Tag: der Titel, die ersten Worte, die
Etiketten, die Stimmen, die Uhrzeit, die Dauer und zwei Zeichen — der Ton wurde behalten, die
Aufnahme wurde an einen Agenten gesendet.

- **In allem Gesagten suchen** — das Feld der Leiste liest den Text aller Aufnahmen, ihre Titel,
  ihre Etiketten und ihre Marker; jede Zeile zeigt dann die gefundene Stelle und wie oft.
- **Alle / Mit Ton / Nicht gesendet**, **Etiketten**, **Nach Datum / Dauer / Titel** — um die
  Liste einzugrenzen und zu ordnen.
- Ein Klick öffnet eine Aufnahme; „⋯“ öffnet sie, sendet sie an einen Agenten oder löscht sie.
- Der Fuß zählt die Aufnahmen, die Sprechzeit und den behaltenen Ton und trägt **Neue Aufnahme**.

## Neue Aufnahme

Das Fenster fragt, woher der Ton kommt und was damit geschehen soll. Seine Einstellungen gelten
auch beim nächsten Mal, auf allen deinen Geräten.

- **Mikrofon**, **Ton des Computers** oder **Beides** — der Ton des Computers ist ein Tab oder ein
  Fenster, das du mit seinem Ton teilst (ein Videoanruf): Der Browser zeigt seine eigene Auswahl.
  Chrome und Edge auf einem Computer können das; andere Browser – Firefox, Safari, Allkin Client
  auf einem Mac – teilen nur das Bild, und Telefone bieten nur das Mikrofon an. Schalte den Ton in
  der Auswahl ein, bevor du bestätigst. **Auf einem Mac** braucht der Ton eines Fensters oder des
  ganzen Bildschirms ein aktuelles Chrome und ein aktuelles macOS; bietet die Auswahl ihn nicht
  an, öffne das Video oder den Anruf in einem Chrome-Tab und teile diesen Tab. Kommt die Freigabe
  ohne Ton, wird nichts aufgenommen: Das Fenster kommt zurück und sagt es.
- **Mikrofon** — welches, mit seinem Pegel: Er bewegt sich, wenn du sprichst. **Geräusche
  dämpfen** bittet den Browser, Tastatur, Lüftung und den Hall des Raums zu dämpfen.
- **Ton behalten** — etwa 30 MB pro Stunde, auf Allkins Maschine. **Ton löschen nach** 30 Tagen,
  90 Tagen oder einem Jahr: Der Text bleibt.
- **Automatischer Stopp** — nach 2, 5 oder 15 Minuten ohne ein Wort: Der Audiodienst berechnet die
  Verbindungsdauer, Stille inbegriffen.
- **Gesprochene Sprache** — angegeben verbessert sie die Erkennung; „Automatisch“ lässt den Dienst
  sie erkennen.
- **Vokabular** — Eigennamen und Fachbegriffe, die der Dienst erkennen soll.
- **Beim Stoppen** — den Text für ein Protokoll an einen Agenten senden und ihn in den
  freigegebenen Ordner kopieren.

## Während der Aufnahme

Die laufende Aufnahme steht am Kopf der Bibliothek auf einer dunklen Karte — ihr Zustand, ihre
letzten Worte, der gehörte Ton, ihre Dauer — mit **Marker**, **Pause** und **Stopp**; **Öffnen**
zeigt ihren Text, während er eintrifft. Die grauen Wörter sind noch nicht endgültig: Der Dienst
kann sie ein, zwei Sekunden lang korrigieren.

- **Marker** — die Fahne oder die Taste **M** markiert den Moment. Ein Marker wird danach per
  Klick benannt; er erscheint im Text und auf dem Player.
- **Pause** — oder die Leertaste. Eine Pause hält die Verbindung (und die Nummerierung der
  Stimmen); nach zehn Minuten wird sie gelöst, und das Fortsetzen öffnet eine neue.
- **Sie läuft im Hintergrund weiter** — du kannst zu einem anderen Tab von Allkin, des Browsers
  oder zu einem anderen Fenster wechseln. Das Schließen des Tabs von Recorder stoppt die Aufnahme,
  die gespeichert wird.
- **Automatische Wiederverbindung** — fällt die Verbindung zum Audiodienst aus, stellt Recorder
  sie selbst wieder her (höchstens fünf Minuten lang). Eine Linie „Zuhören fortgesetzt“ markiert
  die Stelle: Der Dienst nummeriert die Stimmen dann neu.

## Eine Aufnahme

- **Stimmen** — der Dienst unterscheidet die Stimmen; er weiß nicht, wer spricht. Ein Klick auf
  „Sprecher 1“ benennt die Stimme überall, sagt „Das bin ich“ oder **führt** sie mit einer anderen
  **zusammen**, wenn der Dienst eine Person für zwei gehalten hat.
- **Player** — wenn der Ton behalten wurde: Abspielen, ± 10 s, Geschwindigkeit und die ganze
  Aufnahme als Welle zum Hineinklicken. Ein Klick auf die Zeit eines Redebeitrags spielt ab dort;
  der gehörte Redebeitrag ist hervorgehoben.
- **Korrigieren** — ein Klick in einen Text erlaubt, ihn zu korrigieren: Enter behält die
  Änderung, Escape verwirft sie. Ein geleerter Text entfernt den Redebeitrag.
- **Suchen** — das Feld der Leiste (oder Strg/⌘ + F) sucht in dieser Aufnahme; Enter geht zum
  nächsten Treffer.
- **Etiketten** — „+ Etikett“ ordnet die Aufnahme ein; die Bibliothek filtert nach Etikett.
- **Exportieren** — Markdown (`.md`), reiner Text (`.txt`) oder Untertitel (`.srt`), den Text
  kopieren oder eine Markdown-Datei in den freigegebenen Ordner kopieren (`recordr/`), den alle
  Agenten lesen.
- **⋯** — Zeiten ein- oder ausblenden, nur den Ton löschen, die Aufnahme löschen.

## An einen Agenten senden

**An einen Agenten senden** fragt, an wen und wozu — ein Protokoll, eine Aufgabenliste, eine
Nachfass-E-Mail, wörtliche Zitate oder eine eigene Bitte — und sendet den Text mit seinen Namen,
seinen Zeiten und seinen Markern in die Unterhaltung dieses Agenten, die sich neben der Seite
öffnet. Der Agent behält genau die Rechte seiner Seite und erhält nie den Ton.

## Wohin der Ton geht, wo der Schlüssel bleibt

Der Schlüssel des Audiodienstes verlässt Allkin nicht. Für jede Aufnahme bittet Recorder Allkin um
einen **temporären Schlüssel** (zwei Minuten, die Zeit, die Verbindung zu öffnen); der zu
transkribierende Ton geht dann vom Browser direkt zum Dienst. Den Ton, den du behältst, nimmt der
Browser auf und sendet ihn Stück für Stück an Allkins Maschine
(`plugin-data/recordr/data/audio/`), neben die Texte (`plugin-data/recordr/data/transcripts/`).
Die Integration selbst sieht keinen Schlüssel.

## Grenzen

- **Das Schließen des Tabs von Recorder oder das Neuladen der Seite stoppt die Aufnahme.** Was
  transkribiert und aufgenommen wurde, ist bereits gespeichert.
- **Ein einziges Mikrofon für mehrere Personen**: Wenn man sich ins Wort fällt oder weit vom
  Mikrofon sitzt, irrt die Zuordnung. Ein Tischmikrofon in der Mitte hilft sehr.
- **Auf einem Telefon** muss der Bildschirm an und der Browser im Vordergrund bleiben: Recorder
  bittet das System, den Bildschirm nicht zu sperren, doch im Energiesparmodus kann es ablehnen,
  und ein Telefon schaltet das Mikrofon eines Browsers im Hintergrund ab.
- **Eine Aufnahme von mehreren Stunden**: Der Player liest den ganzen Ton einmal, um seine Dauer
  zu finden.
- **Soniox berechnet die Verbindungsdauer**, Pause inbegriffen (daher das Lösen nach zehn
  Minuten), und eine Verbindung dauert höchstens fünf Stunden; danach öffnet Recorder eine neue.
- **Vertraulichkeit**: Der Ton geht vom Browser zum Audiodienst. Personen aufzunehmen setzt ihr
  Einverständnis voraus.

## Einstellungen

| Einstellung | Aufgabe |
|---|---|
| Lokaler Port | Port des Dienstes auf `127.0.0.1`; nur ändern, wenn er schon belegt ist. |
| Audiodienst | Der verbundene Dienst, der transkribiert (unter **Dienste** hinzugefügt). Pflicht. |
| Modell | Leer = das Standard-Echtzeitmodell des Dienstes; sonst sein genauer Name. |

Die gesprochene Sprache wird im Fenster „Neue Aufnahme“ gewählt.

## Angeforderte Rechte

- **Netzwerk** — der Dienst lauscht auf einem lokalen Port, um die Aufnahmen aufzubewahren.
- **Oberfläche** — die Seite von Recorder: ihr Tab und ihr Eintrag im Systemfenster.

## Wenn es nicht funktioniert

- **„Der Dienst von Recorder läuft nicht“** — öffne die Seite der Integration: Dort stehen sein
  Zustand, sein Protokoll und die Schaltfläche Neu starten.
- **„Kein Audiodienst gewählt“** — füge Soniox unter Dienste hinzu und wähle ihn in den
  Einstellungen der Integration.
- **Es wird nichts geschrieben** — prüfe den Pegel des Mikrofons im Fenster „Neue Aufnahme“ und
  das Guthaben des Kontos beim Audiodienst.
