const themeKey = "smashed-pumpkin-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let preference = null;

try {
  const stored = localStorage.getItem(themeKey);
  if (stored === "light" || stored === "dark") preference = stored;
} catch {
  // System appearance still works when storage is unavailable.
}

function applyAppearance() {
  const dark = preference ? preference === "dark" : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.hidden = false;
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.title = dark ? "Use light appearance" : "Use dark appearance";
  }
}

applyAppearance();
systemTheme.addEventListener("change", applyAppearance);

document.addEventListener("DOMContentLoaded", () => {
  applyAppearance();
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(themeKey, preference);
    } catch {
      // The preference remains effective for this page.
    }
    applyAppearance();
  });

  const controls = document.querySelector(".gallery-controls");
  if (controls) {
    const buttons = [...controls.querySelectorAll("[data-view]")];
    const views = [...document.querySelectorAll("[data-screenshot]")];
    function select(view, announce = true) {
      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.view === view));
      });
      views.forEach((figure) => {
        figure.hidden = figure.id !== `view-${view}`;
      });
      if (announce) {
        const active = buttons.find((button) => button.dataset.view === view);
        document.getElementById("gallery-status").textContent = `${active.textContent} screenshot`;
      }
    }
    controls.hidden = false;
    select(buttons[0].dataset.view, false);
    buttons.forEach((button) => button.addEventListener("click", () => select(button.dataset.view)));
  }

  if (!navigator.clipboard?.writeText || !window.isSecureContext) return;
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const command = document.getElementById(button.dataset.copyTarget);
      if (!command || button.disabled) return;
      button.disabled = true;
      try {
        await navigator.clipboard.writeText(command.textContent);
        document.getElementById("copy-status").textContent = "Install command copied";
        button.textContent = "Copied";
      } catch {
        document.getElementById("copy-status").textContent = "Could not copy the command. Select the text to copy it manually.";
      } finally {
        window.setTimeout(() => {
          button.textContent = "Copy";
          button.disabled = false;
        }, 1500);
      }
    });
  });
});
