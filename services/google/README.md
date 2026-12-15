# Google

One sign-in for your whole Google account. You connect once, tick the products your agents may use — Gmail, Calendar, Drive, Docs, Sheets, Slides, Forms, Tasks, Contacts, YouTube — and each product ticked becomes a service of its own, which you give to your agents one by one.

Google asks every application for its own identifiers; Allkin has none to lend you, so you create a small application of your own in Google Cloud. It is free, it takes ten minutes, and it is done once. The links below open each screen directly.

## Before you start: the address of Allkin

Look at the redirect URI shown on the "Service" tab. Google only accepts two kinds of address:

- **`https://` with a real domain name** — `https://allkin.example.com/api/services/oauth/callback`, or the HTTPS name Tailscale gives the machine;
- **`http://localhost`** — `http://localhost:9191/api/services/oauth/callback`.

Anything else is refused when you save it: an IP address (`http://192.168.1.20:9191/…`), the bare name of a machine (`http://my-server:9191/…`), a `.local` name. If that is what the "Service" tab shows, open Allkin another way for the time of the sign-in:

- by its `https://` address, if it has one;
- or through `localhost`: on the machine itself, or from your computer with an SSH tunnel — `ssh -L 9191:localhost:9191 allkin@your-server`, then open `http://localhost:9191`.

Once connected, go back to your usual address: only the sign-in needs this one.

## 1. Create a project

Open **[console.cloud.google.com/projectcreate](https://console.cloud.google.com/projectcreate)**, name the project (`Allkin`), click **Create**.

Then check the name shown in the project selector, at the top of the page: the console often stays on another project, and everything that follows must be done in this one.

## 2. Enable the APIs

Each product is a separate API. Open the link of each product you will tick and click **Enable**:

- [Gmail](https://console.cloud.google.com/apis/library/gmail.googleapis.com)
- [Calendar](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com)
- [Drive](https://console.cloud.google.com/apis/library/drive.googleapis.com)
- [Docs](https://console.cloud.google.com/apis/library/docs.googleapis.com)
- [Sheets](https://console.cloud.google.com/apis/library/sheets.googleapis.com)
- [Slides](https://console.cloud.google.com/apis/library/slides.googleapis.com)
- [Forms](https://console.cloud.google.com/apis/library/forms.googleapis.com)
- [Tasks](https://console.cloud.google.com/apis/library/tasks.googleapis.com)
- [Contacts (People API)](https://console.cloud.google.com/apis/library/people.googleapis.com)
- [YouTube](https://console.cloud.google.com/apis/library/youtube.googleapis.com)

A product ticked in Allkin whose API is not enabled shows as an error on its own service, with Google's message and the link that enables it.

## 3. Describe the application

Open **[console.cloud.google.com/auth/overview](https://console.cloud.google.com/auth/overview)** and click **Get started**:

1. **App information** — App name: `Allkin`. User support email: your own address. **Next**.
2. **Audience** — choose **External**. (**Internal** only exists with Google Workspace; choose it if only your organisation will sign in: step 4 and the warning screen then disappear.) **Next**.
3. **Contact information** — your address again. **Next**.
4. Tick the agreement, **Continue**, then **Create**.

Nothing to fill in under "Data access": Allkin asks Google for the permissions of the products you tick.

## 4. Let your account sign in

Open **[console.cloud.google.com/auth/audience](https://console.cloud.google.com/auth/audience)**. Under "Publishing status" the application is in **Testing**, and nobody can sign in yet. There are two ways out; the first takes a minute.

**The quick way — stay in Testing.** On the same page, under **Test users**, click **Add users**, type the address of your Google account, **Save**. You can connect at once. The price: Google ends the connection every seven days, and you click **Connect** again in Allkin.

**The lasting way — publish.** The **Publish app** button stays greyed out, with "To publish your app, you must complete its configuration on the Branding page", until Google has the address of a site of yours:

1. Open **[console.cloud.google.com/auth/branding](https://console.cloud.google.com/auth/branding)**.
2. **Application home page** and **Application privacy policy**: the address of a public page of a site you own — the same address in both is accepted. Leave "Application terms of service" and the logo empty (a logo sends the application to Google's verification).
3. **Authorized domains**: the domain of that address (`example.com`).
4. **Save**, go back to the Audience page, **Publish app**, then **Confirm**: it now reads **In production**.

No site of your own: take the quick way. No verification by Google is needed for your own use; Google simply shows a warning screen at the sign-in (step 7), in Testing and in production alike.

## 5. Create the client

Open **[console.cloud.google.com/auth/clients](https://console.cloud.google.com/auth/clients)** and click **Create client**:

1. **Application type**: **Web application**.
2. **Name**: `Allkin`.
3. Under **Authorized redirect URIs**, click **Add URI** and paste the redirect URI of the "Service" tab, **exactly** — protocol, port, no trailing slash. Leave "Authorized JavaScript origins" empty, and "Use this client for an AI-powered agent" unticked.
4. **Create**.

## 6. Copy the Client ID and the Client secret

Google shows both in a window. **Copy the secret now: it is shown only this once.** Paste the Client ID and the Client secret on the "Service" tab of Allkin.

A secret lost: open the client in the list, **Add secret**, copy the new one, and replace it in Allkin.

## 7. Connect

In Allkin, tick the products and what your agents may do with each, then **Connect**. At Google:

1. Choose your account.
2. "Google hasn't verified this app": it is your own application. Click **Advanced**, then **Go to Allkin (unsafe)**.
3. **Tick every permission** Google lists — one left unticked is refused to your agents later — then **Continue**.

Each product ticked is now in the list of your services under its own name; you give it to an agent from the agent's page, like any service. An agent that has Calendar does not reach your mail.

A change made in the Google console can take from five minutes to a few hours to apply. If the sign-in fails right after a change, wait a little and try again.

## When it fails

- **`redirect_uri_mismatch`** — the URI declared at Google is not the one Allkin sent. Copy the one of the "Service" tab again, character for character; if you open Allkin under several addresses, declare each one.
- **"Invalid redirect: must end with a public top-level domain"** or **"must use https"**, when saving the client — see "Before you start".
- **"Access blocked: Allkin has not completed the Google verification process"** (error 403 `access_denied`) — the application is in Testing and your account is not among its test users. Add it (step 4).
- **The connection stops after a week** — the application is in Testing. Connect again, or publish it (step 4).
- **"Publish app" is greyed out** — the Branding page lacks the home page, the privacy policy or the authorized domain (step 4). Staying in Testing with your account as a test user works without them.
- **A product in error, "API has not been used in project… or it is disabled"** — its API is not enabled (step 2), or was enabled in another project.
- **An agent gets a 403, "insufficient authentication scopes"** — a permission was left unticked at Google. Tick the product's permission in Allkin and connect again, ticking everything on Google's screen.
- **`invalid_client`** — the Client ID or the secret is wrong. Create a new secret (step 6).
- **"Access blocked: your organisation's administrator must review this app"** (Google Workspace) — the administrator trusts the application in the Admin console, under Security → API controls.

## The products

Tick only what your agents need: "Read mail" is enough for an agent that only reads. Ticking or unticking a product changes what Google must grant: you are sent to Google again to approve the new list. A product unticked loses its service, and the agents that had it lose it.

## Good to know

Sending a mail, sharing a file and deleting ask for your confirmation each time, whatever the agent. A product can still be connected on its own, with its own identifiers, from its own entry of the catalogue.
