# Contributing

Thanks for helping improve the Smashed Pumpkin website.

## Scope

This repository contains the static website for:
- feature overview
- downloads
- project/about information

## Local preview

Run a local server in the repository root:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Pull request guidelines

1. Keep changes focused and small.
2. Preserve relative links and file paths for GitHub Pages.
3. Test all main pages manually:
   - `index.html`
   - `downloads.html`
   - `features.html`
   - `about.html`
4. If you add media assets, place them under `images/`.
5. Do not add build tooling unless maintainers explicitly request it.

## Style notes

- Keep the visual style coherent with the existing GNOME-inspired theme.
- Prefer semantic HTML and minimal JavaScript.
- Maintain accessibility basics (`alt`, `aria-label`, keyboard-usable controls).

## Licensing

By contributing, you agree that your contributions are licensed under GPL-3.0-or-later (see `LICENSE`).
