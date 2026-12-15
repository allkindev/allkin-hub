# TMDB

The Movie Database: films, series and people — their details, cast, trailers and release dates, what is in cinemas or on air, and where each title can be watched in your country.

## The token

1. Create an account at [themoviedb.org/signup](https://www.themoviedb.org/signup), or sign in, and confirm your e-mail address.
2. Open **[Settings → API](https://www.themoviedb.org/settings/api)** (your picture at the top right → **Settings** → **API** in the left column). Do it from a computer: TMDB's request form is not made for a phone.
3. The first time, TMDB asks you to request a key: accept the terms of use and describe your use. Personal use is free.
4. The page then shows two values. Copy the long one, **API Read Access Token** — not the short **API Key** — and paste it as the key in the *Service* tab of Allkin.

## When the test fails

`401 Invalid API key`: the short **API Key** was pasted instead of the **API Read Access Token**, or the token was cut while copying. The token is a very long text that begins with `eyJ`.

## Good to know

- Your agents read TMDB; they change nothing in your TMDB account. Ratings, watchlist and lists need a sign-in this service does not do.
- The API is free for non-commercial use, provided TMDB is credited: "This product uses the TMDB API but is not endorsed or certified by TMDB."
- "Where to watch" comes from JustWatch through TMDB; your agents are told to say so. It gives the services, not direct links to them.
- Titles and summaries come in your language when TMDB has them, in English otherwise.
