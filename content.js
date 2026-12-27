// Show the "Shorts are turned off" page instead of the Shorts player.
const extension = globalThis.browser ?? globalThis.chrome;

function blockShorts() {
  const { pathname } = location;
  if (pathname !== "/shorts" && !pathname.startsWith("/shorts/")) return;

  window.stop();
  location.replace(extension.runtime.getURL("blocked.html"));
}

blockShorts();

// YouTube changes pages without a full reload, so check after each navigation.
document.addEventListener("yt-navigate-finish", blockShorts);
