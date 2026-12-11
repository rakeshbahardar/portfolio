# Rakesh Bahardar — Architect

Portfolio website: projects, B.Arch thesis (Experience Center, Biratnagar), writing, sketches and contact.

## Structure

- `site/` — the website (`index.html`, images in `img/`, three.js in `js/`)
- `scripts/check_site.py` — checks the page parses and every referenced file exists
- `.github/workflows/deploy.yml` — runs the check on every push and pull request, then deploys `site/` to GitHub Pages from `main`

## Editing

Edit `site/index.html` (projects are in the `DEF` list near the top of the main script), add images to `site/img/`, then push to `main`. The check runs first; if it passes, the site redeploys in about a minute.

Run the check locally with `python scripts/check_site.py`.

Note: the in-page "+ Project" editor uses Claude artifact storage and only appears on the claude.ai version of the site.
