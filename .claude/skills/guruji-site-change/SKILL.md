---
name: guruji-site-change
description: "Edits the Jyotish Guru Vinod Sharma Ji website safely. Use for changes to services, booking form, planets section, map, PWA or SEO of this site."
---

# Guruji website change

## Steps
1. Before: `python3 .claude/skills/guruji-site-change/scripts/check_site.py` from the repo root. Note what already fails.
2. Make the change. Keep the single-file style; add no framework or build step.
3. Run the check again. Then open the page at 390 px and 1280 px wide and look at it. Test every button you touched, including WhatsApp and call links.
4. Confirm there is no sideways scrolling and no console error.

## Rules for this project
- Never invent years, awards, reviews, prices, customer counts or certificates. Use only what the owner confirmed.
- `deploy.sh` stamps the build and pushes straight to the live site with `git add -A`. Run it only after the owner says yes, and check `git status` first.
- When a cached file changes, raise the `CACHE` name in `sw.js`.
- UPI ID and service fees come only from the client. Check the QR amount and name before release.
- Make no promise of results from any remedy or reading, and no medical claims.
- Keep the 3D part lazy-loaded and paused off screen.
- Do not remove `google1122e2aba419b191.html`; it proves ownership to Google.

## Finish
- Work on a new branch, never straight on the default branch. Show the owner the diff in plain words.
- Say honestly what was tested and what was not. Never print or commit secrets.
