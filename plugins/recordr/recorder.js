"use strict";
/* ============================================================================
   Recorder (2026-11-26; "Recordr" and a page of its own until then).
   ----------------------------------------------------------------------------
   A library of recordings, and one recording opened in it: its text, a block
   per turn of speech, its voices, its markers, and its audio when it was kept.

   Recording never depends on this view being in front. Three threads share
   the work:
     · web/worklet.js (audio thread) turns the sound into 16-bit PCM;
     · web/stream.js (worker) sends it to the audio service chosen in the
       integration's settings, keeps the connection alive, reconnects, and
       hands back words;
     · this file draws them and saves the recording.
   A browser slows down the timers of a page in the background; the two others
   are not slowed, and nothing they do waits on this one.

   The integration's service (server.mjs) keeps the recordings, their audio and
   the choices of the "New recording" window; this view calls it through
   Allkin's relay (/plugins/recordr/web/). The audio kept is what the browser's
   own recorder writes from the same mix the words come from, sent piece by
   piece while it is made.

   A recording goes to an agent as text, in the agent's conversation
   (core.sendToAgent): no right is widened, the agent never gets the audio.
   ========================================================================== */
(() => {
const Allkin = window.Allkin;
const core = Allkin.core;

const ID = "recordr";
const KIND = "recorder";
const BASE = `/plugins/${ID}/web/`;
const tr = (key, vars) => Allkin.t(`plugin.${ID}.${key}`, vars);
const trn = (key, count, vars) => Allkin.tn(`plugin.${ID}.${key}`, count, vars);
const locale = () => Allkin.i18n.locale;
const toast = (message, ok = true) => core.toast?.(message, ok ? "ok" : "ko");
const el = (id) => document.getElementById(id);

function h(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  if (tag === "button") node.type = "button";
  return node;
}

/* ---- Icons: Phosphor, light (fill for the transport) --------------------- */

// Generated from @phosphor-icons/core (MIT).
const ICONS = {"light":{"arrow-right":["M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"],"arrows-merge":["M190,40v64a6,6,0,0,1-1.76,4.24L134,162.49v55l21.76-21.75a6,6,0,0,1,8.48,8.48l-32,32a6,6,0,0,1-8.48,0l-32-32a6,6,0,0,1,8.48-8.48L122,217.51v-55L67.76,108.24A6,6,0,0,1,66,104V40a6,6,0,0,1,12,0v61.51l50,50,50-50V40a6,6,0,0,1,12,0Z"],"caret-down":["M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"],"caret-left":["M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"],"caret-up":["M212.24,164.24a6,6,0,0,1-8.48,0L128,88.49,52.24,164.24a6,6,0,0,1-8.48-8.48l80-80a6,6,0,0,1,8.48,0l80,80A6,6,0,0,1,212.24,164.24Z"],"check":["M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"],"clock":["M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm62-90a6,6,0,0,1-6,6H128a6,6,0,0,1-6-6V72a6,6,0,0,1,12,0v50h50A6,6,0,0,1,190,128Z"],"closed-captioning":["M224,50H32A14,14,0,0,0,18,64V192a14,14,0,0,0,14,14H224a14,14,0,0,0,14-14V64A14,14,0,0,0,224,50Zm2,142a2,2,0,0,1-2,2H32a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H224a2,2,0,0,1,2,2ZM117.19,152.71a6,6,0,0,1-2.19,8.2,38,38,0,1,1,0-65.82,6,6,0,1,1-6,10.38,26,26,0,1,0,0,45.05A6,6,0,0,1,117.19,152.71Zm80,0a6,6,0,0,1-2.19,8.2,38,38,0,1,1,0-65.82,6,6,0,1,1-6,10.38,26,26,0,1,0,0,45.05A6,6,0,0,1,197.19,152.71Z"],"copy":["M216,34H88a6,6,0,0,0-6,6V82H40a6,6,0,0,0-6,6V216a6,6,0,0,0,6,6H168a6,6,0,0,0,6-6V174h42a6,6,0,0,0,6-6V40A6,6,0,0,0,216,34ZM162,210H46V94H162Zm48-48H174V88a6,6,0,0,0-6-6H94V46H210Z"],"arrow-clockwise":["M238,56v48a6,6,0,0,1-6,6H184a6,6,0,0,1,0-12h32.55l-30.38-27.8c-.06-.06-.12-.13-.19-.19a82,82,0,1,0-1.7,117.65,6,6,0,0,1,8.24,8.73A93.46,93.46,0,0,1,128,222h-1.28A94,94,0,1,1,194.37,61.4L226,90.35V56a6,6,0,1,1,12,0Z"],"arrow-counter-clockwise":["M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z"],"arrow-down":["M204.24,148.24l-72,72a6,6,0,0,1-8.48,0l-72-72a6,6,0,0,1,8.48-8.48L122,201.51V40a6,6,0,0,1,12,0V201.51l61.76-61.75a6,6,0,0,1,8.48,8.48Z"],"dots-three":["M138,128a10,10,0,1,1-10-10A10,10,0,0,1,138,128ZM60,118a10,10,0,1,0,10,10A10,10,0,0,0,60,118Zm136,0a10,10,0,1,0,10,10A10,10,0,0,0,196,118Z"],"download-simple":["M222,144v64a6,6,0,0,1-6,6H40a6,6,0,0,1-6-6V144a6,6,0,0,1,12,0v58H210V144a6,6,0,0,1,12,0Zm-98.24,4.24a6,6,0,0,0,8.48,0l40-40a6,6,0,0,0-8.48-8.48L134,129.51V32a6,6,0,0,0-12,0v97.51L92.24,99.76a6,6,0,0,0-8.48,8.48Z"],"flag":["M44.08,51.37A6,6,0,0,0,42,55.9V224a6,6,0,0,0,12,0V178.78c28.08-22.79,51.88-11,79.34,2.57,16.12,8,33.49,16.58,52,16.58,13.57,0,27.76-4.6,42.56-17.42A6,6,0,0,0,230,176V55.9a6,6,0,0,0-9.93-4.54c-29,25.12-53.28,13.09-81.41-.84C110.77,36.71,79,21.16,44.08,51.37ZM218,173.17c-28.08,22.8-51.88,11-79.34-2.58C113.4,158.08,85.09,144.07,54,164V58.72c28.08-22.8,51.88-11,79.34,2.56C158.6,73.79,186.91,87.8,218,67.91Z"],"info":["M142,176a6,6,0,0,1-6,6,14,14,0,0,1-14-14V128a2,2,0,0,0-2-2,6,6,0,0,1,0-12,14,14,0,0,1,14,14v40a2,2,0,0,0,2,2A6,6,0,0,1,142,176ZM124,94a10,10,0,1,0-10-10A10,10,0,0,0,124,94Zm106,34A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z"],"magnifying-glass":["M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z"],"paper-plane-tilt":["M225.88,30.12a13.83,13.83,0,0,0-13.7-3.58l-.11,0L20.14,84.77A14,14,0,0,0,18,110.85l85.56,41.64L145.12,238a13.87,13.87,0,0,0,12.61,8c.4,0,.81,0,1.21-.05a13.9,13.9,0,0,0,12.29-10.09l58.2-191.93,0-.11A13.83,13.83,0,0,0,225.88,30.12Zm-8,10.4L159.73,232.43l0,.11a2,2,0,0,1-3.76.26l-40.68-83.58,49-49a6,6,0,1,0-8.49-8.49l-49,49L23.15,100a2,2,0,0,1,.31-3.74l.11,0L215.48,38.08a1.94,1.94,0,0,1,1.92.52A2,2,0,0,1,217.92,40.52Z"],"pause":["M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z"],"play":["M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z"],"robot":["M200,50H134V16a6,6,0,0,0-12,0V50H56A30,30,0,0,0,26,80V192a30,30,0,0,0,30,30H200a30,30,0,0,0,30-30V80A30,30,0,0,0,200,50Zm18,142a18,18,0,0,1-18,18H56a18,18,0,0,1-18-18V80A18,18,0,0,1,56,62H200a18,18,0,0,1,18,18ZM74,108a10,10,0,1,1,10,10A10,10,0,0,1,74,108Zm88,0a10,10,0,1,1,10,10A10,10,0,0,1,162,108Zm2,30H92a26,26,0,0,0,0,52h72a26,26,0,0,0,0-52Zm-22,12v28H114V150ZM78,164a14,14,0,0,1,14-14h10v28H92A14,14,0,0,1,78,164Zm86,14H154V150h10a14,14,0,0,1,0,28Z"],"sort-ascending":["M126,128a6,6,0,0,1-6,6H48a6,6,0,0,1,0-12h72A6,6,0,0,1,126,128ZM48,70H184a6,6,0,0,0,0-12H48a6,6,0,0,0,0,12Zm56,116H48a6,6,0,0,0,0,12h56a6,6,0,0,0,0-12Zm124.24-22.24a6,6,0,0,0-8.48,0L190,193.51V112a6,6,0,0,0-12,0v81.51l-29.76-29.75a6,6,0,0,0-8.48,8.48l40,40a6,6,0,0,0,8.48,0l40-40A6,6,0,0,0,228.24,163.76Z"],"tag":["M241.91,137.42,142.59,38.1a13.94,13.94,0,0,0-9.9-4.1H40a6,6,0,0,0-6,6v92.69a13.94,13.94,0,0,0,4.1,9.9l99.32,99.32a14,14,0,0,0,19.8,0l84.69-84.69A14,14,0,0,0,241.91,137.42Zm-8.49,11.31-84.69,84.69a2,2,0,0,1-2.83,0L46.59,134.1a2,2,0,0,1-.59-1.41V46h86.69a2,2,0,0,1,1.41.59l99.32,99.31A2,2,0,0,1,233.42,148.73ZM94,84A10,10,0,1,1,84,74,10,10,0,0,1,94,84Z"],"x":["M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"],"envelope-simple":["M224,50H32a6,6,0,0,0-6,6V192a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A6,6,0,0,0,224,50ZM208.58,62,128,135.86,47.42,62ZM216,194H40a2,2,0,0,1-2-2V69.64l86,78.78a6,6,0,0,0,8.1,0L218,69.64V192A2,2,0,0,1,216,194Z"],"file-text":["M212.24,83.76l-56-56A6,6,0,0,0,152,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V88A6,6,0,0,0,212.24,83.76ZM158,46.48,193.52,82H158ZM200,218H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2h90V88a6,6,0,0,0,6,6h50V216A2,2,0,0,1,200,218Zm-34-82a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,136Zm0,32a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,168Z"],"folder-simple":["M216,74H130L101.73,52.8a14,14,0,0,0-8.4-2.8H40A14,14,0,0,0,26,64V200a14,14,0,0,0,14,14H216.89A13.12,13.12,0,0,0,230,200.89V88A14,14,0,0,0,216,74Zm2,126.89a1.11,1.11,0,0,1-1.11,1.11H40a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H93.33a2,2,0,0,1,1.2.4L124.4,84.8A6,6,0,0,0,128,86h88a2,2,0,0,1,2,2Z"],"list-checks":["M222,128a6,6,0,0,1-6,6H128a6,6,0,0,1,0-12h88A6,6,0,0,1,222,128ZM128,70h88a6,6,0,0,0,0-12H128a6,6,0,0,0,0,12Zm88,116H128a6,6,0,0,0,0,12h88a6,6,0,0,0,0-12ZM83.76,43.76,56,71.51,44.24,59.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm0,64L56,135.51,44.24,123.76a6,6,0,1,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm0,64L56,199.51,44.24,187.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Z"],"markdown-logo":["M232,50H24A14,14,0,0,0,10,64V192a14,14,0,0,0,14,14H232a14,14,0,0,0,14-14V64A14,14,0,0,0,232,50Zm2,142a2,2,0,0,1-2,2H24a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H232a2,2,0,0,1,2,2ZM126,104v48a6,6,0,0,1-12,0V118.49L92.24,140.24a6,6,0,0,1-8.48,0L62,118.49V152a6,6,0,0,1-12,0V104a6,6,0,0,1,10.24-4.24L88,127.51l27.76-27.75A6,6,0,0,1,126,104Zm78.24,19.76a6,6,0,0,1,0,8.48l-24,24a6,6,0,0,1-8.48,0l-24-24a6,6,0,1,1,8.48-8.48L170,137.51V104a6,6,0,0,1,12,0v33.51l13.76-13.75A6,6,0,0,1,204.24,123.76Z"],"microphone":["M128,174a46.06,46.06,0,0,0,46-46V64a46,46,0,0,0-92,0v64A46.06,46.06,0,0,0,128,174ZM94,64a34,34,0,0,1,68,0v64a34,34,0,0,1-68,0Zm40,141.75V240a6,6,0,0,1-12,0V205.75A78.09,78.09,0,0,1,50,128a6,6,0,0,1,12,0,66,66,0,0,0,132,0,6,6,0,0,1,12,0A78.09,78.09,0,0,1,134,205.75Z"],"monitor":["M208,42H48A22,22,0,0,0,26,64V176a22,22,0,0,0,22,22H208a22,22,0,0,0,22-22V64A22,22,0,0,0,208,42Zm10,134a10,10,0,0,1-10,10H48a10,10,0,0,1-10-10V64A10,10,0,0,1,48,54H208a10,10,0,0,1,10,10Zm-52,48a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,224Z"],"screencast":["M230,56V200a14,14,0,0,1-14,14H144a6,6,0,0,1,0-12h72a2,2,0,0,0,2-2V56a2,2,0,0,0-2-2H40a2,2,0,0,0-2,2V96a6,6,0,0,1-12,0V56A14,14,0,0,1,40,42H216A14,14,0,0,1,230,56ZM32,186a6,6,0,0,0,0,12,10,10,0,0,1,10,10,6,6,0,0,0,12,0A22,22,0,0,0,32,186Zm0-32a6,6,0,0,0,0,12,42,42,0,0,1,42,42,6,6,0,0,0,12,0A54.06,54.06,0,0,0,32,154Zm0-32a6,6,0,0,0,0,12,74.09,74.09,0,0,1,74,74,6,6,0,0,0,12,0A86.1,86.1,0,0,0,32,122Z"],"note-pencil":["M228.24,59.76l-32-32a6,6,0,0,0-8.48,0l-96,96A6,6,0,0,0,90,128v32a6,6,0,0,0,6,6h32a6,6,0,0,0,4.24-1.76l96-96A6,6,0,0,0,228.24,59.76ZM125.51,154H102V130.49l66-66L191.51,88ZM200,79.51,176.49,56,192,40.49,215.51,64ZM222,128v80a14,14,0,0,1-14,14H48a14,14,0,0,1-14-14V48A14,14,0,0,1,48,34h80a6,6,0,0,1,0,12H48a2,2,0,0,0-2,2V208a2,2,0,0,0,2,2H208a2,2,0,0,0,2-2V128a6,6,0,0,1,12,0Z"],"pencil-simple":["M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z"],"plus":["M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z"],"quotes":["M100,58H40A14,14,0,0,0,26,72v64a14,14,0,0,0,14,14h62v10a34,34,0,0,1-34,34,6,6,0,0,0,0,12,46.06,46.06,0,0,0,46-46V72A14,14,0,0,0,100,58Zm2,80H40a2,2,0,0,1-2-2V72a2,2,0,0,1,2-2h60a2,2,0,0,1,2,2ZM216,58H156a14,14,0,0,0-14,14v64a14,14,0,0,0,14,14h62v10a34,34,0,0,1-34,34,6,6,0,0,0,0,12,46.06,46.06,0,0,0,46-46V72A14,14,0,0,0,216,58Zm2,80H156a2,2,0,0,1-2-2V72a2,2,0,0,1,2-2h60a2,2,0,0,1,2,2Z"],"text-align-left":["M34,64a6,6,0,0,1,6-6H216a6,6,0,0,1,0,12H40A6,6,0,0,1,34,64Zm6,46H168a6,6,0,0,0,0-12H40a6,6,0,0,0,0,12Zm176,28H40a6,6,0,0,0,0,12H216a6,6,0,0,0,0-12Zm-48,40H40a6,6,0,0,0,0,12H168a6,6,0,0,0,0-12Z"],"sparkle":["M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"],"speaker-high":["M154.64,26.61a6,6,0,0,0-6.32.65L77.94,82H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V32A6,6,0,0,0,154.64,26.61ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l60-46.66Zm50.53-108.85a38,38,0,0,1,0,50.24,6,6,0,1,1-9-7.94,26,26,0,0,0,0-34.37,6,6,0,0,1,9-7.93ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"],"speaker-slash":["M52.44,36A6,6,0,0,0,43.56,44L78,81.94l-.08.06H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V169.92L203.56,220a6,6,0,0,0,8.88-8.08ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l.11-.08L146,156.72Zm41.5-66.53a26,26,0,0,0,0-34.37,6,6,0,1,1,9-7.93,38,38,0,0,1,0,50.24,6,6,0,0,1-9-7.94ZM107.41,66.68a6,6,0,0,1,1.06-8.42l39.85-31A6,6,0,0,1,158,32v74.83a6,6,0,0,1-12,0V44.27L115.83,67.73A6,6,0,0,1,107.41,66.68ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"],"trash":["M216,50H174V40a22,22,0,0,0-22-22H104A22,22,0,0,0,82,40V50H40a6,6,0,0,0,0,12H50V208a14,14,0,0,0,14,14H192a14,14,0,0,0,14-14V62h10a6,6,0,0,0,0-12ZM94,40a10,10,0,0,1,10-10h48a10,10,0,0,1,10,10V50H94ZM194,208a2,2,0,0,1-2,2H64a2,2,0,0,1-2-2V62H194ZM110,104v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Zm48,0v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Z"],"user":["M229.19,213c-15.81-27.32-40.63-46.49-69.47-54.62a70,70,0,1,0-63.44,0C67.44,166.5,42.62,185.67,26.81,213a6,6,0,1,0,10.38,6C56.4,185.81,90.34,166,128,166s71.6,19.81,90.81,53a6,6,0,1,0,10.38-6ZM70,96a58,58,0,1,1,58,58A58.07,58.07,0,0,1,70,96Z"],"warning":["M235.07,189.09,147.61,37.22h0a22.75,22.75,0,0,0-39.22,0L20.93,189.09a21.53,21.53,0,0,0,0,21.72A22.35,22.35,0,0,0,40.55,222h174.9a22.35,22.35,0,0,0,19.6-11.19A21.53,21.53,0,0,0,235.07,189.09ZM224.66,204.8a10.46,10.46,0,0,1-9.21,5.2H40.55a10.46,10.46,0,0,1-9.21-5.2,9.51,9.51,0,0,1,0-9.72L118.79,43.21a10.75,10.75,0,0,1,18.42,0l87.46,151.87A9.51,9.51,0,0,1,224.66,204.8ZM122,144V104a6,6,0,0,1,12,0v40a6,6,0,0,1-12,0Zm16,36a10,10,0,1,1-10-10A10,10,0,0,1,138,180Z"],"waveform":["M54,96v64a6,6,0,0,1-12,0V96a6,6,0,0,1,12,0ZM88,26a6,6,0,0,0-6,6V224a6,6,0,0,0,12,0V32A6,6,0,0,0,88,26Zm40,32a6,6,0,0,0-6,6V192a6,6,0,0,0,12,0V64A6,6,0,0,0,128,58Zm40,32a6,6,0,0,0-6,6v64a6,6,0,0,0,12,0V96A6,6,0,0,0,168,90Zm40-16a6,6,0,0,0-6,6v96a6,6,0,0,0,12,0V80A6,6,0,0,0,208,74Z"]},"fill":{"play":["M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"],"pause":["M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"],"stop":["M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z"],"record":["M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm72-88a72,72,0,1,1-72-72A72.08,72.08,0,0,1,200,128Z"],"flag":["M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z"]}};

function ico(name, weight = "light") {
  const paths = ICONS[weight]?.[name] ?? ICONS.light[name] ?? [];
  return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="scale(0.09375)" fill="currentColor" stroke="none">${paths.map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;
}

function iconNode(name, weight) {
  const holder = document.createElement("template");
  holder.innerHTML = ico(name, weight);
  return holder.content.firstChild;
}

const TAB_ICON = `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="scale(0.09375)" fill="currentColor" stroke="none">${(ICONS.light.microphone ?? []).map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;

/* ---- What this device remembers ------------------------------------------ */

const PREFS_KEY = "allkin.plugin.recordr";
const prefs = (() => {
  const base = { times: true, micId: "", filter: "all", sort: "date", speed: 1, askAgent: "", askKind: "report" };
  try {
    return { ...base, ...JSON.parse(localStorage.getItem(PREFS_KEY) ?? "{}") };
  } catch {
    return base;
  }
})();
function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // No storage: the view opens with its defaults next time.
  }
}

/* ---- Talking to the integration's service -------------------------------- */

/** One request to the service. Throws { code } — "stopped" when the relay
 *  itself answered (the service is not running), never a sentence. */
async function api(method, path, body) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method,
      credentials: "same-origin",
      headers: body === undefined ? { Accept: "application/json" } : { Accept: "application/json", "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw { code: "stopped" };
  }
  if (!(response.headers.get("content-type") ?? "").includes("application/json")) throw { code: "stopped" };
  const data = await response.json().catch(() => null);
  if (!data) throw { code: "stopped" };
  if (!response.ok) throw { code: data.code || "server", status: response.status };
  return data;
}

/** The sentence of a failure, from its code; one it has no sentence for is the service's own. */
function errorText(code, vars) {
  const key = `plugin.${ID}.error.${code}`;
  const text = Allkin.t(key, vars);
  return text === key ? tr("error.server", vars) : text;
}

/* ---- Recordings ----------------------------------------------------------- */

const emptyData = () => ({ id: null, title: "", startedAt: null, durationMs: 0, language: "", source: "mic", speakers: {}, me: "", tags: [], markers: [], sent: [], peaks: [], segments: [] });

/** A recording held by the view: its data, and what is left to save. */
function makeDoc(data) {
  return { data: { ...emptyData(), ...data }, order: [], dirty: false, saving: false, timer: null, gone: false };
}

function touch(doc) {
  doc.dirty = true;
  clearTimeout(doc.timer);
  doc.timer = setTimeout(() => void flush(doc), 3000);
}

async function flush(doc) {
  clearTimeout(doc.timer);
  if (!doc.dirty || doc.saving || doc.gone || !doc.data.id) return;
  doc.saving = true;
  doc.dirty = false;
  // What the service knows of the audio is its own to write.
  const { audio, id, ...body } = doc.data;
  try {
    await api("PUT", `api/transcripts/${id}`, body);
    noteSaved(doc, true);
  } catch (error) {
    if (error.code === "not_found") doc.gone = true;
    else doc.dirty = true;
    noteSaved(doc, false);
  } finally {
    doc.saving = false;
  }
  // Words that arrived while the request was on its way.
  if (doc.dirty) touch(doc);
}

const view = {
  shown: false,
  filled: false,
  /** "library" or "open". */
  mode: "library",
  list: [],
  stats: null,
  tags: [],
  query: "",
  tag: "",
  /** The service did not answer the last listing. */
  stopped: false,
  loaded: false,
  token: 0,
  /** The choices of the "New recording" window, kept by the service. */
  options: null,
};

/** The recording opened, or null. */
let shown = null;

/** The recording being made. phase: idle → starting → live ⇄ paused /
 *  reconnecting → finishing → idle. */
const live = {
  doc: null,
  /** Words the provider has not settled on yet: replaced at every message. */
  interim: [],
  phase: "idle",
  /** Everything a listening holds: sources, audio graph, worker, recorder, timers. */
  session: null,
  /** The listening was cut and resumed: the next turn starts after a divider. */
  breakNext: false,
  /** The level of the sound over the last seconds, one value every 60 ms. */
  levels: [],
};

const LISTENING = new Set(["starting", "live", "paused", "reconnecting"]);
const recording = () => live.session !== null;
const isLive = (doc) => Boolean(doc) && doc === live.doc && recording();

/* ---- Voices ---------------------------------------------------------------- */

/** The voices in order of first appearance: it gives each its number and its
 *  colour, whatever label the provider uses. */
function reorder(doc) {
  doc.order = [];
  for (const segment of doc.data.segments) if (!doc.order.includes(segment.speaker)) doc.order.push(segment.speaker);
}

const voiceNumber = (order, key) => (order.indexOf(key) === -1 ? order.length + 1 : order.indexOf(key) + 1);
const voiceHue = (order, key) => `var(--rc-voice-${((voiceNumber(order, key) - 1) % 8) + 1})`;
/** "Speaker 2" until the user gives the real name. */
const voiceName = (data, order, key) => data.speakers[key] || tr("voice.default", { n: voiceNumber(order, key) });

/** Initials of a given name, the number otherwise. */
function voiceBadge(name, number) {
  if (!name) return String(number);
  const words = name.split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : name[0]).toUpperCase();
}

function voicePicture(data, order, key, small = false) {
  const badge = h("span", `rc-sav${small ? " rc-sav-sm" : ""}`, voiceBadge(data.speakers[key], voiceNumber(order, key)));
  badge.style.setProperty("--h", voiceHue(order, key));
  return badge;
}

const countWords = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0);

/** Who spoke how much: by speaking time, by words for a recording that kept none. */
function voiceShares(doc) {
  const totals = new Map(doc.order.map((key) => [key, { spokenMs: 0, words: 0 }]));
  for (const segment of doc.data.segments) {
    const total = totals.get(segment.speaker);
    if (!total) continue;
    total.spokenMs += segment.spokenMs ?? 0;
    total.words += countWords(segment.text);
  }
  const timed = [...totals.values()].some((total) => total.spokenMs > 0);
  const weight = (total) => (timed ? total.spokenMs : total.words);
  const sum = [...totals.values()].reduce((all, total) => all + weight(total), 0);
  return doc.order.map((key) => ({ key, ...totals.get(key), percent: sum ? Math.round((weight(totals.get(key)) / sum) * 100) : 0 }));
}

async function renameVoice(doc, key) {
  const typed = await core.prompt({
    title: tr("voice.rename"),
    okLabel: tr("save"),
    input: { value: doc.data.speakers[key] ?? "", placeholder: tr("voice.default", { n: voiceNumber(doc.order, key) }), maxLength: 60 },
  });
  if (typeof typed !== "string") return;
  const name = typed.trim();
  if (name) doc.data.speakers[key] = name;
  else delete doc.data.speakers[key];
  touch(doc);
  if (doc === shown) renderOpen();
}

/** Two voices that are one person: every turn of `from` becomes `into`'s, and
 *  turns that now follow each other are joined. */
function mergeVoice(doc, from, into) {
  const merged = [];
  for (const segment of doc.data.segments) {
    const speaker = segment.speaker === from ? into : segment.speaker;
    const last = merged[merged.length - 1];
    if (last && last.speaker === speaker && !segment.gap) {
      last.text += segment.text;
      last.endMs = Math.max(last.endMs ?? 0, segment.endMs ?? 0);
      last.spokenMs = (last.spokenMs ?? 0) + (segment.spokenMs ?? 0);
    } else merged.push({ ...segment, speaker });
  }
  doc.data.segments = merged;
  delete doc.data.speakers[from];
  if (doc.data.me === from) doc.data.me = into;
  reorder(doc);
  touch(doc);
  if (doc === shown) renderOpen();
  toast(tr("voice.merged"));
}

function openVoiceMenu(anchor, doc, key) {
  const items = [
    { label: tr("voice.rename"), iconHtml: ico("pencil-simple"), onClick: () => void renameVoice(doc, key) },
    {
      label: tr(doc.data.me === key ? "voice.notMe" : "voice.me"),
      iconHtml: ico("user"),
      onClick: () => {
        doc.data.me = doc.data.me === key ? "" : key;
        touch(doc);
        if (doc === shown) renderOpen();
      },
    },
  ];
  // Not while the words arrive: the provider still hands out these voices.
  const others = isLive(doc) ? [] : doc.order.filter((other) => other !== key);
  if (others.length) {
    items.push("sep");
    for (const other of others) {
      items.push({ label: tr("voice.mergeInto", { name: voiceName(doc.data, doc.order, other) }), iconHtml: ico("arrows-merge"), onClick: () => mergeVoice(doc, key, other) });
    }
  }
  core.menu(anchor, items);
}

/* ---- Formatting ------------------------------------------------------------ */

function clock(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  const hours = Math.floor(total / 3600);
  const rest = `${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
  return hours ? `${hours}:${rest}` : rest;
}

/** "14 h 32", "32 min": a length of speech in the library's foot. */
function span(ms) {
  const minutes = Math.round(ms / 60000);
  return minutes >= 60 ? tr("span.hours", { hours: Math.floor(minutes / 60), minutes: String(minutes % 60).padStart(2, "0") }) : tr("span.minutes", { minutes });
}

/** "Today", "Yesterday", then the day itself. */
function dayLabel(iso) {
  const date = new Date(iso);
  const start = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((start(new Date()) - start(date)) / 86400000);
  if (days === 0) return tr("day.today");
  if (days === 1) return tr("day.yesterday");
  const label = date.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", ...(date.getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

const hourOf = (iso) => new Date(iso).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" });

function languageName(code) {
  try {
    const name = new Intl.DisplayNames([locale()], { type: "language" }).of(code);
    return name ? name.charAt(0).toUpperCase() + name.slice(1) : code;
  } catch {
    // A code the browser has no name for: shown as it is.
    return code;
  }
}

const titleOf = (data) => data.title.trim() || tr("title.placeholder");
const SOURCE_ICON = { mic: "microphone", computer: "monitor", both: "screencast" };

/* ---- The library ----------------------------------------------------------- */

const FILTERS = ["all", "audio", "unsent"];
const SORTS = ["date", "duration", "title"];

async function loadLibrary() {
  const token = ++view.token;
  try {
    const answer = await api("GET", `api/transcripts${view.query ? `?q=${encodeURIComponent(view.query)}` : ""}`);
    if (token !== view.token) return;
    view.list = answer.transcripts;
    view.stats = answer.stats;
    view.tags = answer.tags;
    view.stopped = false;
  } catch {
    if (token !== view.token) return;
    view.list = [];
    view.stats = null;
    view.stopped = true;
  }
  view.loaded = true;
  if (view.tag && !view.tags.includes(view.tag)) view.tag = "";
  renderLibrary();
}

function renderFilters() {
  el("rc-filters").replaceChildren(
    ...FILTERS.map((filter) => {
      const button = h("button", "hub-chip", tr(`filter.${filter}`));
      button.classList.toggle("active", filter === prefs.filter);
      button.setAttribute("aria-pressed", String(filter === prefs.filter));
      button.addEventListener("click", () => {
        if (prefs.filter === filter) return;
        prefs.filter = filter;
        savePrefs();
        renderFilters();
        renderLibrary();
      });
      return button;
    }),
  );
  el("rc-tags-label").textContent = view.tag || tr("tags.title");
  el("rc-tags").classList.toggle("is-set", Boolean(view.tag));
  el("rc-sort-label").textContent = tr(`sort.${prefs.sort}`);
}

function libraryRows() {
  const liveId = recording() ? live.doc?.data.id : null;
  let rows = view.list.filter((entry) => entry.id !== liveId);
  if (prefs.filter === "audio") rows = rows.filter((entry) => entry.audio > 0);
  else if (prefs.filter === "unsent") rows = rows.filter((entry) => !entry.sent);
  if (view.tag) rows = rows.filter((entry) => entry.tags.includes(view.tag));
  if (prefs.sort === "duration") rows = [...rows].sort((a, b) => b.durationMs - a.durationMs);
  else if (prefs.sort === "title") rows = [...rows].sort((a, b) => (a.title || tr("title.placeholder")).localeCompare(b.title || tr("title.placeholder"), locale()));
  return rows;
}

function libraryRow(entry) {
  const row = h("div", "rc-trow");
  row.tabIndex = 0;
  row.setAttribute("role", "button");

  const source = h("span", "rc-srcico");
  source.innerHTML = ico(SOURCE_ICON[entry.source] ?? "microphone");
  source.title = tr(`source.${entry.source}.name`);

  const text = h("span", "rc-trow-text");
  text.append(h("b", "", entry.title || tr("title.placeholder")), h("span", "", entry.snippet || entry.first || tr("library.silent")));

  const tags = h("span", "rc-trow-tags");
  for (const tag of entry.tags.slice(0, 3)) tags.appendChild(h("span", "rc-tag", tag));

  // The voices as the opened recording draws them: same numbers, same hues.
  const order = entry.voices.map((voice) => voice.key);
  const data = { speakers: Object.fromEntries(entry.voices.filter((voice) => voice.name).map((voice) => [voice.key, voice.name])) };
  const stack = h("span", "rc-stack");
  for (const key of order.slice(0, 4)) stack.appendChild(voicePicture(data, order, key, true));
  if (order.length > 4) stack.appendChild(h("span", "rc-sav rc-sav-sm rc-sav-more", `+${order.length - 4}`));
  stack.title = trn("voices", order.length);

  const when = h("span", "rc-trow-when", prefs.sort === "date" ? hourOf(entry.startedAt) : new Date(entry.startedAt).toLocaleDateString(locale(), { day: "numeric", month: "short" }));
  const duration = h("span", "rc-trow-dur", clock(entry.durationMs));

  const badges = h("span", "rc-trow-badges");
  const audio = h("span", entry.audio ? "on" : "");
  audio.innerHTML = ico("speaker-high");
  audio.title = tr(entry.audio ? "library.audioKept" : "library.noAudio");
  const sent = h("span", entry.sent ? "on" : "");
  sent.innerHTML = ico("sparkle");
  sent.title = tr(entry.sent ? "library.sent" : "library.notSent");
  badges.append(audio, sent);
  if (entry.hits) badges.appendChild(h("span", "rc-hits", String(entry.hits)));

  const more = h("button", "secondary rc-sq rc-flat");
  more.innerHTML = ico("dots-three");
  more.title = tr("more");
  more.setAttribute("aria-label", tr("more"));
  more.addEventListener("click", (event) => {
    event.stopPropagation();
    core.menu(more, [
      { label: tr("open"), iconHtml: ico("arrow-right"), onClick: () => void openRecording(entry.id) },
      { label: tr("send.title"), iconHtml: ico("robot"), onClick: () => void openRecording(entry.id).then((ok) => ok && openSend()) },
      "sep",
      { label: tr("delete.title"), iconHtml: ico("trash"), danger: true, onClick: () => void deleteRecording(entry.id, entry.title || tr("title.placeholder")) },
    ]);
  });

  row.append(source, text, tags, stack, when, duration, badges, more);
  row.addEventListener("click", () => void openRecording(entry.id));
  row.addEventListener("keydown", (event) => {
    if (event.target !== row || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    void openRecording(entry.id);
  });
  return row;
}

function renderLibrary() {
  if (!view.filled) return;
  renderFilters();
  renderLiveCard();
  const list = el("rc-list");
  const rows = libraryRows();
  const newDisabled = live.phase !== "idle";
  el("rc-new").disabled = newDisabled;

  const stats = view.stats;
  // The count first; what follows it leaves when the page lacks room.
  const count = el("rc-count");
  count.replaceChildren();
  if (stats) {
    const more = [stats.spokenMs >= 60000 ? tr("library.spoken", { span: span(stats.spokenMs) }) : "", stats.audioBytes ? tr("library.audio", { size: core.formatSize(stats.audioBytes) }) : ""].filter(Boolean);
    count.appendChild(h("span", "", trn("library.count", stats.count)));
    if (more.length) count.appendChild(h("span", "rc-count-more", ` · ${more.join(" · ")}`));
  }

  if (!view.loaded) return;
  if (view.stopped) {
    list.replaceChildren(core.emptyState({ icon: ico("warning"), title: tr("stopped.title"), text: tr("stopped.text"), action: { label: tr("stopped.action"), onClick: () => core.openPluginPage(ID) } }));
    return;
  }
  if (!rows.length) {
    // Nothing yet, or nothing that matches: said differently.
    const nothing = !stats?.count || (stats.count === 1 && recording());
    if (recording() && nothing) return list.replaceChildren();
    list.replaceChildren(
      nothing
        ? core.emptyState({ icon: ico("waveform"), title: tr("empty.title"), text: tr("empty.text"), action: { label: tr("new.title"), onClick: () => void openNew() } })
        : core.emptyState({ icon: ico("magnifying-glass"), title: tr("library.noMatch"), text: tr("library.noMatchText") }),
    );
    return;
  }

  const nodes = [];
  let table = null;
  let day = null;
  for (const entry of rows) {
    const label = prefs.sort === "date" ? dayLabel(entry.startedAt) : "";
    if (label !== day || !table) {
      day = label;
      if (label) nodes.push(h("h3", "rc-day", label));
      table = h("div", "rc-table");
      nodes.push(table);
    }
    table.appendChild(libraryRow(entry));
  }
  list.replaceChildren(...nodes);
}

async function deleteRecording(id, title) {
  const ok = await core.confirm({ title: tr("delete.confirmTitle", { title }), text: tr("delete.confirmText"), okLabel: tr("delete.ok"), danger: true });
  if (!ok) return;
  try {
    await api("DELETE", `api/transcripts/${id}`);
  } catch (error) {
    return toast(errorText(error.code), false);
  }
  if (shown?.data.id === id) {
    shown.gone = true;
    shown = null;
    showLibrary();
  }
  toast(tr("delete.done"));
  void loadLibrary();
}

/* ---- The recording being made, at the head of the library ----------------- */

function stateText() {
  const session = live.session;
  const phase = live.phase;
  const interrupted = phase === "live" && session && (session.tracks.some((track) => track.muted) || session.context.state !== "running");
  if (phase === "starting") return tr("status.connecting");
  if (phase === "finishing") return tr("status.finishing");
  if (interrupted) return tr("status.muted");
  return tr(`status.${phase}`);
}

function renderLiveCard() {
  const card = el("rc-livecard");
  const on = recording() && view.mode === "library";
  card.classList.toggle("hidden", !on);
  if (!on) return;
  const doc = live.doc;
  el("rc-card-title").textContent = titleOf(doc.data);
  const words = el("rc-card-words");
  const last = doc.data.segments[doc.data.segments.length - 1];
  const pending = live.interim.map((token) => token.text).join("");
  words.replaceChildren();
  if (last || pending) {
    const key = last?.speaker ?? live.interim[0]?.speaker ?? "1";
    const who = h("b", "", voiceName(doc.data, doc.order, key));
    who.style.setProperty("--h", voiceHue(doc.order, key));
    // The end of what was just said: the card has one line.
    const settled = (last?.text ?? "").trim();
    words.append(who, document.createTextNode(settled.length > 140 ? `… ${settled.slice(-140)}` : settled));
    if (pending) words.appendChild(h("span", "rc-interim", pending));
  } else words.textContent = tr("live.waiting");
}

function refreshTransport() {
  const phase = live.phase;
  const active = LISTENING.has(phase) && phase !== "starting";
  const text = recording() ? stateText() : "";
  for (const id of ["rc-card-state", "rc-bar-state"]) {
    el(id).classList.toggle("is-quiet", phase !== "live");
    el(`${id}-text`).textContent = text;
  }
  for (const button of el("rc-view").querySelectorAll("[data-rc-act]")) {
    const act = button.dataset.rcAct;
    if (act === "pause") {
      button.innerHTML = ico(phase === "paused" ? "play" : "pause");
      const label = tr(phase === "paused" ? "record.resume" : "record.pause");
      button.title = label;
      button.setAttribute("aria-label", label);
      button.disabled = !active || phase === "reconnecting";
    } else button.disabled = !active;
  }
  if (live.session) {
    const time = clock(live.session.activeMs);
    el("rc-card-clock").textContent = time;
    el("rc-bar-clock").textContent = time;
  }
}

/* ---- One recording, opened ------------------------------------------------- */

const script = () => el("rc-script");
/** The blocks of the settled turns, in the same order as the segments. */
let blocks = [];
/** The view sticks to the last words until the reader scrolls back. */
let following = true;

async function openRecording(id) {
  if (live.doc?.data.id === id && recording()) {
    showOpen(live.doc);
    return true;
  }
  if (shown && shown !== live.doc) await flush(shown);
  let data;
  try {
    data = await api("GET", `api/transcripts/${id}`);
  } catch (error) {
    toast(errorText(error.code), false);
    return false;
  }
  showOpen(makeDoc(data));
  return true;
}

function showOpen(doc) {
  shown = doc;
  reorder(doc);
  view.mode = "open";
  following = true;
  el("rc-find").value = "";
  find.index = 0;
  applyMode();
  renderOpen();
  loadPlayer();
  if (!isLive(doc)) el("rc-scroll").scrollTop = 0;
}

function showLibrary() {
  if (shown && !isLive(shown)) void flush(shown);
  pausePlayer();
  // The recording being made stays in hand (live.doc); only what is on screen changes.
  shown = null;
  view.mode = "library";
  applyMode();
  void loadLibrary();
}

function applyMode() {
  const open = view.mode === "open";
  const liveShown = open && isLive(shown);
  el("rc-bar-lib").classList.toggle("hidden", open);
  el("rc-bar-open").classList.toggle("hidden", !open);
  el("rc-lib").classList.toggle("hidden", open);
  el("rc-open").classList.toggle("hidden", !open);
  el("rc-foot").classList.toggle("hidden", open);
  el("rc-recbar").classList.toggle("hidden", !liveShown);
  if (!open || liveShown) el("rc-player").classList.add("hidden");
  el("rc-view").classList.toggle("no-times", !prefs.times);
  renderLiveCard();
  refreshTransport();
}

function noteSaved(doc, ok) {
  if (doc !== live.doc) return;
  const saved = el("rc-saved");
  saved.textContent = ok ? tr("saved.done", { time: new Date().toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit" }) }) : tr("saved.failed");
  saved.classList.toggle("is-failed", !ok);
}

function renderHead() {
  const doc = shown;
  const data = doc.data;
  const title = el("rc-title");
  if (document.activeElement !== title) title.value = data.title;

  const meta = el("rc-head-meta");
  const parts = [];
  if (data.startedAt) parts.push(`${dayLabel(data.startedAt)}, ${hourOf(data.startedAt)}`);
  if (data.durationMs > 0) parts.push(clock(data.durationMs));
  if (data.language && data.language !== "auto") parts.push(languageName(data.language));
  const words = data.segments.reduce((all, segment) => all + countWords(segment.text), 0);
  if (words) parts.push(trn("words", words));
  meta.replaceChildren(h("span", "", parts.join(" · ")));
  for (const tag of data.tags) {
    const chip = h("button", "rc-tag rc-tag-btn", tag);
    chip.title = tr("tags.remove");
    chip.addEventListener("click", () =>
      core.menu(chip, [
        {
          label: tr("tags.remove"),
          iconHtml: ico("x"),
          onClick: () => {
            data.tags = data.tags.filter((other) => other !== tag);
            touch(doc);
            renderHead();
          },
        },
      ]),
    );
    meta.appendChild(chip);
  }
  if (data.tags.length < 8) {
    const add = h("button", "rc-add");
    add.append(iconNode("plus"), h("span", "", tr("tags.add")));
    add.addEventListener("click", () => openTagMenu(add, doc));
    meta.appendChild(add);
  }
  const last = data.sent[data.sent.length - 1];
  if (last) {
    const sent = h("span", "rc-sentchip");
    sent.append(iconNode("sparkle"), h("span", "", tr("send.sentTo", { agent: last.name || last.agentId, date: new Date(last.at).toLocaleDateString(locale(), { day: "numeric", month: "short" }) })));
    meta.appendChild(sent);
  }

  const voices = el("rc-voices");
  voices.replaceChildren(
    ...voiceShares(doc).map(({ key, percent }) => {
      const pill = h("button", "rc-voice");
      const name = h("b", data.speakers[key] ? "" : "is-unknown", voiceName(data, doc.order, key));
      pill.append(voicePicture(data, doc.order, key, true), name);
      if (data.me === key) pill.appendChild(h("span", "rc-me", tr("voice.you")));
      pill.appendChild(h("span", "", tr("percent", { percent })));
      pill.title = tr("voice.menu");
      pill.addEventListener("click", () => openVoiceMenu(pill, doc, key));
      return pill;
    }),
  );
}

function openTagMenu(anchor, doc) {
  const add = (tag) => {
    if (doc.data.tags.some((known) => known.toLowerCase() === tag.toLowerCase())) return;
    doc.data.tags = [...doc.data.tags, tag].slice(0, 8);
    touch(doc);
    if (doc === shown) renderHead();
  };
  const create = async () => {
    const typed = await core.prompt({ title: tr("tags.new"), okLabel: tr("tags.addOk"), input: { placeholder: tr("tags.placeholder"), maxLength: 30 } });
    if (typeof typed === "string" && typed.trim()) add(typed.replace(/\s+/g, " ").trim());
  };
  const known = view.tags.filter((tag) => !doc.data.tags.includes(tag));
  if (!known.length) return void create();
  core.menu(anchor, [...known.map((tag) => ({ label: tag, iconHtml: ico("tag"), onClick: () => add(tag) })), "sep", { label: tr("tags.new"), iconHtml: ico("plus"), onClick: () => void create() }]);
}

function markerLine(doc, marker) {
  const line = h("button", "rc-markline");
  line.append(iconNode("flag", "fill"), h("b", "", marker.label || tr("marker.default")), h("span", "rc-time", clock(marker.atMs)));
  line.addEventListener("click", () => {
    const items = [
      {
        label: tr("marker.rename"),
        iconHtml: ico("pencil-simple"),
        onClick: async () => {
          const typed = await core.prompt({ title: tr("marker.rename"), okLabel: tr("save"), input: { value: marker.label, placeholder: tr("marker.default"), maxLength: 120 } });
          if (typeof typed !== "string") return;
          marker.label = typed.trim();
          touch(doc);
          if (doc === shown) renderOpen();
        },
      },
    ];
    if (playerReady()) items.push({ label: tr("marker.goto"), iconHtml: ico("play"), onClick: () => seekTo(marker.atMs, true) });
    items.push("sep", {
      label: tr("marker.delete"),
      iconHtml: ico("trash"),
      danger: true,
      onClick: () => {
        doc.data.markers = doc.data.markers.filter((other) => other !== marker);
        touch(doc);
        if (doc === shown) renderOpen();
      },
    });
    core.menu(line, items);
  });
  return line;
}

function buildTurn(doc, speaker, startMs) {
  const data = doc.data;
  const turn = h("article", "rc-turn");
  turn.style.setProperty("--h", voiceHue(doc.order, speaker));

  const head = h("header");
  const name = h("button", `rc-turn-name${data.speakers[speaker] ? "" : " is-unknown"}`, voiceName(data, doc.order, speaker));
  name.title = tr("voice.menu");
  name.addEventListener("click", () => openVoiceMenu(name, doc, speaker));
  head.appendChild(name);
  if (data.me === speaker) head.appendChild(h("span", "rc-me", tr("voice.you")));
  const time = h("button", "rc-time", clock(startMs));
  time.addEventListener("click", () => {
    if (playerReady()) seekTo(startMs, true);
  });
  const copy = h("button", "rc-turn-copy");
  copy.innerHTML = ico("copy");
  copy.title = tr("turn.copy");
  copy.setAttribute("aria-label", tr("turn.copy"));
  copy.addEventListener("click", () => void copyText(turn.querySelector(".rc-text").textContent.trim(), "turn.copied"));
  head.append(time, copy);

  const text = h("p", "rc-text");
  bindTurnEditing(doc, turn, text);
  const body = h("div", "rc-turn-body");
  body.append(head, text);
  turn.append(voicePicture(data, doc.order, speaker), body);
  return turn;
}

function setTurnText(turn, settled, pending = "") {
  const text = turn.querySelector(".rc-text");
  text.textContent = settled.trimStart();
  if (pending) text.appendChild(h("span", "rc-interim", settled ? pending : pending.trimStart()));
}

/**
 * A settled turn can be corrected once the recording is over: a click in its
 * text, Enter or a click elsewhere keeps the change, Escape drops it. A turn
 * emptied is removed.
 */
function bindTurnEditing(doc, turn, text) {
  const segmentOf = () => doc.data.segments[blocks.indexOf(turn)];
  text.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      text.blur();
    } else if (event.key === "Escape") {
      const segment = segmentOf();
      if (segment) text.textContent = segment.text.trimStart();
      text.blur();
    }
  });
  text.addEventListener("blur", () => {
    const segment = segmentOf();
    if (!segment || !text.isContentEditable || doc !== shown) return;
    const next = text.textContent.replace(/\s+/g, " ").trim();
    if (next === segment.text.trim()) return;
    if (next) segment.text = ` ${next}`;
    else doc.data.segments.splice(blocks.indexOf(turn), 1);
    touch(doc);
    reorder(doc);
    renderOpen();
  });
}

/** Turns are editable while this recording is not being made. */
function refreshEditable() {
  const editable = !isLive(shown);
  for (const block of blocks) {
    const text = block.querySelector(".rc-text");
    if (editable) text.setAttribute("contenteditable", "plaintext-only");
    else text.removeAttribute("contenteditable");
    text.spellcheck = false;
  }
}

/** Words not settled yet, grouped by voice like the settled ones. */
function interimTurns(doc) {
  const turns = [];
  const lastSpeaker = doc.data.segments[doc.data.segments.length - 1]?.speaker ?? "1";
  for (const token of live.interim) {
    const last = turns[turns.length - 1];
    const speaker = token.speaker ?? last?.speaker ?? lastSpeaker;
    if (last && last.speaker === speaker) last.text += token.text;
    else turns.push({ speaker, startMs: token.startMs, text: token.text });
  }
  return turns;
}

const nearBottom = () => {
  const scroller = el("rc-scroll");
  return scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
};

function scrollToLatest() {
  const scroller = el("rc-scroll");
  scroller.scrollTop = scroller.scrollHeight;
}

function refreshLatestButton() {
  el("rc-latest").classList.toggle("hidden", following || !isLive(shown) || shown.data.segments.length === 0);
}

/**
 * Brings the text in line with the recording. `from` is the first settled
 * turn whose text may have changed: everything before it is left alone, so
 * that a long recording is not rebuilt at every word.
 */
function renderScript(from = 0) {
  const doc = shown;
  if (!doc) return;
  const { segments, markers } = doc.data;
  const root = script();
  const liveDoc = isLive(doc);

  for (const node of root.querySelectorAll(".is-pending")) node.remove();
  if (from === 0) {
    root.replaceChildren();
    blocks = [];
    // A marker stands before the first turn that starts after it.
    let next = 0;
    for (let i = 0; i < segments.length; i++) {
      while (next < markers.length && markers[next].atMs < segments[i].startMs) root.appendChild(markerLine(doc, markers[next++]));
      if (segments[i].gap) root.appendChild(h("div", "rc-gapline", tr("gap")));
      blocks.push(buildTurn(doc, segments[i].speaker, segments[i].startMs));
      root.appendChild(blocks[i]);
    }
    while (next < markers.length) root.appendChild(markerLine(doc, markers[next++]));
  } else {
    for (let i = blocks.length; i < segments.length; i++) {
      if (segments[i].gap) root.appendChild(h("div", "rc-gapline", tr("gap")));
      blocks.push(buildTurn(doc, segments[i].speaker, segments[i].startMs));
      root.appendChild(blocks[i]);
    }
  }

  const turns = liveDoc ? interimTurns(doc) : [];
  const last = segments.length - 1;
  // The first pending turn continues the last block when the voice is the
  // same, no cut stands between them and no marker was put after it.
  const lastIsTail = last >= 0 && root.lastElementChild === blocks[last];
  const continued = turns.length && lastIsTail && !live.breakNext && turns[0].speaker === segments[last].speaker ? turns.shift() : null;
  for (let i = Math.max(0, Math.min(from, last)); i <= last; i++) {
    setTurnText(blocks[i], segments[i].text, i === last && continued ? continued.text : "");
  }
  for (const turn of turns) {
    const block = buildTurn(doc, turn.speaker, turn.startMs);
    block.classList.add("is-pending");
    setTurnText(block, "", turn.text);
    root.appendChild(block);
  }

  const empty = el("rc-script-empty");
  const nothing = segments.length === 0 && turns.length === 0 && markers.length === 0;
  empty.classList.toggle("hidden", !nothing);
  if (nothing) empty.replaceChildren(core.emptyState({ icon: ico("waveform"), title: tr(liveDoc ? "live.waiting" : "library.silent"), text: liveDoc ? tr("live.waitingText") : "" }));
  if (liveDoc && following) scrollToLatest();
  refreshLatestButton();
  refreshEditable();
  if (el("rc-find").value.trim()) runFind(false);
}

function renderOpen() {
  if (!shown || view.mode !== "open") return;
  renderHead();
  renderScript(0);
  refreshBarActions();
  drawTrack();
}

function refreshBarActions() {
  const hasText = Boolean(shown?.data.segments.length);
  const busy = isLive(shown);
  el("rc-send").disabled = !hasText || busy;
  el("rc-export").disabled = !hasText;
  el("rc-find").disabled = !hasText;
}

/* ---- What the worker sends back -------------------------------------------- */

function onTokens(final, interim) {
  const doc = live.doc;
  const session = live.session;
  const { segments } = doc.data;
  let changedFrom = segments.length;
  for (const token of final) {
    const speaker = token.speaker ?? segments[segments.length - 1]?.speaker ?? "1";
    if (!doc.order.includes(speaker)) doc.order.push(speaker);
    const spoken = Math.max(0, token.endMs - token.startMs);
    const last = segments[segments.length - 1];
    // A marker put since the last word closes the turn: what follows is said after it.
    const marked = last && doc.data.markers.some((marker) => marker.atMs >= last.startMs && marker.atMs <= token.startMs && marker.fresh);
    if (last && last.speaker === speaker && !live.breakNext && !marked) {
      last.text += token.text;
      last.endMs = Math.max(last.endMs ?? 0, token.endMs);
      last.spokenMs = (last.spokenMs ?? 0) + spoken;
      changedFrom = Math.min(changedFrom, segments.length - 1);
    } else {
      segments.push({ speaker, startMs: token.startMs, endMs: token.endMs, spokenMs: spoken, text: token.text, ...(live.breakNext ? { gap: true } : {}) });
      live.breakNext = false;
      for (const marker of doc.data.markers) delete marker.fresh;
    }
  }
  live.interim = interim;
  if (final.length || interim.length) session.lastSpeechAt = Date.now();
  if (final.length) {
    session.statsDirty = true;
    touch(doc);
  }
  if (shown === doc && view.mode === "open") renderScript(Math.max(1, changedFrom));
  else renderLiveCard();
}

function onWorkerMessage(session, message) {
  if (live.session !== session) return;
  if (message.type === "tokens") {
    onTokens(message.final, message.interim);
  } else if (message.type === "error") {
    toast(errorText(message.code, { status: message.status ?? "", message: message.message ?? "" }), false);
  } else if (message.type === "state") {
    if (message.state === "stopped") {
      void finish(session);
      return;
    }
    // Still finishing: the worker's late news must not bring the buttons back.
    if (live.phase === "finishing") return;
    if (message.state === "live") {
      // A session after the first numbers the voices afresh: what follows is
      // set apart from what came before.
      if (message.generation > session.generation && message.generation > 1 && live.doc.data.segments.length) live.breakNext = true;
      session.generation = message.generation;
      if (message.language) live.doc.data.language = message.language;
    }
    setPhase({ connecting: "starting", live: "live", paused: "paused", reconnecting: "reconnecting" }[message.state] ?? live.phase);
  }
}

/* ---- Recording ---------------------------------------------------------------- */

function setPhase(phase) {
  const before = live.phase;
  live.phase = phase;
  const recorder = live.session?.recorder;
  if (recorder && recorder.state !== "inactive") {
    // The audio kept follows the words: nothing of a pause is in either.
    if (phase === "paused" && recorder.state === "recording") recorder.pause();
    else if (phase !== "paused" && recorder.state === "paused") recorder.resume();
  }
  refreshTransport();
  if (view.shown && view.mode === "library" && before !== phase) renderLibrary();
  if (view.shown && view.mode === "open") {
    applyMode();
    refreshBarActions();
    refreshEditable();
  }
}

/** The class of a refused source, never its message. */
function sourceError(error, computer) {
  if (error?.name === "NotAllowedError" || error?.name === "SecurityError") return computer ? "share_denied" : "mic_denied";
  if (error?.name === "NotFoundError" || error?.name === "OverconstrainedError") return computer ? "share_failed" : "mic_missing";
  return computer ? "share_failed" : "mic_failed";
}

/** What the browser's recorder can write, best first; "" when it has none. */
function recorderType() {
  if (typeof MediaRecorder !== "function") return "";
  return ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4"].find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

/**
 * Only Chromium's browsers (Chrome, Edge, Brave, WebView2) hand over a sound
 * with what they share. Firefox and WebKit — Safari, and Allkin Client on a
 * Mac — share the picture alone, whatever is asked: offering the computer's
 * sound there would only end in a share without sound.
 */
const isChromium = () => Boolean(navigator.userAgentData?.brands?.some((entry) => entry.brand === "Chromium")) || /\bChrom(e|ium)\//.test(navigator.userAgent);
const isMac = () => /mac/i.test(navigator.userAgentData?.platform || navigator.platform || "");
const canShareSound = () =>
  typeof navigator.mediaDevices?.getDisplayMedia === "function" && isChromium() && !window.matchMedia("(pointer: coarse) and (max-width: 720px)").matches;

async function start(options) {
  if (live.phase !== "idle") return;
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return toast(errorText("insecure"), false);
  live.phase = "starting";

  // Created inside the click, before any await: iOS leaves an audio context
  // born later suspended. It runs at the device's own rate — Firefox refuses
  // to plug a microphone into a context of another rate — and the worklet
  // brings the samples down.
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const session = {
    context,
    options,
    streams: [],
    tracks: [],
    worker: null,
    analyser: null,
    recorder: null,
    upload: null,
    wakeLock: null,
    ticker: null,
    frame: 0,
    activeMs: 0,
    lastTick: 0,
    lastLevelAt: 0,
    lastPeakAt: 0,
    peak: 0,
    lastSpeechAt: Date.now(),
    statsDirty: false,
    generation: 0,
    finishTimer: null,
  };
  live.session = session;
  live.doc = makeDoc({ startedAt: new Date().toISOString(), source: options.source });
  live.interim = [];
  live.breakNext = false;
  live.levels = [];
  refreshTransport();
  renderLibrary();

  const abort = (code) => {
    release(session);
    live.session = null;
    live.doc = null;
    live.phase = "idle";
    refreshTransport();
    renderLibrary();
    toast(errorText(code), false);
  };

  // The sound of the computer first: the browser offers its picker only on
  // the click itself, and asking for the microphone before it would use it up.
  try {
    if (options.source !== "mic") {
      const shared = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        // Chromium's hints: offer the sound with a window and with the whole
        // screen too, not with a tab alone. Without `windowAudio` a shared
        // window comes silent; a browser that does not know them ignores them.
        systemAudio: "include",
        windowAudio: "system",
      });
      session.streams.push(shared);
      for (const track of shared.getVideoTracks()) track.stop();
      // Shared without its sound — the option left off, or a surface this
      // system gives no sound for: nothing to listen to. The window comes
      // back with what to share instead.
      if (!shared.getAudioTracks().length) {
        console.warn("[recorder] the share came without an audio track");
        abort("share_silent");
        return void openNew({ silent: true });
      }
    }
  } catch (error) {
    console.error("[recorder] the computer's sound could not be shared:", error);
    return abort(sourceError(error, true));
  }
  try {
    if (options.source !== "computer") {
      session.streams.push(
        await navigator.mediaDevices.getUserMedia({
          audio: { ...(prefs.micId ? { deviceId: { ideal: prefs.micId } } : {}), channelCount: 1, echoCancellation: true, noiseSuppression: options.noise, autoGainControl: true },
        }),
      );
    }
    await context.audioWorklet.addModule(`${BASE}worklet.js`);
    await context.resume();
  } catch (error) {
    console.error("[recorder] the microphone or the audio thread could not be opened:", error);
    return abort(sourceError(error, false));
  }

  // The recording exists on the service from now on: its audio is sent while it is made.
  const { audio: none, id: unset, ...body } = live.doc.data;
  try {
    live.doc.data.id = (await api("POST", "api/transcripts", body)).id;
  } catch (error) {
    return abort(error.code);
  }

  // 16 kHz is plenty for speech: 48 kHz is divided by 3, 44.1 kHz by 2. A
  // rate that does not divide evenly is sent as it is.
  const wanted = Math.max(1, Math.floor(context.sampleRate / 16000));
  const factor = Number.isInteger(context.sampleRate / wanted) ? wanted : 1;
  const sampleRate = context.sampleRate / factor;

  // Every source goes into one mix: the words, the level and the audio kept
  // all come from it.
  const mix = context.createGain();
  for (const stream of session.streams) context.createMediaStreamSource(new MediaStream(stream.getAudioTracks())).connect(mix);
  const capture = new AudioWorkletNode(context, "recordr-capture", { processorOptions: { factor, chunkSize: Math.round(sampleRate / 10) } });
  // A node nobody listens to may not be pulled: it goes to the output through
  // a silent gain.
  const silence = context.createGain();
  silence.gain.value = 0;
  mix.connect(capture).connect(silence).connect(context.destination);
  session.analyser = context.createAnalyser();
  session.analyser.fftSize = 512;
  mix.connect(session.analyser);

  const type = options.keepAudio ? recorderType() : "";
  if (type) {
    const kept = context.createMediaStreamDestination();
    mix.connect(kept);
    session.upload = { id: live.doc.data.id, type, keep: options.audioDays, queue: [], bytes: 0, busy: false, failed: false, idle: null };
    session.recorder = new MediaRecorder(kept.stream, { mimeType: type, audioBitsPerSecond: 64000 });
    session.recorder.ondataavailable = (event) => {
      if (!event.data?.size) return;
      session.upload.queue.push(event.data);
      void pumpAudio(session.upload);
    };
    session.recorder.start(4000);
  }

  // The audio goes from the audio thread to the worker over its own channel:
  // this page is not on the way, and may be slowed down without harm.
  const channel = new MessageChannel();
  session.worker = new Worker(`${BASE}stream.js`);
  session.worker.onmessage = (event) => onWorkerMessage(session, event.data);
  session.worker.onerror = () => {
    toast(errorText("server"), false);
    void finish(session);
  };
  // The model set on the integration's page: the service knows it, Allkin is
  // told when the session is asked for.
  const asked = await api("GET", "api/status").catch(() => ({}));
  session.worker.postMessage({ type: "start", port: channel.port2, sampleRate, language: options.language, model: asked.model, terms: options.vocabulary }, [channel.port2]);
  capture.port.postMessage({ port: channel.port1 }, [channel.port1]);

  session.tracks = session.streams.flatMap((stream) => stream.getAudioTracks());
  for (const track of session.tracks) {
    // Unplugged, the sharing stopped, or the permission taken back: nothing more will come.
    track.addEventListener("ended", () => {
      if (live.session !== session || !LISTENING.has(live.phase)) return;
      toast(errorText("source_lost"), false);
      stop();
    });
    track.addEventListener("mute", refreshTransport);
    track.addEventListener("unmute", refreshTransport);
  }
  // A phone call, another app taking the audio: the system suspends the
  // context and gives it back later. It is asked to resume as soon as it may.
  context.addEventListener("statechange", () => {
    if (live.session !== session) return;
    if (context.state !== "running" && LISTENING.has(live.phase)) void context.resume().catch(() => {});
    refreshTransport();
  });

  session.lastTick = Date.now();
  session.ticker = setInterval(() => tick(session), 500);
  session.frame = requestAnimationFrame(() => drawMeter(session));
  void keepAwake(session);
  void loadLibrary();
}

/** Sends the pieces of audio in order, one at a time; a piece that failed is
 *  sent again a little later, from where the service says it stands. */
async function pumpAudio(upload) {
  if (upload.busy) return;
  upload.busy = true;
  while (upload.queue.length) {
    const piece = upload.queue[0];
    try {
      const response = await fetch(`${BASE}api/transcripts/${upload.id}/audio?offset=${upload.bytes}&keep=${upload.keep}&mime=${encodeURIComponent(upload.type)}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/octet-stream" },
        body: piece,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data) throw { status: response.status };
      upload.bytes = data.bytes;
      upload.queue.shift();
    } catch (error) {
      // Refused for good (too long, the recording deleted): the text goes on alone.
      if (error?.status === 413 || error?.status === 404 || error?.status === 400 || error?.status === 409) {
        upload.failed = true;
        upload.queue.length = 0;
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 3000));
      if (upload.closing && Date.now() > upload.closing) {
        upload.failed = true;
        upload.queue.length = 0;
      }
    }
  }
  upload.busy = false;
  upload.idle?.();
}

/** Twice a second: the clock, the end of a long silence, the figures that follow the words. */
function tick(session) {
  const now = Date.now();
  // Counted from the wall clock, not from the number of ticks: a page in the
  // background ticks once a second at best.
  if (live.phase === "live" || live.phase === "reconnecting") session.activeMs += now - session.lastTick;
  session.lastTick = now;
  live.doc.data.durationMs = Math.round(session.activeMs);
  refreshTransport();
  if (session.statsDirty && shown === live.doc && view.mode === "open") {
    session.statsDirty = false;
    renderHead();
  }
  // Nobody has spoken for the time chosen: the service bills the open line.
  const quiet = session.options.autoStopMin * 60000;
  if (quiet && live.phase === "live" && now - session.lastSpeechAt > quiet) {
    toast(tr("autoStop.done", { minutes: session.options.autoStopMin }));
    stop();
  }
}

/* ---- Waves ------------------------------------------------------------------ */

const WAVE_STEP_MS = 60;
const PEAK_STEP_MS = 500;
const WAVE_BAR = 3;
const WAVE_GAP = 2;

/**
 * Draws bars in a canvas. `value(i, count)` gives the height of bar i (0–1,
 * null for what was not heard yet); `tone(i, count)` one of "off", "on", "now".
 * The colours are the canvas's own (recorder.css): its text colour, and the
 * colours of its top and bottom borders, which it does not draw.
 */
function drawBars(canvas, value, tone) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const style = getComputedStyle(canvas);
  const colours = { off: style.color, on: style.borderTopColor, now: style.borderBottomColor };
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const count = Math.floor(width / (WAVE_BAR + WAVE_GAP));
  for (let i = 0; i < count; i++) {
    const level = value(i, count);
    const bar = Math.max(2, (level ?? 0) * height);
    ctx.fillStyle = colours[tone(i, count)] ?? colours.off;
    ctx.globalAlpha = level === null ? 0.4 : 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(i * (WAVE_BAR + WAVE_GAP), (height - bar) / 2, WAVE_BAR, bar, 1.5);
    else ctx.rect(i * (WAVE_BAR + WAVE_GAP), (height - bar) / 2, WAVE_BAR, bar);
    ctx.fill();
  }
}

/** The sound of the last seconds, the newest bar on the right. */
function drawLiveWave() {
  const canvas = view.mode === "open" ? el("rc-bar-wave") : el("rc-card-wave");
  const levels = live.levels;
  drawBars(
    canvas,
    (i, count) => levels[levels.length - count + i] ?? null,
    (i, count) => (i >= count - 3 && live.phase === "live" ? "now" : "on"),
  );
}

function drawMeter(session) {
  if (live.session !== session) return;
  const now = performance.now();
  const listening = live.phase === "live" || live.phase === "reconnecting";
  if (now - session.lastLevelAt >= WAVE_STEP_MS && listening && session.analyser) {
    session.lastLevelAt = now;
    const samples = new Uint8Array(session.analyser.fftSize);
    session.analyser.getByteTimeDomainData(samples);
    let sum = 0;
    for (const sample of samples) sum += ((sample - 128) / 128) ** 2;
    const level = Math.min(1, Math.sqrt(sum / samples.length) * 6);
    live.levels.push(level);
    if (live.levels.length > 600) live.levels = live.levels.slice(-400);
    // What the player of this recording will draw: one value every half second.
    session.peak = Math.max(session.peak, level);
    if (now - session.lastPeakAt >= PEAK_STEP_MS) {
      session.lastPeakAt = now;
      live.doc.data.peaks.push(Math.round(session.peak * 100));
      session.peak = 0;
    }
  }
  if (view.shown) drawLiveWave();
  session.frame = requestAnimationFrame(() => drawMeter(session));
}

/** A phone that locks its screen cuts the microphone. */
async function keepAwake(session) {
  try {
    session.wakeLock = await navigator.wakeLock?.request("screen");
  } catch {
    // refused (battery saver, old browser): recording goes on, the screen may lock
  }
}

// Back in front: the system let go of the wake lock, and may have suspended
// the audio.
document.addEventListener("visibilitychange", () => {
  const session = live.session;
  if (document.visibilityState !== "visible" || !session || !LISTENING.has(live.phase)) return;
  void keepAwake(session);
  if (session.context.state !== "running") void session.context.resume().catch(() => {});
});

/** Lets go of the sources and of everything that keeps the device busy. */
function release(session) {
  clearInterval(session.ticker);
  clearTimeout(session.finishTimer);
  cancelAnimationFrame(session.frame);
  for (const stream of session.streams) for (const track of stream.getTracks()) track.stop();
  void session.context.close().catch(() => {});
  void session.wakeLock?.release().catch(() => {});
}

function togglePause() {
  const session = live.session;
  if (!session) return;
  if (live.phase === "live") session.worker.postMessage({ type: "pause" });
  else if (live.phase === "paused") session.worker.postMessage({ type: "resume" });
}

function addMarker() {
  const session = live.session;
  const doc = live.doc;
  if (!session || !LISTENING.has(live.phase) || live.phase === "starting" || doc.data.markers.length >= 500) return;
  const marker = { atMs: Math.round(session.activeMs), label: "", fresh: true };
  doc.data.markers.push(marker);
  touch(doc);
  toast(tr("marker.added", { time: clock(marker.atMs) }));
  if (shown === doc && view.mode === "open") {
    // Now is the end of the text: the marker goes there, and the next words after it.
    for (const node of script().querySelectorAll(".is-pending")) node.remove();
    script().appendChild(markerLine(doc, marker));
    renderScript(Math.max(1, doc.data.segments.length));
  }
}

/** Asks the worker to end: it settles the last words, then says "stopped". */
function stop() {
  const session = live.session;
  if (!session || !LISTENING.has(live.phase)) return;
  tick(session);
  setPhase("finishing");
  if (session.recorder && session.recorder.state !== "inactive") session.recorder.stop();
  for (const stream of session.streams) for (const track of stream.getTracks()) track.stop();
  session.worker?.postMessage({ type: "stop" });
  // The worker waits 8 s for the provider; a worker that says nothing at all
  // is not waited for.
  session.finishTimer = setTimeout(() => void finish(session), 12000);
}

async function finish(session) {
  if (live.session !== session) return;
  const doc = live.doc;
  if (session.recorder && session.recorder.state !== "inactive") session.recorder.stop();
  release(session);
  session.worker?.terminate();
  doc.data.durationMs = Math.round(session.activeMs);
  for (const marker of doc.data.markers) delete marker.fresh;
  live.interim = [];
  live.breakNext = false;

  // The last pieces of audio: waited for a moment, not for ever.
  const upload = session.upload;
  if (upload) {
    upload.closing = Date.now() + 20000;
    // The recorder hands its last piece over just after it stops.
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (upload.busy || upload.queue.length) {
      await new Promise((resolve) => {
        upload.idle = resolve;
        void pumpAudio(upload);
      });
    }
    if (upload.failed) toast(errorText("audio_incomplete"), false);
  }

  live.session = null;
  live.phase = "idle";

  // Nothing said, nothing marked, a few seconds at most: no empty recording is left behind.
  const empty = doc.data.segments.length === 0 && doc.data.markers.length === 0 && doc.data.durationMs < 5000;
  if (empty) {
    doc.gone = true;
    await api("DELETE", `api/transcripts/${doc.data.id}`).catch(() => {});
    if (shown === doc) shown = null;
    live.doc = null;
    if (view.mode === "open" && !shown) showLibrary();
    else void loadLibrary();
    refreshTransport();
    return;
  }

  doc.dirty = true;
  await flush(doc);
  // What the service now holds of it: the audio, its size.
  try {
    doc.data.audio = (await api("GET", `api/transcripts/${doc.data.id}`)).audio;
  } catch {
    // The text is saved; the player comes at the next opening.
  }
  live.doc = null;
  refreshTransport();
  if (shown === doc && view.mode === "open") {
    applyMode();
    renderOpen();
    loadPlayer();
  } else void loadLibrary();
  renderLiveCard();
  void afterRecording(doc, session.options);
}

/** What the "New recording" window asked for once the recording is over. */
async function afterRecording(doc, options) {
  if (!doc.data.segments.length) return;
  if (options.shareCopy) {
    try {
      toast(tr("share.done", { path: await copyToShare(doc) }));
    } catch (error) {
      toast(tr("share.failed", { message: error?.message ?? "" }), false);
    }
  }
  const agent = options.reportOn ? agentChoices().find((choice) => choice.id === options.reportAgent) : null;
  if (agent) await sendToAgent(doc, agent, "report", tr("ask.report.prompt"), true);
}

/* ---- Saving ---------------------------------------------------------------- */

// The tab is closing or going to the background: what is not saved yet goes
// out with a request the browser finishes on its own.
window.addEventListener("pagehide", () => {
  for (const doc of new Set([shown, live.doc])) {
    if (!doc?.dirty || !doc.data.id || doc.gone) continue;
    const { audio, id, ...body } = doc.data;
    void fetch(`${BASE}api/transcripts/${id}`, { method: "PUT", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true });
  }
});

// Closing or reloading the browser tab would end the recording: the browser
// asks first.
window.addEventListener("beforeunload", (event) => {
  if (!live.session) return;
  event.preventDefault();
  event.returnValue = "";
});

/* ---- Copy, export ------------------------------------------------------------ */

const turnsOf = (doc) => doc.data.segments.map((segment) => ({ ...segment, name: voiceName(doc.data, doc.order, segment.speaker), text: segment.text.trim() }));
const exportHead = (data) =>
  tr("export.meta", {
    date: new Date(data.startedAt ?? Date.now()).toLocaleString(locale(), { dateStyle: "long", timeStyle: "short" }),
    duration: clock(data.durationMs),
  });

function asMarkdown(doc, { markers = true } = {}) {
  const data = doc.data;
  const lines = [`# ${titleOf(data)}`, "", `_${exportHead(data)}_`, ""];
  const marks = markers ? data.markers : [];
  let next = 0;
  const mark = () => lines.push(`> **${tr("marker.one")}** · ${clock(marks[next].atMs)}${marks[next].label ? ` — ${marks[next].label}` : ""}`, "");
  for (const turn of turnsOf(doc)) {
    while (next < marks.length && marks[next].atMs < turn.startMs) {
      mark();
      next++;
    }
    if (turn.gap) lines.push("---", "", `_${tr("gap")}_`, "");
    lines.push(prefs.times ? `**${turn.name}** · ${clock(turn.startMs)}` : `**${turn.name}**`, "", turn.text, "");
  }
  while (next < marks.length) {
    mark();
    next++;
  }
  return lines.join("\n");
}

function asText(doc) {
  const lines = [titleOf(doc.data), exportHead(doc.data), ""];
  for (const turn of turnsOf(doc)) lines.push(prefs.times ? `[${clock(turn.startMs)}] ${turn.name}: ${turn.text}` : `${turn.name}: ${turn.text}`, "");
  return lines.join("\n");
}

/** Subtitles: one cue per turn, on the clock of the recording. */
function asSubtitles(doc) {
  const stamp = (ms) => {
    const pad = (n, size = 2) => String(n).padStart(size, "0");
    const total = Math.max(0, Math.round(ms));
    return `${pad(Math.floor(total / 3600000))}:${pad(Math.floor((total % 3600000) / 60000))}:${pad(Math.floor((total % 60000) / 1000))},${pad(total % 1000, 3)}`;
  };
  return turnsOf(doc)
    .map((turn, index) => `${index + 1}\n${stamp(turn.startMs)} --> ${stamp(Math.max(turn.endMs ?? 0, turn.startMs + 1000))}\n${turn.name}: ${turn.text}\n`)
    .join("\n");
}

async function copyText(text, doneKey) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard refused (old browser, no permission): the selection-based way still works.
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  toast(tr(doneKey));
}

function slugOf(data) {
  return (data.title || "")
    .normalize("NFD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
}

function download(doc, content, extension, type) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type: `${type};charset=utf-8` }));
  link.download = `${slugOf(doc.data) || "recording"}-${doc.data.id ?? "draft"}.${extension}`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/** The recording as a Markdown file of the shared folder, where every agent reads. */
async function copyToShare(doc) {
  const path = `${core.share.pluginFolder(ID)}/${slugOf(doc.data) || "recording"}-${doc.data.id}.md`;
  await core.share.write(path, asMarkdown(doc));
  return path;
}

function openExportMenu(anchor) {
  const doc = shown;
  core.menu(anchor, [
    { label: tr("export.markdown"), iconHtml: ico("markdown-logo"), onClick: () => download(doc, asMarkdown(doc), "md", "text/markdown") },
    { label: tr("export.text"), iconHtml: ico("file-text"), onClick: () => download(doc, asText(doc), "txt", "text/plain") },
    { label: tr("export.subtitles"), iconHtml: ico("closed-captioning"), onClick: () => download(doc, asSubtitles(doc), "srt", "application/x-subrip") },
    "sep",
    {
      label: tr("export.copy"),
      iconHtml: ico("copy"),
      onClick: () =>
        void copyText(
          turnsOf(doc)
            .map((turn) => `${turn.name}: ${turn.text}`)
            .join("\n\n"),
          "export.copied",
        ),
    },
    {
      label: tr("export.share"),
      iconHtml: ico("folder-simple"),
      onClick: async () => {
        try {
          toast(tr("share.done", { path: await copyToShare(doc) }));
        } catch (error) {
          toast(tr("share.failed", { message: error?.message ?? "" }), false);
        }
      },
    },
  ]);
}

function openMoreMenu(anchor) {
  const doc = shown;
  const busy = isLive(doc);
  const items = [
    {
      label: tr(prefs.times ? "times.hide" : "times.show"),
      iconHtml: ico("clock"),
      onClick: () => {
        prefs.times = !prefs.times;
        savePrefs();
        el("rc-view").classList.toggle("no-times", !prefs.times);
      },
    },
  ];
  if (doc.data.audio?.bytes && !busy) {
    items.push({
      label: tr("audio.delete", { size: core.formatSize(doc.data.audio.bytes) }),
      iconHtml: ico("speaker-slash"),
      onClick: async () => {
        const ok = await core.confirm({ title: tr("audio.deleteTitle"), text: tr("audio.deleteText"), okLabel: tr("delete.ok"), danger: true });
        if (!ok) return;
        try {
          await api("DELETE", `api/transcripts/${doc.data.id}/audio`);
        } catch (error) {
          return toast(errorText(error.code), false);
        }
        delete doc.data.audio;
        loadPlayer();
        toast(tr("audio.deleted"));
      },
    });
  }
  items.push("sep", { label: tr("delete.title"), iconHtml: ico("trash"), danger: true, disabled: busy, onClick: () => void deleteRecording(doc.data.id, titleOf(doc.data)) });
  core.menu(anchor, items);
}

/* ---- Search in the recording opened ----------------------------------------- */

/** Matches are painted with the browser's highlights: the text of the turns
 *  is not touched, so words still arriving do not undo them. */
const find = { ranges: [], index: 0 };
const canHighlight = typeof Highlight === "function" && Boolean(window.CSS?.highlights);

function paintFind() {
  if (canHighlight) {
    CSS.highlights.delete("rc-find");
    CSS.highlights.delete("rc-find-current");
    if (find.ranges.length) {
      CSS.highlights.set("rc-find", new Highlight(...find.ranges.filter((range, index) => index !== find.index)));
      CSS.highlights.set("rc-find-current", new Highlight(find.ranges[find.index]));
    }
  }
  const query = el("rc-find").value.trim();
  el("rc-find-count").textContent = !query ? "" : find.ranges.length ? tr("find.count", { index: find.index + 1, total: find.ranges.length }) : tr("find.none");
  el("rc-find-prev").disabled = el("rc-find-next").disabled = find.ranges.length < 2;
}

/** Finds again; `reveal` brings the current match on screen. */
function runFind(reveal = true) {
  const needle = el("rc-find").value.trim().toLowerCase();
  const ranges = [];
  if (needle && view.mode === "open") {
    const walker = document.createTreeWalker(script(), NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => (node.parentElement?.closest(".rc-text, .rc-markline b") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.data.toLowerCase();
      for (let at = text.indexOf(needle); at !== -1; at = text.indexOf(needle, at + needle.length)) {
        const range = document.createRange();
        range.setStart(node, at);
        range.setEnd(node, at + needle.length);
        ranges.push(range);
      }
    }
  }
  find.ranges = ranges;
  find.index = Math.min(find.index, Math.max(0, ranges.length - 1));
  paintFind();
  if (reveal) revealMatch();
}

function revealMatch() {
  const range = find.ranges[find.index];
  if (!range) return;
  following = false;
  range.startContainer.parentElement?.closest(".rc-turn, .rc-markline")?.scrollIntoView({ block: "center" });
  refreshLatestButton();
}

function stepFind(step) {
  if (!find.ranges.length) return;
  find.index = (find.index + step + find.ranges.length) % find.ranges.length;
  paintFind();
  revealMatch();
}

/* ---- The player --------------------------------------------------------------- */

const audio = () => el("rc-audio");
const playerReady = () => view.mode === "open" && Boolean(shown?.data.audio?.bytes) && !isLive(shown);

/** How long the audio lasts: what the file says when it says it, the clock of the recording otherwise. */
const playerDuration = () => (Number.isFinite(audio().duration) && audio().duration > 0 ? audio().duration : (shown?.data.durationMs ?? 0) / 1000);

function pausePlayer() {
  const player = audio();
  if (player && !player.paused) player.pause();
}

function loadPlayer() {
  const player = audio();
  const on = playerReady();
  el("rc-player").classList.toggle("hidden", !on);
  el("rc-view").classList.toggle("has-audio", on);
  if (!on) {
    pausePlayer();
    player.removeAttribute("src");
    player.load();
    return;
  }
  const address = `${BASE}api/transcripts/${shown.data.id}/audio?v=${shown.data.audio.bytes}`;
  if (!player.src.endsWith(address)) {
    player.src = address;
    player.playbackRate = prefs.speed;
  }
  el("rc-speed-label").textContent = `${prefs.speed.toLocaleString(locale())}×`;
  renderPlayer();
  renderTrackMarks();
}

function renderPlayer() {
  const player = audio();
  const play = el("rc-play");
  play.innerHTML = ico(player.paused ? "play" : "pause", "fill");
  const label = tr(player.paused ? "player.play" : "player.pause");
  play.title = label;
  play.setAttribute("aria-label", label);
  el("rc-pos").textContent = clock(player.currentTime * 1000);
  el("rc-total").textContent = clock(playerDuration() * 1000);
  const track = el("rc-track");
  track.setAttribute("aria-valuemax", String(Math.round(playerDuration())));
  track.setAttribute("aria-valuenow", String(Math.round(player.currentTime)));
  drawTrack();
  markPlaying();
}

/** The whole recording as a wave; what was heard is lit. */
function drawTrack() {
  if (!playerReady()) return;
  const peaks = shown.data.peaks;
  const played = playerDuration() ? audio().currentTime / playerDuration() : 0;
  drawBars(
    el("rc-track-wave"),
    (i, count) => {
      if (!peaks.length) return 0.25;
      // Each bar is the loudest moment of its share of the recording.
      const from = Math.floor((i / count) * peaks.length);
      const to = Math.max(from + 1, Math.floor(((i + 1) / count) * peaks.length));
      let peak = 0;
      for (let at = from; at < to; at++) peak = Math.max(peak, peaks[at] ?? 0);
      return Math.max(0.08, peak / 100);
    },
    (i, count) => (i / count < played ? "on" : "off"),
  );
}

function renderTrackMarks() {
  const holder = el("rc-track-marks");
  const total = shown.data.durationMs || 1;
  holder.replaceChildren(
    ...shown.data.markers.map((marker) => {
      const flag = h("button", "rc-track-mark");
      flag.innerHTML = ico("flag", "fill");
      flag.style.left = `${Math.min(100, (marker.atMs / total) * 100)}%`;
      flag.title = `${marker.label || tr("marker.default")} · ${clock(marker.atMs)}`;
      flag.addEventListener("click", (event) => {
        event.stopPropagation();
        seekTo(marker.atMs, true);
      });
      return flag;
    }),
  );
}

function seekTo(ms, play = false) {
  if (!playerReady()) return;
  const player = audio();
  player.currentTime = Math.max(0, Math.min(ms / 1000, Math.max(0, playerDuration() - 0.05)));
  if (play && player.paused) void player.play().catch(() => {});
  renderPlayer();
}

/** The turn being heard wears a mark. */
function markPlaying() {
  const ms = audio().currentTime * 1000;
  const segments = shown?.data.segments ?? [];
  let current = -1;
  if (playerReady() && (ms > 0 || !audio().paused)) {
    for (let i = 0; i < segments.length && segments[i].startMs <= ms + 150; i++) current = i;
  }
  blocks.forEach((block, index) => block.classList.toggle("is-playing", index === current));
}

/* ---- "New recording" ---------------------------------------------------------- */

const SOURCES = ["mic", "computer", "both"];
const KEEP_DAYS = [0, 30, 90, 365];
const AUTO_STOP = [0, 2, 5, 15];
const LANGUAGES = ["auto", "fr", "en", "es", "de", "it", "pt", "nl"];
const DEFAULT_OPTIONS = { source: "mic", noise: true, keepAudio: true, audioDays: 0, autoStopMin: 5, language: "auto", vocabulary: [], reportOn: false, reportAgent: "", shareCopy: false };

/** The window's own listening, for the level of the microphone only. */
let preview = null;

function stopPreview() {
  if (!preview) return;
  cancelAnimationFrame(preview.frame);
  for (const track of preview.stream?.getTracks() ?? []) track.stop();
  void preview.context?.close().catch(() => {});
  preview = null;
}

async function startPreview(draft, redraw) {
  stopPreview();
  if (draft.source === "computer" || !navigator.mediaDevices?.getUserMedia || !window.isSecureContext) return;
  const mine = (preview = { stream: null, context: null, frame: 0, devices: [], denied: false });
  try {
    mine.stream = await navigator.mediaDevices.getUserMedia({ audio: { ...(prefs.micId ? { deviceId: { ideal: prefs.micId } } : {}), noiseSuppression: draft.noise } });
  } catch {
    mine.denied = true;
    if (preview === mine) redraw();
    return;
  }
  // The window was closed, or another microphone chosen, while the browser asked.
  if (preview !== mine) return void mine.stream.getTracks().forEach((track) => track.stop());
  mine.devices = (await navigator.mediaDevices.enumerateDevices().catch(() => [])).filter((device) => device.kind === "audioinput");
  mine.context = new (window.AudioContext || window.webkitAudioContext)();
  const analyser = mine.context.createAnalyser();
  analyser.fftSize = 512;
  mine.context.createMediaStreamSource(mine.stream).connect(analyser);
  const samples = new Uint8Array(analyser.fftSize);
  const loop = () => {
    if (preview !== mine) return;
    analyser.getByteTimeDomainData(samples);
    let sum = 0;
    for (const sample of samples) sum += ((sample - 128) / 128) ** 2;
    const level = Math.min(1, Math.sqrt(sum / samples.length) * 6);
    const bars = el("rc-new-body")?.querySelectorAll(".rc-level i") ?? [];
    bars.forEach((bar, index) => bar.classList.toggle("on", level > (index + 0.5) / bars.length / 1.5));
    mine.frame = requestAnimationFrame(loop);
  };
  redraw();
  loop();
}

function optionRow(title, note, ...actions) {
  const row = h("div", "option-row");
  const label = h("div", "option-label");
  label.appendChild(h("span", "option-title", title));
  if (note) label.appendChild(h("span", "option-note", note));
  const action = h("div", "option-action");
  action.append(...actions.filter(Boolean));
  row.append(label, action);
  return row;
}

function optionGroup(title, ...rows) {
  const group = h("section", "set-group rc-group");
  const card = h("div", "set-card set-card--list");
  card.append(...rows.filter(Boolean));
  group.append(h("div", "set-group-title", title), card);
  return group;
}

function switchControl(checked, onChange, label) {
  const control = h("label", "switch-control");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = checked;
  input.setAttribute("aria-label", label);
  input.addEventListener("change", () => onChange(input.checked));
  const knob = h("span", "switch");
  knob.setAttribute("aria-hidden", "true");
  control.append(input, knob);
  return control;
}

/** A choice among many: a raised button that says it, opening the menu of its values. */
function choiceButton(label, values, current, onPick) {
  const button = h("button", "secondary rc-choice");
  button.setAttribute("aria-haspopup", "menu");
  button.append(h("span", "", label), iconNode("caret-down"));
  button.lastChild.classList.add("rc-caret");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    core.menu(
      button,
      values.map(([value, text]) => ({ label: text, active: value === current, onClick: () => onPick(value) })),
      { choice: true },
    );
  });
  return button;
}

const agentChoices = () => (core.state?.agents ?? []).filter((agent) => agent && typeof agent.id === "string" && agent.name);

function agentPicture(agentId, small = false) {
  const picture = h("span", `rc-av${small ? " rc-av-sm" : ""}`);
  core.renderAgentAvatar?.(picture, agentId);
  return picture;
}

function renderNew(draft) {
  const redraw = () => renderNew(draft);
  const body = el("rc-new-body");
  const shareable = canShareSound();

  const sources = h("div", "rc-srcs");
  for (const source of SOURCES) {
    const card = h("button", `rc-srccard${draft.source === source ? " is-on" : ""}`);
    card.append(iconNode(SOURCE_ICON[source]), h("b", "", tr(`source.${source}.name`)), h("span", "", tr(`source.${source}.note`)));
    card.setAttribute("aria-pressed", String(draft.source === source));
    if (source !== "mic" && !shareable) {
      card.disabled = true;
      card.title = tr("source.unavailable");
    }
    card.addEventListener("click", () => {
      if (draft.source === source) return;
      draft.source = source;
      void startPreview(draft, redraw);
      redraw();
    });
    sources.appendChild(card);
  }

  // What sharing the computer's sound takes, said before the browser's own
  // window opens — and why it failed, when a share came back without sound.
  let sourceNote = null;
  const noteLines = !shareable
    ? [tr(window.allkinClient ? "source.unavailableClient" : "source.unavailable")]
    : draft.source !== "mic"
      ? [tr("source.how"), ...(isMac() ? [tr("source.howMac")] : [])]
      : [];
  if (noteLines.length) {
    const failed = shareable && newSilent;
    sourceNote = h("div", `rc-srcnote${failed ? " is-failed" : ""}`);
    const text = h("div");
    if (failed) text.appendChild(h("p")).appendChild(h("b", "", tr("source.silent")));
    for (const line of noteLines) text.appendChild(h("p", "", line));
    sourceNote.append(iconNode(failed ? "warning" : "info"), text);
    if (failed) sourceNote.setAttribute("role", "alert");
  }

  // The microphone: its level, which moves when one speaks, and its name.
  let micRow = null;
  if (draft.source !== "computer") {
    const level = h("span", "rc-level");
    for (let i = 0; i < 6; i++) level.appendChild(h("i"));
    const devices = preview?.devices ?? [];
    const used = preview?.stream?.getAudioTracks()[0]?.getSettings().deviceId ?? prefs.micId;
    const name = devices.find((device) => device.deviceId === used)?.label || tr("mic.default");
    const pick = choiceButton(
      name,
      devices.map((device, index) => [device.deviceId, device.label || tr("mic.numbered", { n: index + 1 })]),
      used,
      (deviceId) => {
        prefs.micId = deviceId;
        savePrefs();
        void startPreview(draft, redraw);
      },
    );
    pick.disabled = devices.length < 2;
    micRow = optionRow(tr("mic.title"), tr(preview?.denied ? "mic.denied" : "mic.note"), level, pick);
  }
  const noiseRow =
    draft.source === "computer"
      ? null
      : optionRow(
          tr("noise.title"),
          tr("noise.note"),
          switchControl(
            draft.noise,
            (on) => {
              draft.noise = on;
              void startPreview(draft, redraw);
            },
            tr("noise.title"),
          ),
        );
  const sourceGroup = micRow ? optionGroup(tr("group.source"), micRow, noiseRow) : null;

  const canKeep = Boolean(recorderType());
  const keepRow = optionRow(
    tr("keep.title"),
    tr(canKeep ? "keep.note" : "keep.unavailable"),
    switchControl(
      canKeep && draft.keepAudio,
      (on) => {
        draft.keepAudio = on;
        redraw();
      },
      tr("keep.title"),
    ),
  );
  if (!canKeep) keepRow.querySelector("input").disabled = true;
  let daysRow = null;
  if (canKeep && draft.keepAudio) {
    const dayText = (days) => (days ? trn("days", days) : tr("days.never"));
    daysRow = optionRow(
      tr("days.title"),
      tr("days.note"),
      choiceButton(
        dayText(draft.audioDays),
        KEEP_DAYS.map((days) => [days, dayText(days)]),
        draft.audioDays,
        (days) => {
          draft.audioDays = days;
          redraw();
        },
      ),
    );
    daysRow.classList.add("option-row--dependent");
  }
  const stopText = (minutes) => (minutes ? tr("autoStop.after", { minutes }) : tr("autoStop.never"));
  const stopRow = optionRow(
    tr("autoStop.title"),
    tr("autoStop.note"),
    choiceButton(
      stopText(draft.autoStopMin),
      AUTO_STOP.map((minutes) => [minutes, stopText(minutes)]),
      draft.autoStopMin,
      (minutes) => {
        draft.autoStopMin = minutes;
        redraw();
      },
    ),
  );

  const languageText = (code) => (code === "auto" ? tr("language.auto") : languageName(code));
  const languageRow = optionRow(
    tr("language.title"),
    tr("language.note"),
    choiceButton(
      languageText(draft.language),
      LANGUAGES.map((code) => [code, languageText(code)]),
      draft.language,
      (code) => {
        draft.language = code;
        redraw();
      },
    ),
  );
  const vocabulary = h("span", "rc-vocab");
  for (const term of draft.vocabulary) {
    const chip = h("button", "rc-tag rc-tag-btn", term);
    chip.title = tr("vocabulary.remove");
    chip.appendChild(iconNode("x"));
    chip.addEventListener("click", () => {
      draft.vocabulary = draft.vocabulary.filter((other) => other !== term);
      redraw();
    });
    vocabulary.appendChild(chip);
  }
  const addTerm = h("button", "rc-add");
  addTerm.append(iconNode("plus"), h("span", "", tr("vocabulary.add")));
  addTerm.addEventListener("click", async () => {
    const typed = await core.prompt({ title: tr("vocabulary.addTitle"), text: tr("vocabulary.addText"), okLabel: tr("vocabulary.addOk"), input: { placeholder: tr("vocabulary.placeholder"), maxLength: 300 } });
    if (typeof typed !== "string") return;
    for (const term of typed.split(/[,;\n]/).map((part) => part.replace(/\s+/g, " ").trim().slice(0, 60))) {
      if (term && !draft.vocabulary.includes(term) && draft.vocabulary.length < 200) draft.vocabulary.push(term);
    }
    redraw();
  });
  vocabulary.appendChild(addTerm);
  const vocabularyRow = optionRow(tr("vocabulary.title"), tr("vocabulary.note"), vocabulary);

  const agents = agentChoices();
  const agent = agents.find((choice) => choice.id === draft.reportAgent) ?? agents[0] ?? null;
  const pickAgent = agent
    ? choiceButton(
        agent.name,
        agents.map((choice) => [choice.id, choice.name]),
        agent.id,
        (agentId) => {
          draft.reportAgent = agentId;
          redraw();
        },
      )
    : null;
  const agentPick = h("span", "rc-agentpick");
  if (agent) agentPick.append(agentPicture(agent.id, true), pickAgent);
  const reportRow = optionRow(
    tr("report.title"),
    tr(agent ? "report.note" : "report.noAgent"),
    agent ? agentPick : null,
    switchControl(
      Boolean(agent) && draft.reportOn,
      (on) => {
        draft.reportOn = on;
        if (on && agent) draft.reportAgent = agent.id;
      },
      tr("report.title"),
    ),
  );
  if (!agent) reportRow.querySelector("input").disabled = true;
  const shareRow = optionRow(tr("shareCopy.title"), tr("shareCopy.note"), switchControl(draft.shareCopy, (on) => (draft.shareCopy = on), tr("shareCopy.title")));

  body.replaceChildren(...[sources, sourceNote, sourceGroup, optionGroup(tr("group.audio"), keepRow, daysRow, stopRow), optionGroup(tr("group.transcription"), languageRow, vocabularyRow), optionGroup(tr("group.after"), reportRow, shareRow)].filter(Boolean));
}

let newDraft = null;
/** The last share came back without sound: the window says so under its sources. */
let newSilent = false;

async function openNew({ silent = false } = {}) {
  if (live.phase !== "idle") return;
  newSilent = silent;
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) return toast(errorText("insecure"), false);
  if (!view.options) {
    try {
      view.options = await api("GET", "api/options");
    } catch (error) {
      return toast(errorText(error.code), false);
    }
  }
  newDraft = { ...DEFAULT_OPTIONS, ...view.options, vocabulary: [...(view.options.vocabulary ?? [])] };
  if (newDraft.source !== "mic" && !canShareSound()) newDraft.source = "mic";
  renderNew(newDraft);
  el("rc-new-modal").classList.remove("hidden");
  el("rc-new-start").focus({ preventScroll: true });
  void startPreview(newDraft, () => newDraft && renderNew(newDraft));
}

function closeNew() {
  stopPreview();
  newDraft = null;
  newSilent = false;
  el("rc-new-modal").classList.add("hidden");
}

function startFromNew() {
  const options = newDraft;
  if (!options) return;
  if (!recorderType()) options.keepAudio = false;
  closeNew();
  view.options = options;
  // Kept for the next time, on every device; the recording does not wait for it.
  void api("PUT", "api/options", options).catch(() => {});
  void start(options);
}

/* ---- "Send to an agent" ------------------------------------------------------- */

const ASKS = [
  ["report", "text-align-left"],
  ["actions", "list-checks"],
  ["email", "envelope-simple"],
  ["quotes", "quotes"],
  ["other", "note-pencil"],
];

/** What the window is filling in. */
let sending = null;

function renderSend() {
  const agents = agentChoices();
  el("rc-send-agents").replaceChildren(
    ...agents.map((agent) => {
      const on = agent.id === sending.agentId;
      const row = h("button", `rc-agentrow${on ? " is-on" : ""}`);
      row.setAttribute("role", "radio");
      row.setAttribute("aria-checked", String(on));
      const text = h("span", "rc-agentrow-text");
      text.append(h("b", "", agent.name), h("span", "", agent.description || ""));
      const radio = h("span", `rc-radio${on ? " on" : ""}`);
      if (on) radio.innerHTML = ico("check");
      row.append(agentPicture(agent.id), text, radio);
      row.addEventListener("click", () => {
        sending.agentId = agent.id;
        renderSend();
      });
      return row;
    }),
  );
  el("rc-send-asks").replaceChildren(
    ...ASKS.map(([kind, icon]) => {
      const button = h("button", `rc-ask${kind === sending.kind ? " is-on" : ""}`);
      button.setAttribute("aria-pressed", String(kind === sending.kind));
      button.append(iconNode(icon), h("span", "", tr(`ask.${kind}.name`)));
      button.addEventListener("click", () => {
        sending.kind = kind;
        const request = el("rc-send-request");
        request.value = kind === "other" ? "" : tr(`ask.${kind}.prompt`);
        core.setFieldError?.(request, "");
        renderSend();
        if (kind === "other") request.focus();
      });
      return button;
    }),
  );

  const data = sending.doc.data;
  const words = data.segments.reduce((all, segment) => all + countWords(segment.text), 0);
  const part = (icon, title, note, checked, onChange) => {
    // A row, not a <label>: the host draws a label as the title of a field.
    const row = h("div", `rc-part${onChange ? " is-choice" : ""}`);
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = checked;
    box.disabled = !onChange;
    box.setAttribute("aria-label", title);
    if (onChange) {
      box.addEventListener("change", () => onChange(box.checked));
      row.addEventListener("click", (event) => {
        if (event.target === box) return;
        box.checked = !box.checked;
        onChange(box.checked);
      });
    }
    row.append(box, iconNode(icon), h("b", "", title), h("span", "", note));
    return row;
  };
  const parts = [part("markdown-logo", tr("send.text"), tr("send.textNote", { words: trn("words", words) }), true, null)];
  if (data.markers.length) parts.push(part("flag", tr("send.markers"), trn("markers", data.markers.length), sending.markers, (on) => (sending.markers = on)));
  el("rc-send-parts").replaceChildren(...parts);

  const agent = agents.find((choice) => choice.id === sending.agentId);
  el("rc-send-go-label").textContent = agent ? tr("send.go", { agent: agent.name }) : tr("send.title");
  el("rc-send-go").disabled = !agent;
}

function openSend() {
  const doc = shown;
  if (!doc || !doc.data.segments.length || isLive(doc)) return;
  const agents = agentChoices();
  if (!agents.length) return toast(tr("send.noAgent"), false);
  const wanted = [prefs.askAgent, core.state?.currentAgentId].find((id) => agents.some((agent) => agent.id === id)) ?? agents[0].id;
  const kind = ASKS.some(([known]) => known === prefs.askKind) && prefs.askKind !== "other" ? prefs.askKind : "report";
  sending = { doc, agentId: wanted, kind, markers: true };
  el("rc-send-what").textContent = `${titleOf(doc.data)} · ${clock(doc.data.durationMs)}`;
  const request = el("rc-send-request");
  request.value = tr(`ask.${kind}.prompt`);
  core.setFieldError?.(request, "");
  renderSend();
  el("rc-send-modal").classList.remove("hidden");
  el("rc-send-go").focus({ preventScroll: true });
}

function closeSend() {
  sending = null;
  el("rc-send-modal").classList.add("hidden");
}

/** The recording goes into the agent's conversation as text, after the request. */
async function sendToAgent(doc, agent, kind, request, markers) {
  const text = `${request}\n\n${tr("send.message", { title: titleOf(doc.data) })}\n\n${asMarkdown(doc, { markers })}`;
  try {
    await core.sendToAgent(agent.id, text);
  } catch (error) {
    toast(tr("send.failed", { message: error?.message ?? "" }), false);
    return false;
  }
  doc.data.sent = [...doc.data.sent, { agentId: agent.id, name: agent.name, kind, at: new Date().toISOString() }].slice(-20);
  doc.dirty = true;
  await flush(doc);
  if (doc === shown && view.mode === "open") renderHead();
  else if (view.mode === "library") void loadLibrary();
  toast(tr("send.done", { agent: agent.name }));
  // The conversation beside the recording; on a phone, in its own window.
  if (window.matchMedia("(max-width: 720px)").matches) core.openTab(agent.id, "chat");
  else core.openSplit?.(agent.id, "chat");
  return true;
}

async function submitSend() {
  if (!sending) return;
  const request = el("rc-send-request");
  const asked = request.value.trim();
  if (!asked) return core.setFieldError?.(request, tr("send.required"));
  const agent = agentChoices().find((choice) => choice.id === sending.agentId);
  if (!agent) return toast(tr("send.noAgent"), false);
  const { doc, kind, markers } = sending;
  const go = el("rc-send-go");
  go.disabled = true;
  const ok = await sendToAgent(doc, agent, kind, asked, markers);
  go.disabled = false;
  if (!ok) return;
  prefs.askAgent = agent.id;
  prefs.askKind = kind;
  savePrefs();
  closeSend();
}

/* ---- The view, once ----------------------------------------------------------- */

/** Wires everything that dismisses a window: its cross, its Cancel, a click on the veil, Escape. */
function bindModal(id, onClose) {
  const modal = el(id);
  for (const button of modal.querySelectorAll(".modal-close, .modal-cancel")) button.addEventListener("click", onClose);
  modal.addEventListener("mousedown", (event) => {
    if (event.target === modal) onClose();
  });
  modal.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    onClose();
  });
}

function fillIcons(root) {
  for (const holder of root.querySelectorAll("[data-rc-icon], [data-rc-fill]")) {
    const markup = holder.dataset.rcFill ? ico(holder.dataset.rcFill, "fill") : ico(holder.dataset.rcIcon);
    // A glyph beside a label becomes a child of its button, so that the bar
    // keeps it alone on a phone, where a button with an icon loses its label.
    if (holder.tagName === "SPAN") {
      const template = document.createElement("template");
      template.innerHTML = markup;
      const glyph = template.content.firstChild;
      for (const name of holder.classList) if (name !== "rc-icon") glyph.classList.add(name);
      holder.replaceWith(glyph);
    } else holder.innerHTML = markup;
  }
}

function fillView() {
  if (view.filled) return;
  view.filled = true;
  fillIcons(el("rc-view"));
  fillIcons(el("rc-new-modal"));
  fillIcons(el("rc-send-modal"));
  const objectIcon = core.objectIcon?.("microphone", "red");
  el("rc-new-icon").innerHTML = objectIcon || ico("microphone");

  // The library's bar.
  let searchTimer = null;
  el("rc-q").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      view.query = el("rc-q").value.trim();
      void loadLibrary();
    }, 250);
  });
  el("rc-tags").addEventListener("click", (event) => {
    event.stopPropagation();
    const pick = (tag) => {
      view.tag = tag;
      renderLibrary();
    };
    core.menu(el("rc-tags"), [{ label: tr("tags.all"), active: !view.tag, onClick: () => pick("") }, ...view.tags.map((tag) => ({ label: tag, active: tag === view.tag, onClick: () => pick(tag) }))], { choice: true });
  });
  el("rc-sort").addEventListener("click", (event) => {
    event.stopPropagation();
    core.menu(
      el("rc-sort"),
      SORTS.map((sort) => ({
        label: tr(`sort.${sort}`),
        active: sort === prefs.sort,
        onClick: () => {
          prefs.sort = sort;
          savePrefs();
          renderLibrary();
        },
      })),
      { choice: true },
    );
  });
  el("rc-new").addEventListener("click", () => void openNew());
  el("rc-card-open").addEventListener("click", () => live.doc && showOpen(live.doc));

  // The recorder: on the card of the library and under the recording opened.
  el("rc-view").addEventListener("click", (event) => {
    const act = event.target.closest?.("[data-rc-act]")?.dataset.rcAct;
    if (act === "mark") addMarker();
    else if (act === "pause") togglePause();
    else if (act === "stop") stop();
  });

  // One recording.
  el("rc-back").addEventListener("click", showLibrary);
  el("rc-title").addEventListener("input", (event) => {
    if (!shown) return;
    shown.data.title = event.target.value;
    touch(shown);
  });
  el("rc-send").addEventListener("click", openSend);
  el("rc-export").addEventListener("click", (event) => {
    event.stopPropagation();
    openExportMenu(el("rc-export"));
  });
  el("rc-more").addEventListener("click", (event) => {
    event.stopPropagation();
    openMoreMenu(el("rc-more"));
  });
  el("rc-find").addEventListener("input", () => {
    find.index = 0;
    runFind();
  });
  el("rc-find").addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    stepFind(event.shiftKey ? -1 : 1);
  });
  el("rc-find-prev").addEventListener("click", () => stepFind(-1));
  el("rc-find-next").addEventListener("click", () => stepFind(1));
  el("rc-scroll").addEventListener("scroll", () => {
    following = nearBottom();
    refreshLatestButton();
  });
  el("rc-latest").addEventListener("click", () => {
    following = true;
    scrollToLatest();
    refreshLatestButton();
  });
  // The view comes back from being hidden, or the window is resized: the last
  // words must be on screen again, and the waves redrawn at their new width.
  new ResizeObserver(() => {
    if (!view.shown) return;
    if (isLive(shown) && following && view.mode === "open") scrollToLatest();
    drawTrack();
  }).observe(el("rc-view"));

  // The player.
  const player = audio();
  el("rc-play").addEventListener("click", () => (player.paused ? void player.play().catch(() => toast(errorText("audio_play"), false)) : player.pause()));
  el("rc-back10").addEventListener("click", () => seekTo((player.currentTime - 10) * 1000));
  el("rc-fwd10").addEventListener("click", () => seekTo((player.currentTime + 10) * 1000));
  el("rc-speed").addEventListener("click", (event) => {
    event.stopPropagation();
    core.menu(
      el("rc-speed"),
      [0.75, 1, 1.25, 1.5, 2].map((speed) => ({
        label: `${speed.toLocaleString(locale())}×`,
        active: speed === prefs.speed,
        onClick: () => {
          prefs.speed = speed;
          savePrefs();
          player.playbackRate = speed;
          el("rc-speed-label").textContent = `${speed.toLocaleString(locale())}×`;
        },
      })),
      { choice: true },
    );
  });
  for (const name of ["play", "pause", "timeupdate", "ended", "durationchange", "seeked"]) player.addEventListener(name, renderPlayer);
  // What a browser's recorder writes carries no length: asked for its end
  // once, the player finds it, then goes back to the start.
  player.addEventListener("loadedmetadata", () => {
    player.playbackRate = prefs.speed;
    if (Number.isFinite(player.duration)) return;
    const back = () => {
      player.removeEventListener("timeupdate", back);
      player.currentTime = 0;
    };
    player.addEventListener("timeupdate", back);
    player.currentTime = 1e9;
  });
  const track = el("rc-track");
  const seekAt = (event) => {
    const box = track.getBoundingClientRect();
    seekTo(Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)) * playerDuration() * 1000);
  };
  track.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".rc-track-mark")) return;
    track.setPointerCapture(event.pointerId);
    seekAt(event);
    const move = (moved) => seekAt(moved);
    const end = () => {
      track.removeEventListener("pointermove", move);
      track.removeEventListener("pointerup", end);
      track.removeEventListener("pointercancel", end);
    };
    track.addEventListener("pointermove", move);
    track.addEventListener("pointerup", end);
    track.addEventListener("pointercancel", end);
  });
  track.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    seekTo((player.currentTime + (event.key === "ArrowLeft" ? -5 : 5)) * 1000);
  });

  // The windows.
  bindModal("rc-new-modal", closeNew);
  el("rc-new-start").addEventListener("click", startFromNew);
  bindModal("rc-send-modal", closeSend);
  el("rc-send-form").addEventListener("submit", (event) => {
    event.preventDefault();
    void submitSend();
  });
  el("rc-send-request").addEventListener("input", () => core.setFieldError?.(el("rc-send-request"), ""));

  applyMode();
  renderFilters();
}

/* ---- Keyboard ----------------------------------------------------------------- */

document.addEventListener("keydown", (event) => {
  if (!view.shown || event.defaultPrevented) return;
  if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
  const typing = event.target.closest?.("input, textarea, select, [contenteditable]");
  const plain = !event.ctrlKey && !event.metaKey && !event.altKey;
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "f" && view.mode === "open" && shown?.data.segments.length) {
    event.preventDefault();
    el("rc-find").focus();
    el("rc-find").select();
  } else if (plain && !typing && event.key.toLowerCase() === "m" && recording()) {
    event.preventDefault();
    addMarker();
  } else if (plain && !typing && event.key === " " && !event.target.closest?.("button, [role='button']")) {
    // Space pauses and resumes, as on any recorder; on a recording that is over, it plays.
    if (recording() && (live.phase === "live" || live.phase === "paused") && (view.mode === "library" || isLive(shown))) {
      event.preventDefault();
      togglePause();
    } else if (playerReady()) {
      event.preventDefault();
      el("rc-play").click();
    }
  }
});

/* ---- Tab, app, capability ----------------------------------------------------- */

function openView(id) {
  core.openTab(null, KIND);
  if (typeof id === "string" && id) {
    fillView();
    void openRecording(id);
  }
}

Allkin.registerTabKind(KIND, {
  panels: ["rc-view"],
  icon: TAB_ICON,
  label: () => tr("name"),
  tooltip: () => (view.mode === "open" && shown ? titleOf(shown.data) : tr("app.meta")),
  activate: () => {
    view.shown = true;
    fillView();
    if (view.mode === "library") void loadLibrary();
    else {
      renderOpen();
      if (isLive(shown) && following) scrollToLatest();
    }
  },
  leave: () => {
    view.shown = false;
    if (shown && !isLive(shown)) void flush(shown);
  },
  // The tab closed, nothing shows the recording any more: it ends, saved.
  beforeClose: () => {
    pausePlayer();
    if (shown && !isLive(shown)) void flush(shown);
    if (recording() && LISTENING.has(live.phase)) {
      toast(tr("record.stoppedByClose"));
      stop();
    }
  },
  scroller: () => el(view.mode === "open" ? "rc-scroll" : "rc-lib"),
});

Allkin.registerApp({
  key: "recorder",
  get name() {
    return tr("name");
  },
  get meta() {
    return recording() ? tr("status.live") : tr("app.meta");
  },
  icon: TAB_ICON,
  open: () => openView(),
});

Allkin.provide("recorder", { open: openView });
})();
