# TMDB

The Movie Database: Filme, Serien und Personen — ihre Details, ihre Besetzung, ihre Trailer und Erscheinungstermine, was im Kino oder im Fernsehen läuft, und wo sich jeder Titel in Ihrem Land ansehen lässt.

## Das Token

1. Legen Sie auf [themoviedb.org/signup](https://www.themoviedb.org/signup) ein Konto an oder melden Sie sich an, und bestätigen Sie Ihre E-Mail-Adresse.
2. Öffnen Sie **[Einstellungen → API](https://www.themoviedb.org/settings/api)** (Ihr Bild oben rechts → **Einstellungen** → **API** in der linken Spalte). Tun Sie das an einem Computer: Das Antragsformular von TMDB ist nicht für ein Telefon gemacht.
3. Beim ersten Mal lässt TMDB Sie einen Schlüssel beantragen: Akzeptieren Sie die Nutzungsbedingungen und beschreiben Sie Ihre Nutzung. Die private Nutzung ist kostenlos.
4. Die Seite zeigt dann zwei Werte. Kopieren Sie den langen, **API Read Access Token** (das Lesezugriffstoken) — nicht den kurzen **API Key** (den API-Schlüssel) — und fügen Sie ihn als Schlüssel im Tab „Service“ von Allkin ein.

## Wenn der Test fehlschlägt

`401 Invalid API key`: Der kurze **API Key** wurde statt des **API Read Access Token** eingefügt, oder das Token wurde beim Kopieren abgeschnitten. Das Token ist ein sehr langer Text, der mit `eyJ` beginnt.

## Gut zu wissen

- Ihre Agenten lesen TMDB; sie ändern nichts an Ihrem TMDB-Konto. Bewertungen, Merkliste und Listen verlangen eine Anmeldung, die dieser Service nicht vornimmt.
- Die API ist für nicht kommerzielle Nutzung kostenlos, sofern TMDB genannt wird: „This product uses the TMDB API but is not endorsed or certified by TMDB.“
- „Wo ansehen“ stammt über TMDB von JustWatch; Ihre Agenten sind angewiesen, das zu sagen. Sie erhalten die Dienste, keine direkten Links dorthin.
- Titel und Zusammenfassungen kommen in Ihrer Sprache, wenn TMDB sie hat, sonst auf Englisch.
