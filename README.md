# The Salelkar Dispatch — Portfolio Website

Personal technical newspaper & portfolio for **Prajyot Salelkar** (MCA Candidate, Goa University), inspired by the sharp wireframe UI of **CyberLab** and styled as a modern engineering broadsheet.

## Features

- **Newspaper Broadsheet + CyberLab UI:** Newsprint gray palette (`#d9dbdc` / `#e6e8e9`), `1px` ink dividers, chamfered `.panel` containers, `IBM Plex Serif` headlines, and `IBM Plex Mono` metadata.
- **Monochrome Halftone Portrait:** Custom pre-processed halftone portrait stored locally in `assets/prajyot-halftone.png` (alongside `assets/prajyot-original.jpg`).
- **Interactive Dispatch Terminal:** Built-in shell supporting `help`, `whoami`, `ls projects`, `cat <project>`, `skills`, `education`, `contact`, `resume`, and `clear`, plus keyboard shortcuts (`1–5` for section tabs, `/` to focus the terminal).
- **Split-Pane Project Dossiers:** Dedicated engineering breakdown with architecture diagrams for **CyberLab**, **LocalServe**, **Zoion-Flashlight**, and **Park-King**.
- **Resume Download & Working Contact Form:** Bundles `assets/Prajyot_Salelkar_Resume.pdf` and includes a static-ready **Web3Forms** contact form with automatic `mailto:` fallback.
- **Print-to-PDF Ready:** Built-in `@media print` stylesheet for clean PDF exports.

## Project Structure

```text
prajyot-portfolio/
├── index.html                        # Main semantic broadsheet layout
├── .nojekyll                         # Ensures GitHub Pages serves raw static files
├── .gitignore
├── README.md
├── assets/
│   ├── Prajyot_Salelkar_Resume.pdf   # Downloadable resume PDF
│   ├── prajyot-halftone.png          # Newspaper halftone portrait
│   └── prajyot-original.jpg          # Original portrait backup
├── css/
│   └── style.css                     # Broadsheet + CyberLab design system
└── js/
    ├── data.js                       # Portfolio data & Web3Forms key config
    └── app.js                        # Tabs, split-pane dossier, terminal & form logic
```

## Local Preview

Because the site uses pure static HTML/CSS/JS with zero build tools, you can either open `index.html` directly or serve it locally:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Enable the Contact Form (Web3Forms)

1. Visit [https://web3forms.com/](https://web3forms.com/) and create a free access key using `prajyotsalelkar08@gmail.com`.
2. Open `js/data.js` and replace `"YOUR_WEB3FORMS_ACCESS_KEY"` inside `config.web3formsKey` with your key.
3. Commit and push the update — submissions will be delivered directly to your inbox.

## Customization

All portfolio content lives in `js/data.js`. To add a new project dossier, append an entry to `DISPATCH_DATA.projects` with `id`, `code`, `title`, `subtitle`, `category`, `year`, `repoUrl`, `summary`, `highlights`, `stack`, and `diagram`.

## Deploying to GitHub Pages

1. Create a public GitHub repository named **`prajyotSalelkar.github.io`** (for `https://prajyotsalelkar.github.io/`) or any repository name (e.g., `portfolio`).
2. Push this folder:

```bash
git remote add origin https://github.com/prajyotSalelkar/prajyotSalelkar.github.io.git
git branch -M main
git push -u origin main
```

3. In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
