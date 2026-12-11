# v1.2.0 verification
- Node JS syntax: passed.
- Chromium Persian and English: five product cards, business category-specific guidance, business message and mailto generation, stale business preview invalidation, technical message preparation, theme toggle, and 390px horizontal overflow check: passed.
- Browser tests used inline copies of exact local CSS/JS because direct file navigation was blocked by the test environment. Actual file loading on the user's machine, clipboard permissions, email delivery, deployment and real domain were not verified.


## v1.3.0 checks
- [x] RootNet logo asset included and referenced from Persian and English pages.
- [x] Persian company website points to https://rootnet.ir.
- [x] English company website points to https://rootnetai.com.
- [x] Personal LinkedIn and RootNet company LinkedIn links included.
- [x] Managing Director & CEO role appears in both languages.
- [x] Responsive CSS added for company profile and LinkedIn buttons.
- [ ] Verify external links in a live browser after deployment.

## v1.4.0 checks
- [x] Added `#activity` section and navigation links on Persian (`index.html`) and English (`en/index.html`).
- [x] Added `assets/github-activity.css` and `assets/github-activity.js` with light/dark theme variables and Persian/Gregorian calendar formatting.
- [x] Added `scripts/fetch-contributions.mjs` and `.github/workflows/update-contributions.yml` reading only anonymized `contributionCalendar` counts.
- [x] Verified JavaScript syntax with Node.js.
- [ ] Add `GH_CONTRIB_TOKEN` secret (`read:user` scope) in GitHub repository settings and run workflow once after push.
