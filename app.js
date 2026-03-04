const REPO_OWNER = "Rotstein007";
const REPO_NAME = "smashed-pumpkin";
const RELEASE_API_URL = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
const RELEASES_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases`;

const assetMap = [
  {
    id: "dl-flatpak-x64",
    sizeId: "size-flatpak-x64",
    assetName: "SmashedPumpkin-x86_64.flatpak",
    label: "Download .flatpak",
  },
  {
    id: "dl-flatpak-arm64",
    sizeId: "size-flatpak-arm64",
    assetName: "SmashedPumpkin-aarch64.flatpak",
    label: "Download .flatpak",
  },
  {
    id: "dl-windows-msi",
    sizeId: "size-windows-msi",
    assetName: "smashed-pumpkin-windows-x64.msi",
    label: "Download .msi",
  },
  {
    id: "dl-macos-x64",
    sizeId: "size-macos-x64",
    assetName: "smashed-pumpkin-macos-x64.app.zip",
    label: "Download .app.zip",
  },
  {
    id: "dl-macos-arm64",
    sizeId: "size-macos-arm64",
    assetName: "smashed-pumpkin-macos-arm64.app.zip",
    label: "Download .app.zip",
  },
];

function bytesToHuman(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "size unknown";
  }
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

function setButtonDisabled(button, text) {
  button.textContent = text;
  button.setAttribute("aria-disabled", "true");
  button.href = "#";
}

function setButtonEnabled(button, href, text) {
  button.textContent = text;
  button.setAttribute("aria-disabled", "false");
  button.href = href;
  button.target = "_blank";
  button.rel = "noreferrer";
}

function setReleaseStatus(message, ok = false) {
  const strip = document.getElementById("release-strip");
  if (!strip) {
    return;
  }
  const cls = ok ? "status-pill ok" : "status-pill";
  strip.innerHTML = `<span class="${cls}">${message}</span>`;
}

function updateAssets(assets) {
  assetMap.forEach((item) => {
    const button = document.getElementById(item.id);
    const size = document.getElementById(item.sizeId);
    if (!button || !size) {
      return;
    }

    const asset = assets.find((a) => a.name === item.assetName);
    if (!asset) {
      setButtonDisabled(button, "Coming soon");
      size.textContent = "Not attached in latest release";
      return;
    }

    setButtonEnabled(button, asset.browser_download_url, item.label);
    size.textContent = `${asset.name} · ${bytesToHuman(asset.size)}`;
  });
}

async function loadLatestRelease() {
  try {
    const response = await fetch(RELEASE_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const release = await response.json();
    const version = release.tag_name || "unknown";
    const date = release.published_at
      ? new Date(release.published_at).toLocaleDateString()
      : "unknown date";

    setReleaseStatus(`Latest release: ${version} · published ${date}`, true);
    updateAssets(Array.isArray(release.assets) ? release.assets : []);
  } catch (error) {
    console.error("Failed to load release data", error);
    setReleaseStatus("Could not load latest release. Open GitHub releases directly.");

    assetMap.forEach((item) => {
      const button = document.getElementById(item.id);
      const size = document.getElementById(item.sizeId);
      if (!button || !size) {
        return;
      }
      setButtonEnabled(button, RELEASES_URL, "Open releases");
      size.textContent = "Fallback link to GitHub Releases";
    });
  }
}

loadLatestRelease();
