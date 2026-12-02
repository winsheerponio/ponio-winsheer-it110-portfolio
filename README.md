# JSON-Driven Personal Portfolio

**Author:** Winsheer S. Ponio  
**Course/section:** IT-110 · AIBJ1

## Description

A responsive personal portfolio that loads its profile, skills, education, projects, and contact links from `data/portfolio.json`. JavaScript fetches the JSON file and builds the page content dynamically.

## Technologies

- HTML5
- CSS3 (Flexbox, CSS Grid, responsive media queries)
- Vanilla JavaScript
- Static JSON

The current site does not load Bootstrap or other frameworks. The earlier portfolio is listed as a past project; its original Bootstrap use is not part of this website.

## Features

- JSON-driven portfolio sections and repeatable project cards
- Loading, retry, and readable error states for JSON loading
- Responsive navigation for mobile screens
- Light/dark theme switch
- Project category filters and search
- Link to final defense materials
- Active section navigation and back-to-top control
- Keyboard focus styles and reduced-motion support

## Run locally

Because the site uses `fetch()`, open it through a local web server instead of double-clicking `index.html`.

From this folder in PowerShell, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

## GitHub

- GitHub profile: <https://github.com/winsheerponio>
- Previous portfolio source: <https://github.com/winsheerponio/winsheerponio.github.io>
- Final project repository: <https://github.com/winsheerponio/ponio-winsheer-it110-portfolio>
- Live GitHub Pages site: <https://winsheerponio.github.io/ponio-winsheer-it110-portfolio/>

## Images and privacy

The bike and van photographs were supplied by the author. The banking-program output is reused from the author's previous portfolio repository. The student-record preview is redrawn as a menu-only illustration; personal sample names and contact details are excluded. The database, student-record, and earlier-portfolio artwork are original illustrations, not screenshots.

The JSON includes project entries based on the earlier portfolio. Review the project descriptions, education dates, and skills for accuracy before submitting. Add repository/demo URLs for the coursework projects if you have them.

## Before submission

1. Confirm all portfolio details in `data/portfolio.json`.
2. Replace any project preview or link with a current screenshot/demo if available.
3. Create a new public repository and update the repository and live-site links above.
4. Enable GitHub Pages from the `main` branch and repository root.
5. Test the deployed site and capture the required desktop and mobile screenshots.
