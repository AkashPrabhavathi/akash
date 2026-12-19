# Akash S | Portfolio

Personal portfolio website built with plain HTML, CSS and JavaScript. No framework and no build step.

## Features

- Dark and light theme, remembered between visits
- Project timeline with filters and "How it works" steps
- Scam message checker demo (simple keyword rules, runs in the browser)
- Live GitHub repositories section using the public GitHub API
- Search palette (`Ctrl + K`), 30-second summary, contact form, copy email, share button
- Live links to the CareerTrust AI and Sovereign Trust Shield apps
- Download CV button, responsive layout, reduced-motion support, print stylesheet
- SEO tags, Open Graph tags and favicon

## Project structure

```
index.html      page content
style.css       all styles
script.js       all behaviour
assets/         photo, favicon and CV
```

## Run locally

Open `index.html` in a browser. Or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy on GitHub Pages

1. Create a repository, for example `portfolio`, and upload all files.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be live at `https://AkashPrabhavathi.github.io/portfolio/` after a minute or two.

## Customise

- Text and projects: edit `index.html`.
- Colours: change the variables at the top of `style.css` (`--gold`, `--bg`).
- GitHub username for the repositories section: edit the URL in `script.js`.
- CV: replace `assets/Akash_S_Resume.pdf`.

## Notes

The scam checker is a simplified demo and not the full CareerTrust AI engine.

## License

MIT
