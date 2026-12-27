// Show the "Shorts are turned off" page instead of the Shorts player.
const extension = globalThis.browser ?? globalThis.chrome;

// Stays null until the saved setting loads, so a paused blocker never redirects.
let enabled = null;

function blockShorts() {
  if (!enabled) return;

  const { pathname } = location;
  if (pathname !== "/shorts" && !pathname.startsWith("/shorts/")) return;

  window.stop();
  location.replace(extension.runtime.getURL("blocked.html"));
}

function setEnabled(value) {
  enabled = value;
  // hide.css hides Shorts unless this attribute is present.
  document.documentElement.toggleAttribute("data-noshorts-paused", !enabled);
  blockShorts();
}

extension.storage.local.get({ enabled: true }).then(
  (settings) => setEnabled(settings.enabled),
  () => setEnabled(true)
);

// Apply the popup switch to open tabs straight away.
extension.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.enabled) {
    setEnabled(changes.enabled.newValue ?? true);
  }
});

// YouTube changes pages without a full reload, so check after each navigation.
document.addEventListener("yt-navigate-finish", blockShorts); // www.youtube.com
window.addEventListener("state-navigateend", blockShorts); // m.youtube.com
