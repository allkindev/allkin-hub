// Markdown of an agent's answer → a Telegram message: a text without its marks
// and the entities that format it (2026-12-23).
//
// Entities rather than Telegram's own MarkdownV2 or HTML: nothing to escape, so
// no answer is ever refused for a stray character, and a long one is cut
// anywhere without breaking a tag. Their offsets count UTF-16 units, as the
// strings of JavaScript do. What Telegram has no format for is written with
// what it has: a heading in bold, a list with bullets, a table in fixed width.

/** Telegram's own ceilings are 4096 characters and 100 entities a message. */
const MAX_TEXT = 4000;
const MAX_ENTITIES = 95;
/** Wider than this, a table in fixed width wraps on a phone and reads as noise. */
const MAX_TABLE_WIDTH = 36;

/** A text being written, with its entities. */
class Out {
  text = "";
  entities = [];
  /** The agent's own files the text names: `{ path, label, image }`. */
  files = [];
  add(text) {
    this.text += text;
  }
  /** Runs `write`, then marks what it wrote. */
  mark(type, write, extra = {}) {
    const offset = this.text.length;
    write();
    const length = this.text.length - offset;
    if (length > 0) this.entities.push({ type, offset, length, ...extra });
  }
}

/** How many times the character at `start` repeats. */
function runLength(source, start) {
  let run = 1;
  while (source[start + run] === source[start]) run++;
  return run;
}

const isWord = (char) => char !== undefined && /[\p{L}\p{N}]/u.test(char);
const isSpace = (char) => char === undefined || /\s/.test(char);

/** Where the mark opened at `start` closes, or -1. Code and escapes are stepped
 *  over; `unclosed` remembers what closes nowhere further on. */
function closing(source, start, mark, unclosed) {
  const char = mark[0];
  for (let i = start; i < source.length; i++) {
    if (source[i] === "\\") {
      i++;
    } else if (source[i] === "`") {
      const ticks = runLength(source, i);
      const end = unclosed.has(ticks) ? -1 : codeEnd(source, i + ticks, ticks);
      if (end === -1) unclosed.add(ticks);
      i = end === -1 ? i + ticks - 1 : end + ticks - 1;
    } else if (source[i] === char) {
      const run = runLength(source, i);
      const fits = run === mark.length || (run > mark.length && run !== 2);
      // A longer run closes what is inside first: the mark takes its end.
      const at = i + run - mark.length;
      if (fits && i > start && !isSpace(source[i - 1]) && (char !== "_" || !isWord(source[i + run]))) return at;
      i += run - 1;
    }
  }
  return -1;
}

/** Where a run of exactly `count` backticks begins, from `start`, or -1. */
function codeEnd(source, start, count) {
  for (let i = start; i < source.length; i++) {
    if (source[i] !== "`") continue;
    const run = runLength(source, i);
    if (run === count) return i;
    i += run - 1;
  }
  return -1;
}

const MARKS = [
  ["***", ["bold", "italic"]],
  ["___", ["bold", "italic"]],
  ["**", ["bold"]],
  ["__", ["bold"]],
  ["~~", ["strikethrough"]],
  ["*", ["italic"]],
  ["_", ["italic"]],
];
const MAX_LINK = 2000;
const LINK = /^!?\[((?:\\.|\[[^\]]*\]|[^[\]\\])*)\]\(\s*<?((?:[^\s()<>]|\([^\s()]*\))*)>?(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/;

/** Bold, italic, code, links… of one line. */
function inline(out, source) {
  // Marks (and runs of backticks, by their length) that close nowhere further
  // on: not looked for again, so a line full of them is read in one go.
  const unclosed = new Set();
  let i = 0;
  while (i < source.length) {
    const char = source[i];
    if (char === "\\" && /[!-/:-@[-`{-~]/.test(source[i + 1] ?? "")) {
      out.add(source[i + 1]);
      i += 2;
      continue;
    }
    if (char === "`") {
      const ticks = runLength(source, i);
      const end = unclosed.has(ticks) ? -1 : codeEnd(source, i + ticks, ticks);
      if (end === -1) {
        unclosed.add(ticks);
        out.add("`".repeat(ticks));
        i += ticks;
        continue;
      }
      const code = source.slice(i + ticks, end);
      const padded = /^ .*[^ ].* $/.test(code) || /^ [^ ] $/.test(code);
      out.mark("code", () => out.add(padded ? code.slice(1, -1) : code));
      i = end + ticks;
      continue;
    }
    if (char === "[" || (char === "!" && source[i + 1] === "[")) {
      const link = LINK.exec(source.slice(i, i + MAX_LINK));
      if (link) {
        const [whole, label, target] = link;
        // Telegram opens web addresses only: a file of the agent keeps its name.
        const url = /^(https?:\/\/|tg:\/\/|mailto:)/i.test(target) ? target : null;
        const write = () => (label.trim() ? inline(out, label) : out.add(target));
        const file = url || /^(#|\/\/|[a-z][a-z0-9+.-]*:)/i.test(target) ? null : { path: target, label: plain(label), image: char === "!" };
        if (file) out.files.push(file);
        if (url) out.mark("text_link", write, { url });
        // A picture is sent with its description: not said twice.
        else if (!file?.image) write();
        i += whole.length;
        continue;
      }
    }
    if (char === "<") {
      const ahead = source.slice(i, i + MAX_LINK);
      const auto = /^<(https?:\/\/[^\s<>]+|[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+)>/.exec(ahead);
      const br = /^<br\s*\/?>/i.exec(ahead);
      if (auto || br) {
        out.add(auto ? auto[1] : "\n");
        i += (auto ?? br)[0].length;
        continue;
      }
    }
    const found = MARKS.find(([mark]) => source.startsWith(mark, i));
    if (found) {
      const [mark, types] = found;
      const inside = i + mark.length;
      const opens = !isSpace(source[inside]) && source[inside] !== mark[0] && !(mark[0] === "_" && isWord(source[i - 1]));
      const end = opens && !unclosed.has(mark) ? closing(source, inside, mark, unclosed) : -1;
      if (opens && end === -1) unclosed.add(mark);
      if (end !== -1) {
        const write = (rest) => {
          if (rest.length) out.mark(rest[0], () => write(rest.slice(1)));
          else inline(out, source.slice(inside, end));
        };
        write(types);
        i = end + mark.length;
        continue;
      }
      // Not a mark: the whole run is text.
      let run = mark.length;
      while (source[i + run] === mark[0]) run++;
      out.add(source.slice(i, i + run));
      i += run;
      continue;
    }
    out.add(char);
    i++;
  }
}

const plain = (source) => {
  const out = new Out();
  inline(out, source);
  return out.text.replace(/\n/g, " ");
};

const cells = (line) => {
  const list = [];
  let cell = "";
  const row = line.trim().replace(/^\|/, "");
  for (let i = 0; i < row.length; i++) {
    if (row[i] === "\\" && row[i + 1] === "|") {
      cell += "|";
      i++;
    } else if (row[i] === "|") {
      list.push(cell.trim());
      cell = "";
    } else cell += row[i];
  }
  if (cell.trim()) list.push(cell.trim());
  return list;
};
const isTableRule = (line) => line !== undefined && line.includes("-") && line.includes("|") && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(line);

function table(out, head, rows) {
  const columns = head.map((_, c) => Math.max(...[head, ...rows].map((row) => [...plain(row[c] ?? "")].length)));
  const width = columns.reduce((sum, w) => sum + w, 0) + 3 * (columns.length - 1);
  if (width <= MAX_TABLE_WIDTH) {
    const line = (row) => columns.map((w, c) => { const text = plain(row[c] ?? ""); return text + " ".repeat(w - [...text].length); }).join(" │ ").trimEnd();
    out.mark("pre", () => out.add([line(head), columns.map((w) => "─".repeat(w)).join("─┼─"), ...rows.map(line)].join("\n")));
    return;
  }
  // Too wide for a phone: a block per row, each value after its column's name.
  rows.forEach((row, r) => {
    if (r) out.add("\n\n");
    out.mark("bold", () => inline(out, row[0] ?? ""));
    for (let c = 1; c < head.length; c++) {
      if (!row[c]) continue;
      out.add("\n• ");
      if (head[c]) {
        inline(out, head[c]);
        out.add(" : ");
      }
      inline(out, row[c]);
    }
  });
}

/** The whole of an answer: `{ text, entities, files }`. */
export function toTelegram(markdown) {
  const out = new Out();
  blocks(out, String(markdown ?? "").replace(/\r\n?/g, "\n").split("\n"));
  return { ...tidy(out), files: out.files };
}

function blocks(out, lines, quoted = false) {
  let first = true;
  let blank = false;
  /** Starts a block's line: one empty line at most between two. */
  const next = (apart = false) => {
    if (!first) out.add(blank || apart ? "\n\n" : "\n");
    first = false;
    blank = false;
  };
  let afterHeading = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) {
      blank = true;
      continue;
    }
    const fence = /^(\s*)(`{3,}|~{3,})\s*([^\s`]*)[^`]*$/.exec(line);
    if (fence) {
      const [, indent, mark, language] = fence;
      const code = [];
      for (i++; i < lines.length; i++) {
        const end = lines[i].trim();
        if (end.length >= mark.length && end === mark[0].repeat(end.length)) break;
        code.push(lines[i].startsWith(indent) ? lines[i].slice(indent.length) : lines[i].trimStart());
      }
      if (code.join("").trim()) {
        next();
        out.mark("pre", () => out.add(code.join("\n")), language ? { language } : {});
      }
      afterHeading = false;
      continue;
    }
    const heading = /^ {0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/.exec(line);
    if (heading) {
      next(!afterHeading);
      const write = () => inline(out, heading[2]);
      // The first level is told from the others, which Telegram cannot size.
      if (heading[1].length === 1) out.mark("bold", () => out.mark("underline", write));
      else out.mark("bold", write);
      afterHeading = true;
      continue;
    }
    afterHeading = false;
    if (/^ {0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) {
      next();
      out.add("──────────");
      continue;
    }
    if (/^\s*>/.test(line) && !quoted) {
      const inner = [];
      for (; i < lines.length && /^\s*>/.test(lines[i]); i++) inner.push(lines[i].replace(/^\s*>\s?/, ""));
      i--;
      next();
      out.mark("blockquote", () => blocks(out, inner, true));
      continue;
    }
    if (line.includes("|") && isTableRule(lines[i + 1])) {
      const head = cells(line);
      const rows = [];
      for (i += 2; i < lines.length && lines[i].trim() && lines[i].includes("|"); i++) rows.push(cells(lines[i]));
      i--;
      next();
      table(out, head, rows);
      continue;
    }
    const item = /^(\s*)([-*+]|\d{1,9}[.)])\s+(?:\[([ xX])\]\s+)?(.*)$/.exec(line);
    if (item) {
      const [, indent, bullet, box, content] = item;
      const level = Math.min(4, Math.floor(indent.replace(/\t/g, "    ").length / 2));
      next();
      const sign = box !== undefined ? (box === " " ? "☐" : "☑") : /\d/.test(bullet) ? bullet : level ? "◦" : "•";
      out.add(`${"   ".repeat(level)}${sign} `);
      inline(out, content);
      continue;
    }
    next();
    // The indent of a line under a list item is kept, short.
    const indent = /^\s*/.exec(line)[0].replace(/\t/g, "    ").length;
    out.add("   ".repeat(Math.min(4, Math.floor(indent / 2))));
    inline(out, quoted ? line.replace(/^[\s>]+/, "") : line.trim());
  }
}

/** Telegram allows nothing over code: what covers it is cut around it. */
function tidy({ text, entities }) {
  const codes = entities.filter((e) => e.type === "code" || e.type === "pre");
  const kept = [];
  for (const entity of entities) {
    if (codes.includes(entity) || entity.type === "blockquote") {
      kept.push(entity);
      continue;
    }
    let from = entity.offset;
    const end = entity.offset + entity.length;
    for (const code of codes) {
      if (code.offset < from || code.offset >= end) continue;
      if (code.offset > from) kept.push({ ...entity, offset: from, length: code.offset - from });
      from = code.offset + code.length;
    }
    if (from < end) kept.push({ ...entity, offset: from, length: end - from });
  }
  kept.sort((a, b) => a.offset - b.offset || b.length - a.length);
  return { text, entities: kept };
}

/** Cuts a message at Telegram's ceilings, between two paragraphs when it can. */
export function slices({ text, entities }, max = MAX_TEXT) {
  const parts = [];
  let from = 0;
  while (from < text.length) {
    while (from < text.length && text[from] === "\n") from++;
    let end = Math.min(text.length, from + max);
    const inside = entities.filter((e) => e.offset + e.length > from && e.offset < end);
    if (inside.length > MAX_ENTITIES) end = Math.max(from + 1, inside[MAX_ENTITIES].offset);
    if (end < text.length) {
      const least = from + Math.floor((end - from) / 4);
      const at = ["\n\n", "\n", " "].map((s) => text.lastIndexOf(s, end)).find((p) => p > least);
      if (at !== undefined) end = at;
      else if (end - from > 1 && /[\uD800-\uDBFF]/.test(text[end - 1])) end--;
    }
    const part = text.slice(from, end).trimEnd();
    if (part.trim()) {
      parts.push({
        text: part,
        entities: entities
          .map((e) => {
            const start = Math.max(e.offset, from);
            return { ...e, offset: start - from, length: Math.min(e.offset + e.length, from + part.length) - start };
          })
          .filter((e) => e.length > 0),
      });
    }
    from = end;
  }
  return parts;
}
