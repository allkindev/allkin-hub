# YouTube

Your channel: videos, playlists, comments, subscriptions, search.

## The application

The simplest way is the **Google** service: one sign-in for your whole Google account, where you tick this product — it then appears among your services under its own name. To connect it on its own instead:

The same Google Cloud application as every other Google service of Allkin: the one created by following steps 1 to 6 of the help of the "Google" service — a project, the API enabled, the application published, a client of type **Web application**, with the redirect URI shown on the "Service" tab copied character for character. Enter its Client ID and Client Secret here, tick the scopes, **Connect**.

Enable **YouTube Data API v3** under **Library** of the same project: a scope on a disabled API gives a refusal that does not say why.

While the consent screen is in *Testing*, only test users can authorise and the token dies after seven days: move it to *Production* for a lasting connection. See the help of "Google" for the details.

## Good to know

The daily quota is 10 000 units and a search costs 100: the agent is told to search sparingly. Editing a video and deleting ask for your confirmation. Uploads are not offered through this relay.
