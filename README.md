# Smashed Pumpkin Website

Official download + feature website for Smashed Pumpkin.

## Stack

- Static HTML/CSS/JS
- GitHub Pages deployment via Actions
- Latest release assets loaded from GitHub API

## Local preview

From this directory run any static server, for example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## GitHub setup

1. Create a new repository, for example `smashed-website`.
2. Push this folder contents to that repository.
3. In GitHub settings, enable Pages using **GitHub Actions**.
4. Ensure the `CNAME` file contains your production domain (`smashed-pumpkin.rotstein.dev`).
5. Point DNS to GitHub Pages:
   - `A` records for apex (`@`) to GitHub Pages IPs, or
   - `CNAME` for subdomain to `<username>.github.io`.

## Notes

- Download buttons are populated from the latest release assets in `Rotstein007/smashed-pumpkin`.
- If assets are missing, buttons gracefully fall back to the releases page.
