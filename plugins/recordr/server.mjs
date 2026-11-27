// Service of the Recorder integration: an HTTP server without dependency.
//
// It keeps what the page records — the transcripts, the audio of those that
// keep it, the choices of the "New recording" window — and serves the two
// scripts that run beside the page (web/worklet.js on the audio thread,
// web/stream.js in a worker). It never sees a key: the page asks Allkin itself
// for a listening session with the audio service chosen in the integration's
// settings (POST /api/plugins/<id>/speech/session), and the audio then goes
// from the browser straight to that service.
//
// Allkin passes everything through the environment and relays this server
// under /plugins/<id>/web/: the interface (recorder.js, a view of Allkin's own
// page) calls it there.
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import {
  appendFileSync,
  createReadStream,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  statSync,
  truncateSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const settings = JSON.parse(process.env.ALLKIN_PLUGIN_SETTINGS ?? "{}");
const port = Number(process.env.PORT ?? settings.port ?? 9330);
const here = dirname(fileURLToPath(import.meta.url));
const webDir = join(here, "web");
const dataDir = process.env.ALLKIN_PLUGIN_DATA ?? join(here, ".data");
const transcriptsDir = join(dataDir, "transcripts");
const audioDir = join(dataDir, "audio");
const optionsPath = join(dataDir, "options.json");

const STATIC = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/page.js": ["page.js", "text/javascript; charset=utf-8"],
  "/worklet.js": ["worklet.js", "text/javascript; charset=utf-8"],
  "/stream.js": ["stream.js", "text/javascript; charset=utf-8"],
};

const ID_PATTERN = /^\d{8}-\d{6}-[0-9a-f]{4}$/;
const MAX_BODY_BYTES = 8 * 1024 * 1024;
const MAX_SEGMENTS = 20000;
const MAX_MARKERS = 500;
const MAX_PEAKS = 30000;
const MAX_TAGS = 8;
/** One piece of audio (a few seconds of Opus) and the whole file of a recording. */
const MAX_CHUNK_BYTES = 16 * 1024 * 1024;
const MAX_AUDIO_BYTES = 2 * 1024 * 1024 * 1024;
/** What the browsers' recorders write, and the extension each is kept under. */
const AUDIO_TYPES = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a" };
const SOURCES = new Set(["mic", "computer", "both"]);
const KEEP_DAYS = new Set([0, 30, 90, 365]);
const AUTO_STOP_MIN = new Set([0, 2, 5, 15]);
const SWEEP_EVERY_MS = 6 * 60 * 60 * 1000;

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readRaw(req, max) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > max) {
        reject(Object.assign(new Error("body too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function readBody(req) {
  const raw = await readRaw(req, MAX_BODY_BYTES);
  try {
    return raw.length ? JSON.parse(raw.toString("utf-8")) : {};
  } catch {
    throw Object.assign(new Error("invalid JSON"), { status: 400 });
  }
}

const text = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");
const count = (value) => (Number.isFinite(value) && value >= 0 ? Math.round(value) : 0);
const oneOf = (set, value, fallback) => (set.has(value) ? value : fallback);

function cleanTags(raw) {
  const tags = [];
  for (const value of Array.isArray(raw) ? raw : []) {
    const tag = text(value, 30).replace(/\s+/g, " ").trim();
    if (tag && !tags.some((known) => known.toLowerCase() === tag.toLowerCase())) tags.push(tag);
    if (tags.length === MAX_TAGS) break;
  }
  return tags;
}

/** Only what a recording is made of is kept: the page is not trusted to write
 *  anything else into the data folder. `audio` is not the page's to write: it
 *  says what this server holds (see writeTranscript). */
function cleanTranscript(raw) {
  const speakers = {};
  for (const [key, name] of Object.entries(raw?.speakers && typeof raw.speakers === "object" ? raw.speakers : {})) {
    if (key.length <= 8 && typeof name === "string" && name.trim()) speakers[key] = name.trim().slice(0, 60);
  }
  const segments = (Array.isArray(raw?.segments) ? raw.segments : []).slice(0, MAX_SEGMENTS).map((segment) => ({
    speaker: text(segment?.speaker, 8),
    startMs: count(segment?.startMs),
    endMs: count(segment?.endMs),
    spokenMs: count(segment?.spokenMs),
    text: text(segment?.text, 20000),
    // The listening was cut and resumed just before this turn.
    ...(segment?.gap === true ? { gap: true } : {}),
  }));
  const markers = (Array.isArray(raw?.markers) ? raw.markers : [])
    .slice(0, MAX_MARKERS)
    .map((marker) => ({ atMs: count(marker?.atMs), label: text(marker?.label, 120).trim() }))
    .sort((a, b) => a.atMs - b.atMs);
  const sent = (Array.isArray(raw?.sent) ? raw.sent : []).slice(-20).map((entry) => ({
    agentId: text(entry?.agentId, 80),
    name: text(entry?.name, 80),
    kind: text(entry?.kind, 20),
    at: Number.isNaN(Date.parse(entry?.at)) ? new Date().toISOString() : new Date(entry.at).toISOString(),
  }));
  const peaks = (Array.isArray(raw?.peaks) ? raw.peaks : []).slice(0, MAX_PEAKS).map((peak) => Math.min(100, count(peak)));
  return {
    title: text(raw?.title, 200).trim(),
    startedAt: Number.isNaN(Date.parse(raw?.startedAt)) ? new Date().toISOString() : new Date(raw.startedAt).toISOString(),
    durationMs: count(raw?.durationMs),
    language: text(raw?.language, 8),
    source: oneOf(SOURCES, raw?.source, "mic"),
    speakers,
    // The voice that is the user's own, if they said which.
    me: text(raw?.me, 8),
    tags: cleanTags(raw?.tags),
    markers,
    sent,
    peaks,
    segments,
  };
}

const transcriptPath = (id) => join(transcriptsDir, `${id}.json`);

/** Parsed transcripts, kept while their file does not change: the list and the
 *  search read every recording at each request. */
const cache = new Map();

function readTranscript(id) {
  const path = transcriptPath(id);
  let stamp;
  try {
    stamp = statSync(path).mtimeMs;
  } catch {
    cache.delete(id);
    return null;
  }
  const known = cache.get(id);
  if (known && known.stamp === stamp) return known.transcript;
  try {
    const transcript = JSON.parse(readFileSync(path, "utf-8"));
    cache.set(id, { stamp, transcript });
    return transcript;
  } catch {
    return null;
  }
}

/** Writes what the page sent; what this server knows of the audio stays. */
function writeTranscript(id, transcript, audio = readTranscript(id)?.audio) {
  mkdirSync(transcriptsDir, { recursive: true, mode: 0o700 });
  // Temporary file then rename: the page saves while it records, and a save cut
  // short must not leave half a recording behind.
  const tmp = transcriptPath(id) + ".tmp";
  writeFileSync(tmp, JSON.stringify({ id, ...transcript, ...(audio ? { audio } : {}) }, null, 2) + "\n", { mode: 0o600 });
  renameSync(tmp, transcriptPath(id));
  cache.delete(id);
}

// ---- Audio ----

const audioPath = (id, audio) => join(audioDir, `${id}.${AUDIO_TYPES[audio.mime] ?? "webm"}`);

function audioBytes(id, audio) {
  if (!audio) return 0;
  try {
    return statSync(audioPath(id, audio)).size;
  } catch {
    return 0;
  }
}

function removeAudio(id, transcript) {
  if (!transcript?.audio) return;
  try {
    unlinkSync(audioPath(id, transcript.audio));
  } catch {
    // already gone: the result is the one asked for
  }
  const { audio: gone, id: own, ...rest } = transcript;
  writeTranscript(id, rest, null);
}

/**
 * A piece of the recording, sent while it is made. `offset` is how much the
 * page knows to be kept already: a piece sent twice (its answer was lost) is
 * written once.
 */
async function appendAudio(req, res, id, query) {
  const transcript = readTranscript(id);
  if (!transcript) return send(res, 404, { code: "not_found" });
  const mime = String(query.get("mime") ?? "").split(";")[0].trim().toLowerCase();
  const audio = transcript.audio ?? { mime, keepDays: oneOf(KEEP_DAYS, Number(query.get("keep")), 0) };
  if (!AUDIO_TYPES[audio.mime]) return send(res, 400, { code: "bad_audio" });
  const offset = count(Number(query.get("offset")));
  const chunk = await readRaw(req, MAX_CHUNK_BYTES);
  const path = audioPath(id, audio);
  const size = audioBytes(id, audio);
  if (offset > size) return send(res, 409, { code: "audio_gap", bytes: size });
  if (offset + chunk.length > MAX_AUDIO_BYTES) return send(res, 413, { code: "audio_full" });
  mkdirSync(audioDir, { recursive: true, mode: 0o700 });
  if (offset < size) truncateSync(path, offset);
  appendFileSync(path, chunk, { mode: 0o600 });
  if (!transcript.audio) {
    const { id: own, ...rest } = transcript;
    writeTranscript(id, rest, audio);
  }
  send(res, 200, { bytes: offset + chunk.length });
}

/** The audio of a recording, whole or by range: a player seeks in it. */
function serveAudio(req, res, id) {
  const transcript = readTranscript(id);
  const size = audioBytes(id, transcript?.audio);
  if (!transcript?.audio || !size) return send(res, 404, { code: "not_found" });
  const path = audioPath(id, transcript.audio);
  const head = { "Content-Type": transcript.audio.mime, "Accept-Ranges": "bytes", "Cache-Control": "no-store" };
  const range = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range ?? ""));
  if (!range || (range[1] === "" && range[2] === "")) {
    res.writeHead(200, { ...head, "Content-Length": size });
    createReadStream(path).pipe(res);
    return;
  }
  // "a-b", "a-" or "-n" (the last n bytes).
  const start = range[1] === "" ? Math.max(0, size - Number(range[2])) : Number(range[1]);
  const end = range[1] === "" || range[2] === "" ? size - 1 : Math.min(Number(range[2]), size - 1);
  if (start > end || start >= size) {
    res.writeHead(416, { "Content-Range": `bytes */${size}` });
    res.end();
    return;
  }
  res.writeHead(206, { ...head, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 });
  createReadStream(path, { start, end }).pipe(res);
}

/** The audio a recording asked to keep for a number of days goes after them;
 *  the text stays. */
function sweepAudio() {
  let removed = 0;
  for (const id of transcriptIds()) {
    const transcript = readTranscript(id);
    const days = transcript?.audio?.keepDays ?? 0;
    if (!days) continue;
    const age = Date.now() - Date.parse(transcript.startedAt);
    if (Number.isFinite(age) && age > days * 86400000) {
      removeAudio(id, transcript);
      removed++;
    }
  }
  if (removed) console.log(`audio removed after its keeping time: ${removed}`);
}

// ---- List and search ----

function transcriptIds() {
  let names;
  try {
    names = readdirSync(transcriptsDir);
  } catch {
    return [];
  }
  return names.map((name) => (name.endsWith(".json") ? name.slice(0, -5) : "")).filter((id) => ID_PATTERN.test(id));
}

/** Lower case, accents taken off: "reunion" finds "Réunion". */
const fold = (value) => String(value).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** The first passage that holds the words searched, with a little around it. */
function snippetOf(body, needle) {
  const at = fold(body).indexOf(needle);
  if (at === -1) return "";
  const from = Math.max(0, at - 40);
  const cut = body.slice(from, at + needle.length + 80).replace(/\s+/g, " ").trim();
  return `${from > 0 ? "… " : ""}${cut}${at + needle.length + 80 < body.length ? " …" : ""}`;
}

function summaryOf(id, transcript, needle) {
  const segments = transcript.segments ?? [];
  // The voices in order of first appearance, like the page numbers them.
  const voices = [];
  for (const segment of segments) if (!voices.includes(segment.speaker)) voices.push(segment.speaker);
  const summary = {
    id,
    title: transcript.title ?? "",
    startedAt: transcript.startedAt,
    durationMs: transcript.durationMs ?? 0,
    source: transcript.source ?? "mic",
    tags: transcript.tags ?? [],
    voices: voices.map((key) => ({ key, name: transcript.speakers?.[key] ?? "" })),
    me: transcript.me ?? "",
    markers: (transcript.markers ?? []).length,
    sent: (transcript.sent ?? []).length > 0,
    audio: audioBytes(id, transcript.audio),
    first: segments
      .slice(0, 3)
      .map((segment) => segment.text.trim())
      .join(" ")
      .slice(0, 160),
  };
  if (!needle) return summary;
  let hits = 0;
  let snippet = "";
  for (const segment of segments) {
    const folded = fold(segment.text);
    for (let at = folded.indexOf(needle); at !== -1; at = folded.indexOf(needle, at + needle.length)) hits++;
    if (!snippet) snippet = snippetOf(segment.text, needle);
  }
  for (const marker of transcript.markers ?? []) if (fold(marker.label).includes(needle)) hits++;
  const named = fold(summary.title).includes(needle) || summary.tags.some((tag) => fold(tag).includes(needle));
  return hits || named ? { ...summary, hits, snippet } : null;
}

function listTranscripts(query) {
  const needle = fold(query ?? "").trim();
  const out = [];
  const tags = new Map();
  const stats = { count: 0, spokenMs: 0, audioBytes: 0 };
  for (const id of transcriptIds()) {
    const transcript = readTranscript(id);
    if (!transcript) continue;
    stats.count++;
    stats.spokenMs += transcript.durationMs ?? 0;
    stats.audioBytes += audioBytes(id, transcript.audio);
    for (const tag of transcript.tags ?? []) tags.set(tag.toLowerCase(), tag);
    const summary = summaryOf(id, transcript, needle);
    if (summary) out.push(summary);
  }
  out.sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)));
  return { transcripts: out, stats, tags: [...tags.values()].sort((a, b) => a.localeCompare(b)) };
}

function newId() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const day = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  return `${day}-${time}-${randomBytes(2).toString("hex")}`;
}

// ---- The choices of the "New recording" window, the same on every device ----

function cleanOptions(raw) {
  const vocabulary = [];
  for (const value of Array.isArray(raw?.vocabulary) ? raw.vocabulary : []) {
    const term = text(value, 60).replace(/\s+/g, " ").trim();
    if (term && !vocabulary.includes(term)) vocabulary.push(term);
    if (vocabulary.length === 200) break;
  }
  return {
    source: oneOf(SOURCES, raw?.source, "mic"),
    noise: raw?.noise !== false,
    keepAudio: raw?.keepAudio !== false,
    audioDays: oneOf(KEEP_DAYS, raw?.audioDays, 0),
    autoStopMin: oneOf(AUTO_STOP_MIN, raw?.autoStopMin, 5),
    // The language set on the integration's page before the window had it.
    language: /^[a-z]{2}$/.test(raw?.language ?? "") ? raw.language : "auto",
    vocabulary,
    reportOn: raw?.reportOn === true,
    reportAgent: text(raw?.reportAgent, 80),
    shareCopy: raw?.shareCopy === true,
  };
}

function readOptions() {
  try {
    return cleanOptions(JSON.parse(readFileSync(optionsPath, "utf-8")));
  } catch {
    return cleanOptions({ language: settings.language });
  }
}

function writeOptions(options) {
  mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  const tmp = optionsPath + ".tmp";
  writeFileSync(tmp, JSON.stringify(options, null, 2) + "\n", { mode: 0o600 });
  renameSync(tmp, optionsPath);
}

// ---- Requests ----

async function handle(req, res) {
  const url = new URL(req.url ?? "/", "http://plugin");
  const { pathname } = url;

  if (req.method === "GET" && STATIC[pathname]) {
    const [file, type] = STATIC[pathname];
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" });
    res.end(readFileSync(join(webDir, file)));
    return;
  }

  if (pathname === "/api/status" && req.method === "GET") {
    // What the page passes on to Allkin when it asks for a listening session.
    return send(res, 200, { model: String(settings.model ?? "").trim() });
  }

  if (pathname === "/api/options") {
    if (req.method === "GET") return send(res, 200, readOptions());
    if (req.method === "PUT") {
      const options = cleanOptions(await readBody(req));
      writeOptions(options);
      return send(res, 200, options);
    }
  }

  if (pathname === "/api/transcripts") {
    if (req.method === "GET") return send(res, 200, listTranscripts(url.searchParams.get("q")));
    if (req.method === "POST") {
      const id = newId();
      writeTranscript(id, cleanTranscript(await readBody(req)), null);
      return send(res, 201, { id });
    }
  }

  const audio = /^\/api\/transcripts\/([^/]+)\/audio$/.exec(pathname);
  if (audio) {
    const id = audio[1];
    if (!ID_PATTERN.test(id)) return send(res, 400, { code: "bad_id" });
    if (req.method === "GET" || req.method === "HEAD") return serveAudio(req, res, id);
    if (req.method === "POST") return appendAudio(req, res, id, url.searchParams);
    if (req.method === "DELETE") {
      removeAudio(id, readTranscript(id));
      return send(res, 200, { id });
    }
  }

  const match = /^\/api\/transcripts\/([^/]+)$/.exec(pathname);
  if (match) {
    const id = match[1];
    if (!ID_PATTERN.test(id)) return send(res, 400, { code: "bad_id" });
    if (req.method === "GET") {
      const transcript = readTranscript(id);
      if (!transcript) return send(res, 404, { code: "not_found" });
      const { audio: kept, ...rest } = transcript;
      const bytes = audioBytes(id, kept);
      return send(res, 200, { ...rest, ...(bytes ? { audio: { ...kept, bytes } } : {}) });
    }
    if (req.method === "PUT") {
      if (!readTranscript(id)) return send(res, 404, { code: "not_found" });
      writeTranscript(id, cleanTranscript(await readBody(req)));
      return send(res, 200, { id });
    }
    if (req.method === "DELETE") {
      const transcript = readTranscript(id);
      if (transcript?.audio) {
        try {
          unlinkSync(audioPath(id, transcript.audio));
        } catch {
          // already gone
        }
      }
      try {
        unlinkSync(transcriptPath(id));
      } catch {
        // already gone: the result is the one asked for
      }
      cache.delete(id);
      return send(res, 200, { id });
    }
  }

  send(res, 404, { code: "not_found" });
}

const server = createServer((req, res) => {
  // An exception that escapes would kill the service, and with it a recording
  // in progress: every request ends in an answer.
  handle(req, res).catch((error) => {
    console.error(`[http] ${req.method} ${req.url}: ${error instanceof Error ? error.message : String(error)}`);
    if (!res.headersSent) send(res, error?.status ?? 500, { code: "server" });
    else res.end();
  });
});

server.listen(port, "127.0.0.1", () => console.log(`listening on 127.0.0.1:${port}`));
sweepAudio();
setInterval(sweepAudio, SWEEP_EVERY_MS).unref();
process.on("SIGTERM", () => server.close(() => process.exit(0)));
