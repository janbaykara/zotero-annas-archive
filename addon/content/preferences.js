// Pane scripts run before the pane markup is inserted, and Zotero then
// dispatches a non-bubbling `load` event on the pane's root, so listen in the
// capture phase. Inline `onload` handlers are blocked by the chrome baseline CSP.
document.addEventListener(
  "load",
  (event) => {
    if (event.target?.id !== "zotero-prefpane-__addonRef__") return;
    Zotero.__addonInstance__.hooks.onPrefsEvent("load", { window });
  },
  true,
);
