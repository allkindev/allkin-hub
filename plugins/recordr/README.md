# Recorder

Records a meeting, a call or a note to yourself, writes what is said as it is spoken and tells the
speakers apart: a block per turn of speech, a colour per voice. The audio can be kept to listen
again; every recording is found again by its words, its labels and its markers, and goes to one of
your agents for a report. Recognition is done by an **audio service** connected to Allkin — today
[Soniox](https://soniox.com), an online service billed by use.

Recorder was called Recordr until version 1.0.10. Its recordings are the same; they are all in
the library.

## Getting started

1. **Services › Add › Soniox**: paste the API key created on
   [console.soniox.com](https://console.soniox.com). The key is kept by Allkin, not by the
   integration.
2. On the integration's page, grant the rights **Network** and **Interface**, choose that service
   in **Audio service**, tick **Allow it to start as a service**, then save and reload the page.
3. Open **Recorder** from the System window (the logo), press **New recording**, then **Record**,
   and allow the microphone when the browser asks.

## The microphone needs HTTPS

A browser only gives the microphone to a page served over **HTTPS** (or on `localhost`). Allkin
opened by `http://192.168.x.x:9191` will not get it: go through its HTTPS address
(`tailscale serve`, Caddy…). Recorder says so when that is the case.

## The library

The page opens on your recordings, day by day: the title, the first words, the labels, the voices,
the hour, the length, and two marks — the audio was kept, the recording was sent to an agent.

- **Search everything that was said** — the field of the bar reads the text of every recording,
  their titles, their labels and their markers; each row then shows the passage found and how many
  times.
- **All / With audio / Not sent**, **Labels**, **By date / length / title** — to narrow and order
  the list.
- A click opens a recording; "⋯" opens it, sends it to an agent or deletes it.
- The foot counts the recordings, the time of speech and the audio kept, and holds **New
  recording**.

## New recording

The window asks where the sound comes from and what to do with it. Its choices are kept for the
next time, on every device.

- **Microphone**, **Computer sound** or **Both** — the sound of the computer is a tab or a window
  you share with its audio (a video call): the browser shows its own picker. Chrome and Edge on a
  computer can do it; other browsers — Firefox, Safari, Allkin Client on a Mac — share the picture
  only, and phones offer the microphone only. Switch the sound on in the picker before you confirm.
  **On a Mac**, the sound of a window or of the whole screen takes a recent Chrome and a recent
  macOS; when the picker does not offer it, open the video or the call in a Chrome tab and share
  that tab. A share that comes without sound records nothing: the window comes back and says so.
- **Microphone** — which one, with its level: it moves when you speak. **Reduce noise** asks the
  browser to dampen the keyboard, a fan, the echo of the room.
- **Keep the audio** — about 30 MB an hour, on Allkin's machine. **Delete the audio after** 30
  days, 90 days or a year: the text stays.
- **Automatic stop** — after 2, 5 or 15 minutes without a word: the audio service bills the time
  connected, silences included.
- **Spoken language** — given, it improves recognition; "Automatic" lets the service recognise it.
- **Vocabulary** — proper nouns and terms of your trade the service must recognise.
- **When it stops** — send the text to an agent for a report, and copy it to the shared folder.

## While it records

The recording under way stands at the head of the library on a dark card — its state, its last
words, the sound heard, its length — with **marker**, **pause** and **stop**; **Open** shows its
text as it arrives. The words in grey are not final yet: the service may correct them for a second
or two.

- **Markers** — the flag, or the **M** key, marks the moment. A marker is named afterwards by a
  click; it is shown in the text and on the player.
- **Pause** — or the space bar. A pause keeps the connection (and the numbering of the voices);
  after ten minutes it is let go, and resuming opens a new one.
- **It goes on in the background** — you may move to another tab of Allkin, of the browser, or to
  another window. Closing Recorder's tab stops the recording, which is saved.
- **Automatic reconnection** — if the connection to the audio service drops, Recorder makes it
  again by itself (for five minutes at most). A line "Listening resumed" marks the place: the
  service then numbers the voices afresh.

## A recording

- **Voices** — the service tells the voices apart; it does not know who speaks. A click on
  "Speaker 1" names the voice everywhere, says "This is me", or **merges** it with another voice
  when the service took one person for two.
- **Player** — when the audio was kept: play, ± 10 s, the speed, the whole recording as a wave to
  click in. A click on the time of a turn plays from there; the turn being heard is lit.
- **Correct** — a click in a text corrects it: Enter keeps the change, Escape drops it. A text
  emptied removes the turn.
- **Search** — the field of the bar (or Ctrl/⌘ + F) searches this recording; Enter goes to the
  next match.
- **Labels** — "+ Label" files the recording; the library filters by label.
- **Export** — Markdown (`.md`), plain text (`.txt`) or subtitles (`.srt`), copy the text, or copy
  a Markdown file to the shared folder (`recordr/`), where every agent reads.
- **⋯** — show or hide the times, delete the audio alone, delete the recording.

## Send to an agent

**Send to an agent** asks to whom, to do what — a report, a list of actions, a follow-up email,
exact quotes, or a request of your own — and sends the text, with its names, its times and its
markers, into that agent's conversation, which opens beside the page. The agent keeps exactly the
rights of its page, and never gets the audio.

## Where the audio goes, where the key stays

The key of the audio service never leaves Allkin. For each recording, Recorder asks Allkin for a
**temporary key** (two minutes, the time to open the connection); the audio to transcribe then
goes from the browser straight to the service. The audio you keep is recorded by the browser and
sent to Allkin's machine piece by piece (`plugin-data/recordr/data/audio/`), beside the texts
(`plugin-data/recordr/data/transcripts/`). The integration itself sees no key.

## Limits

- **Closing Recorder's tab, or reloading the page, stops the recording.** What was transcribed
  and recorded is already saved.
- **One microphone for several people**: when people talk over each other or sit far from the
  microphone, the voices get mixed up. A table microphone in the middle helps a lot.
- **On a phone**, the screen must stay on and the browser in front: Recorder asks the system not
  to lock the screen, but it may refuse in battery saver, and a phone cuts the microphone of a
  browser in the background.
- **A recording of several hours**: the player reads the whole audio once to find its length.
- **Soniox bills the time connected**, pause included (hence the release after ten minutes), and
  a connection lasts five hours at most; beyond that, Recorder opens another.
- **Privacy**: the audio goes to the audio service, from the browser. Recording people requires
  their consent.

## Settings

| Setting | Role |
|---|---|
| Local port | The service's port on `127.0.0.1`; change it only if it is taken. |
| Audio service | The connected service that transcribes (added in **Services**). Required. |
| Model | Empty = the service's default real-time model; otherwise its exact name. |

The spoken language is chosen in the "New recording" window.

## Rights asked

- **Network** — the service listens on a local port, to keep the recordings.
- **Interface** — Recorder's page: its tab and its entry in the System window.

## When it does not work

- **"Recorder's service is not running"** — open the integration's page: its state, its log and
  the Restart button are there.
- **"No audio service is chosen"** — add Soniox in Services, then choose it in the integration's
  settings.
- **Nothing is written** — check the level of the microphone in the "New recording" window, and
  the balance of the audio service's account.
