# Amir Emadi — v1.4.0 review build
Open index.html directly or run `python -m http.server 8888 --bind 127.0.0.1`.
Persian and English pages use shared local CSS/JS. No backend, CDN or tracking. The discussion form prepares a message locally; the email action opens the visitor's mail application, and does not send automatically. The email in the CV is used in the mailto link; confirm before publishing. No phone, CV, portrait, education claims or unverified technical details included.
Preview uses noindex (not access control). No CNAME until domain is ready. Before launch confirm product descriptions and public email, remove noindex and update canonical, hreflang, schema and sitemap when switching domains. Do not publish private review material.
GitHub Pages: publish main / root, after reviewing contents. For an existing repo clone it and replace obsolete website files rather than force pushing.

v1.3.0: independent business and technical discussion forms; both prepare text locally. RootNet Business Systems is a proposed English descriptive name for سامانه‌ساز ریشه. Confirm naming and email before publication. No AI or automatic delivery is implemented. Suggested business use cases are illustrative.

v1.4.0: added anonymous GitHub contribution calendar widget (`data/contributions.json`) updated via GitHub Actions (`.github/workflows/update-contributions.yml`).
To activate automatic contribution syncing:
1. Enable "Private contributions" in your GitHub profile Contribution settings.
2. Create a classic Personal Access Token with only the `read:user` scope.
3. Add it as a repository secret named `GH_CONTRIB_TOKEN` in Settings -> Secrets and variables -> Actions.
4. Run the "Sync Anonymous GitHub Contributions" workflow manually once from the Actions tab (afterward it runs automatically every 12 hours).
