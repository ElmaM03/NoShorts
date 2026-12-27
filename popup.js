const extension = globalThis.browser ?? globalThis.chrome;
const toggle = document.getElementById("enabled");
const status = document.getElementById("status");

function render(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled
    ? "Shorts are hidden on YouTube."
    : "Paused. Shorts are showing.";
}

extension.storage.local.get({ enabled: true }).then(({ enabled }) => render(enabled));

toggle.addEventListener("change", async () => {
  const enabled = toggle.checked;
  await extension.storage.local.set({ enabled });
  render(enabled);
});
