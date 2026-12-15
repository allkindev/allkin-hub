# Gmail

Your Gmail mailbox: read, search, label, write drafts, reply and send — with attachments.

## Connecting

The simplest way is the **Google** service: one sign-in for your whole Google account, where you tick Gmail and what your agents may do in it. Gmail then appears among your services under its own name. See the help of "Google".

Gmail can also be connected on its own, here, with the same Google Cloud application as every Google service: the one created by following steps 1 to 6 of the help of the "Google" service — a project, the API enabled, the application published, a client of type **Web application**, with the redirect URI shown on the "Service" tab copied character for character. Enter its Client ID and Client Secret, tick the permissions, **Connect**.

Either way, enable **Gmail API** under **Library** of the project.

## The permissions

- **Read mail**: enough for an agent that sorts, summarises or answers your questions.
- **Read, label, archive, write drafts and send**: the whole mailbox, except deleting for good.
- **Write drafts and send**, **Send only**: for an agent that writes without reading your mail.
- **Filters, signature, vacation reply**: the settings of the mailbox.

## What an agent does with it

It reads a message as text, saves an attachment in its files, and writes a mail with attachments taken from its files. Ask it for a **draft** when you want to read before anything leaves: the draft waits in Gmail, and you send it yourself.

## Safeguards

Sending — a mail or a draft —, creating a filter, changing a setting and deleting for good each ask for your confirmation; giving another account access to the mailbox is refused to every agent. The "read-only on services" switch of an agent closes all writing.

## When a mail arrives

An action can wake an agent when a mail reaches this mailbox: in the page of an action, choose the event "Mail arrived", then the mailbox. Allkin then looks at the inbox every two minutes.
