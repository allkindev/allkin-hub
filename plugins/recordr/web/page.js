// The page of Recorder's service. Recorder itself is a view of Allkin's page:
// from inside Allkin this page opens it; elsewhere it says where it is.
(() => {
  "use strict";
  const TEXTS = {
    en: "Recorder opens from the System window of Allkin, among the integrations.",
    fr: "Recorder s'ouvre depuis la fenêtre Système d'Allkin, parmi les intégrations.",
    es: "Recorder se abre desde la ventana Sistema de Allkin, entre las integraciones.",
    de: "Recorder öffnet sich über das Systemfenster von Allkin, bei den Integrationen.",
  };
  let host = null;
  try {
    host = window.parent !== window ? window.parent : null;
  } catch {
    host = null;
  }
  let language = String(navigator.language || "en").slice(0, 2).toLowerCase();
  try {
    language = host?.Allkin?.i18n?.language || language;
  } catch {
    // Another origin around this page: the browser's language stands.
  }
  document.documentElement.lang = TEXTS[language] ? language : "en";
  document.getElementById("where").textContent = TEXTS[language] ?? TEXTS.en;
  try {
    host?.Allkin?.capability?.("recorder")?.open();
  } catch {
    // Not in Allkin, or the view is not loaded: the sentence says where to go.
  }
})();
