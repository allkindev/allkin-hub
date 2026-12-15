# Google Sheets

Spreadsheets: read ranges, write, append rows, add sheets.

## The application

The simplest way is the **Google** service: one sign-in for your whole Google account, where you tick this product — it then appears among your services under its own name. To connect it on its own instead:

The same Google Cloud application as every other Google service of Allkin: the one created by following steps 1 to 6 of the help of the "Google" service — a project, the API enabled, the application published, a client of type **Web application**, with the redirect URI shown on the "Service" tab copied character for character. Enter its Client ID and Client Secret here, tick the scopes, **Connect**.

Enable **Google Sheets API** under **Library** of the same project: a scope on a disabled API gives a refusal that does not say why.

While the consent screen is in *Testing*, only test users can authorise and the token dies after seven days: move it to *Production* for a lasting connection. See the help of "Google" for the details.

## Good to know

The connection test cannot call Sheets without a spreadsheet: the token is checked at "Connect" instead. Clearing a range asks for your confirmation. Finding a spreadsheet is Google Drive's job.
