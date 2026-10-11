# Smashed Pumpkin Website

The website for [Smashed Pumpkin](https://github.com/Rotstein007/smashed-pumpkin),
a Linux app for managing Pumpkin Minecraft servers.

Live at [smashed-pumpkin.rotstein.dev](https://smashed-pumpkin.rotstein.dev/).

## Local Preview

The site uses plain HTML, CSS and JavaScript. No build step is needed.

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://localhost:4173/).

## Updates

GitHub Pages publishes changes pushed to `main` or `master`. The domain is
configured in `CNAME`.

Screenshots are stored in `images/` and keep the same filenames as the app's
`data/screenshots/` folder. The home page shows a selection of the current views.

This repository is separate from the app and the Flathub manifest.

## License

[GPL-3.0-or-later](LICENSE).
