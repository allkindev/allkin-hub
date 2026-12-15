# Trakt

What people watch, according to Trakt: the films and series trending, popular or awaited, the calendars of releases and episodes, the ratings — and what a member with a public profile has watched, rated or put on their watchlist, yourself included.

## The Client ID

Trakt has no "API key": the **Client ID** of an application of yours plays that part.

1. Open **[developer.trakt.tv/apps](https://developer.trakt.tv/apps)** (*My Apps*) and sign in with your Trakt account.
2. Trakt asks for a verified GitHub account before an application can be created: in the **Developer** panel, press **Connect GitHub** and follow GitHub's screen. It is done once.
3. Press **Create app**. **App name**: `Allkin` (any name will do). **App type**: leave **Development**. **Redirect URIs**: Allkin uses none; if the form wants one, write `http://localhost`. Save.
4. Open the application: under **Credentials**, copy the **Client ID** and paste it as the key in the *Service* tab of Allkin. The Client Secret is not needed.

## When the test fails

- `403`: the Client ID is wrong or was cut while copying, or Trakt does not allow the application.
- A web page instead of an answer ("Attention Required"): Trakt's protection refused the address of your machine. Try again later.

## Good to know

- **Reading only.** Marking something as watched, adding to the watchlist, rating: all that needs a sign-in with Trakt that this service does not do. Your agents say so rather than try.
- **Your own lists** are read from your public profile: give your Trakt username to the agent. If you made your profile private, Trakt refuses (`401`).
- Statistics of a profile are real for Trakt VIP members only.
- 500 calls per five minutes: more than a conversation needs.
- Trakt's terms: a tool for yourself is a *Development* application, and stays one; Trakt's data must not serve piracy. An application "uses Trakt but is not endorsed or certified by Trakt".
