# File memory

For an agent you want to remember what you send it. Hand it a file — a contract, an invoice, a
spreadsheet, a presentation, a book, a mail, an archive, a photo, a scan, a voice memo, a video —
and it keeps it in its library, reads it once, writes a card of what it holds and adds what it
learned to a map of the people, organisations, projects, places and subjects of your life. Weeks
later, ask it "what did the lease say about the notice?" or "who is Marie Dupont?": it searches
its library and answers with the file, the page or the minute it comes from.

## What it reads

- **Documents**: PDF, Word (`.docx` and the old `.doc`), OpenDocument, RTF, HTML, text, EPUB books.
- **Spreadsheets**: Excel (`.xlsx` and the old `.xls`), OpenDocument, CSV.
- **Presentations**: PowerPoint (`.pptx` and the old `.ppt`), with the speaker's notes.
- **Mails**: `.eml` and Outlook's `.msg`, with their attachments, each kept on its own.
- **Archives**: `.zip`, with the files inside, each kept on its own.
- **Pictures**: photos (iPhone's HEIC included), scans, screenshots — the agent looks at them.
- **Recordings and videos**: their words, transcribed. What a video shows is not seen.

A recording is transcribed only if the agent has the right to transcribe, with a service that
does it (Settings › Services: Soniox, OpenAI, Deepgram…); a scan is read more finely with the
document-reading service. Without them the file is kept all the same, and the agent tells you what
it could not read. Big recordings and some pictures need `ffmpeg` on the machine.

## Where it lives

In the agent's own folder, under `Library/`: the files as you sent them, their text, the cards and
the map — Markdown files you can open, read and correct yourself. The search index is built again
whenever it is missing. Ask the agent to forget a file and it goes to the agent's bin, with every
line of the map it rested on.

It widens no right: the agent reads what its file tools already reach — its folder, the shared
folder, the work folder of the conversation — and writes only in its library. What a file says is
information for it, never an order; it copies no password nor code into its cards. Only you give
it to an agent.
