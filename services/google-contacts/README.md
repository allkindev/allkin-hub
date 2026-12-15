# Google Contacts

Your Google contacts: search, read, create and edit.

## Connecting

The simplest way is the **Google** service: one sign-in for your whole Google account, where you tick Google Contacts and what your agents may do in it; it then appears among your services under its own name. See the help of "Google".

It can also be connected on its own, here, with the Client ID and Client Secret of your Google Cloud application and the redirect URI of the "Service" tab copied character for character.

Either way, enable **People API** under **Library** of the project: a permission on a disabled API gives a refusal that does not say why.

## Good to know

"Read contacts" is enough for an agent that looks up an address or a phone number; "Read and edit contacts" only if it must create or correct them. Deleting a contact asks for your confirmation. "Other contacts" are the people you wrote to without saving them: a permission of its own, read-only.
