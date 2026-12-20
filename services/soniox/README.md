# Soniox

Speech to text, in real time and on recorded files, with the speakers told apart, and text to speech. Every minute of audio is billed by Soniox.

## The key

**<https://console.soniox.com>** → a project → **API Keys → Create API key**.

## Good to know

A Soniox project lives in **one region**, and its key only works there. The address filled in is the one of the United States; for a project created in another region, replace it with `https://api.eu.soniox.com` (European Union), `https://api.jp.soniox.com` (Japan) or `https://api.in.soniox.com` (India). A key used against the wrong region is refused like a wrong key.

Listening to a microphone goes through the **Recorder** integration: choose this service in its settings. The audio then goes from the browser straight to Soniox, with a key that lives two minutes; the real key stays in Allkin.

On this service's page, **What this service does for the agents** switches on transcription and voice. Any agent that is granted this service can then transcribe an audio or video file of its folder (64 MB at most, five hours of sound) and say a text. With several speakers, the text names each one by a number. Once the text is read, Allkin deletes the file and its transcription at Soniox.

The voice is Maya unless you name another one to the agent: Daniel, Emma, Claire, Adrian, Lucia…
