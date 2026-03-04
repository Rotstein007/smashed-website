const THEME_STORAGE_KEY = "smashed-pumpkin-theme";

function applyTheme(theme) {
  const root = document.documentElement;
  const nextTheme = theme === "light" ? "light" : "dark";
  root.dataset.theme = nextTheme;

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    const lightMode = nextTheme === "light";
    toggle.setAttribute("aria-label", lightMode ? "Switch to Dark Mode" : "Switch to White Mode");
    toggle.setAttribute("title", lightMode ? "Switch to Dark Mode" : "Switch to White Mode");
    toggle.setAttribute("aria-pressed", lightMode ? "true" : "false");
  }
}

function setupThemeToggle() {
  let storedTheme = "dark";
  try {
    const persisted = localStorage.getItem(THEME_STORAGE_KEY);
    if (persisted === "light" || persisted === "dark") {
      storedTheme = persisted;
    }
  } catch (error) {
    console.warn("Theme preference could not be read", error);
  }

  applyTheme(storedTheme);

  const toggle = document.getElementById("theme-toggle");
  if (!toggle) {
    return;
  }

  toggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme = current === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.warn("Theme preference could not be saved", error);
    }
  });
}

function setupHeaderScrollEffect() {
  const header = document.querySelector(".window-bar");
  if (!header) {
    return;
  }

  let previousState = false;
  const update = () => {
    const nextState = window.scrollY > 14;
    if (nextState !== previousState) {
      header.classList.toggle("scrolled", nextState);
      previousState = nextState;
    }
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupRevealAnimation() {
  const targets = Array.from(document.querySelectorAll("main > section"));
  if (targets.length === 0) {
    return;
  }

  targets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index * 80, 360)}ms`);
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  targets.forEach((element) => observer.observe(element));
}

async function writeToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "true");
  helper.style.position = "fixed";
  helper.style.left = "-9999px";
  document.body.appendChild(helper);
  helper.select();
  document.execCommand("copy");
  document.body.removeChild(helper);
}

function setupCommandCopyButtons() {
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));
  if (copyButtons.length === 0) {
    return;
  }

  copyButtons.forEach((button) => {
    const initialText = button.textContent.trim() || "Copy";

    button.addEventListener("click", async () => {
      const targetId = button.dataset.copyTarget || "";
      const source = targetId ? document.getElementById(targetId) : null;
      const content = source ? source.textContent.trim() : "";
      if (!content) {
        return;
      }

      try {
        await writeToClipboard(content);
        button.textContent = "Copied";
        button.classList.add("copied");

        window.setTimeout(() => {
          button.textContent = initialText;
          button.classList.remove("copied");
        }, 1200);
      } catch (error) {
        console.error("Failed to copy command", error);
      }
    });
  });
}

setupThemeToggle();
setupHeaderScrollEffect();
setupRevealAnimation();
setupCommandCopyButtons();
