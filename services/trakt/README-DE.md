# Trakt

Was geschaut wird, laut Trakt: die Filme und Serien, die gerade angesagt, beliebt oder erwartet sind, die Kalender der Starts und Episoden, die Bewertungen — und was ein Mitglied mit öffentlichem Profil gesehen, bewertet oder auf seine Merkliste gesetzt hat, Sie eingeschlossen.

## Die Client ID

Trakt hat keinen „API-Schlüssel“: Die **Client ID** einer eigenen Anwendung übernimmt diese Rolle.

1. Öffnen Sie **[developer.trakt.tv/apps](https://developer.trakt.tv/apps)** (*My Apps*) und melden Sie sich mit Ihrem Trakt-Konto an.
2. Trakt verlangt ein verifiziertes GitHub-Konto, bevor eine Anwendung angelegt werden kann: Klicken Sie im Bereich **Developer** auf **Connect GitHub** und folgen Sie dem Bildschirm von GitHub. Das geschieht nur einmal.
3. Klicken Sie auf **Create app**. **App name**: `Allkin` (der Name ist frei). **App type**: **Development** belassen. **Redirect URIs**: Allkin verwendet keine; verlangt das Formular eine, schreiben Sie `http://localhost`. Speichern.
4. Öffnen Sie die Anwendung: Kopieren Sie unter **Credentials** die **Client ID** und fügen Sie sie als Schlüssel im Tab „Service“ von Allkin ein. Das Client Secret wird nicht gebraucht.

## Wenn der Test fehlschlägt

- `403`: Die Client ID ist falsch oder wurde beim Kopieren abgeschnitten, oder Trakt lässt die Anwendung nicht zu.
- Eine Webseite statt einer Antwort („Attention Required“): Der Schutz von Trakt hat die Adresse Ihrer Maschine abgelehnt. Versuchen Sie es später erneut.

## Gut zu wissen

- **Nur Lesen.** Als gesehen markieren, auf die Merkliste setzen, bewerten: All das verlangt eine Anmeldung bei Trakt, die dieser Service nicht vornimmt. Ihre Agenten sagen das, statt es zu versuchen.
- **Ihre eigenen Listen** werden aus Ihrem öffentlichen Profil gelesen: Nennen Sie dem Agenten Ihren Trakt-Benutzernamen. Haben Sie Ihr Profil privat gestellt, lehnt Trakt ab (`401`).
- Die Statistiken eines Profils sind nur für Trakt-VIP-Mitglieder echt.
- 500 Aufrufe je fünf Minuten: weit mehr, als ein Gespräch braucht.
- Die Bedingungen von Trakt: Ein Werkzeug für Sie selbst ist eine *Development*-Anwendung und bleibt es; die Daten von Trakt dürfen nicht der Piraterie dienen. Eine Anwendung „uses Trakt but is not endorsed or certified by Trakt“.
