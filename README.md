# Smashed Pumpkin Website

Official website for Smashed Pumpkin (downloads, features, and project info).

## Tech

- Static HTML/CSS/JS
- GitHub Pages deployment via GitHub Actions
- No build step required

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Repository layout

- `index.html` home
- `downloads.html` install/download page
- `features.html` feature overview
- `about.html` project and maintainer info
- `styles.css` global styles
- `app.js` theme toggle, reveal effects, copy buttons
- `images/` website assets and screenshots
- `.github/workflows/pages.yml` Pages deployment workflow
- `CNAME` custom domain

## Open-source files

- `LICENSE` (GPL-3.0-or-later)
- `CONTRIBUTING.md`

## Deployment (GitHub Pages)

1. Create a new GitHub repository (for example `smashed-website`).
2. Push this directory as the repository root.
3. In GitHub: `Settings -> Pages -> Source` and select **GitHub Actions**.
4. Keep `CNAME` in the repo and set your domain there.
5. Configure DNS for your domain:
   - Subdomain: `CNAME` to `<your-user>.github.io`
   - Apex domain: GitHub Pages A/AAAA records (if needed)
6. Push to `main` (or `master`) to trigger deployment.

## Downloads behavior

- Linux: shown as Flathub install command
- Windows: shown as winget install command
- macOS: direct buttons using latest successful `desktop-builds` workflow artifacts via `nightly.link`
