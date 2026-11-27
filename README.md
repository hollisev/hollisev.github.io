# Holli Severns portfolio

A standalone Hugo homepage. No theme, JavaScript framework, or build dependencies beyond Hugo.

Preview: `hugo server --port 1314`
Build: `hugo --minify`

Project cards are in `data/projects.yaml`. Homepage copy is in `layouts/index.html`; styles and motion are in `static/`.

The homepage uses Holli's project photographs from Clem Studio, downloaded locally for this authorized portfolio redesign. Photography provenance and original links are recorded in `ASSETS.md`. Six selected-work cards link to local case studies under content/work, with image galleries and next-project navigation. The supplied resume is served from static/downloads.

GitHub Pages: push this folder as a repository, select GitHub Actions in the repository's Pages settings, then run the included workflow. It uses the repository's Pages URL as Hugo's base URL, supporting both custom domains and project repositories. No repository or deployment has been created yet.

Typography: League Spartan Variable is bundled under its included OFL license. Myriad Pro uses a local installed font, or the preview-only Adobe font asset during `hugo server`. The preview font is excluded from Git and production templates. Before public hosting, configure a licensed Myriad Pro webfont or Adobe Fonts kit; other visitors otherwise receive the system fallback.
