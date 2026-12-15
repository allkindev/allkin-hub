# Google Drive

Your files and folders: search, read, export, upload, organise, share.

## The application

The simplest way is the **Google** service: one sign-in for your whole Google account, where you tick this product — it then appears among your services under its own name. To connect it on its own instead:

The same Google Cloud application as every other Google service of Allkin: the one created by following steps 1 to 6 of the help of the "Google" service — a project, the API enabled, the application published, a client of type **Web application**, with the redirect URI shown on the "Service" tab copied character for character. Enter its Client ID and Client Secret here, tick the scopes, **Connect**.

Enable **Google Drive API** under **Library** of the same project: a scope on a disabled API gives a refusal that does not say why.

While the consent screen is in *Testing*, only test users can authorise and the token dies after seven days: move it to *Production* for a lasting connection. See the help of "Google" for the details.

## Good to know

"Files the agent creates" limits it to what it made itself; "All files" opens the whole Drive. Sharing and deleting ask for your confirmation. An agent can also upload a file of its own to your Drive, and turn a Word, Excel or PowerPoint file into a Google one on the way.
