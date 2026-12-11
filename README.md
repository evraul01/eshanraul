# Eshan Raul — Academic Portfolio

A responsive, multi-page astronomy portfolio built for GitHub Pages with plain HTML, CSS, and JavaScript. There is no build step or framework.

## Pages

- `index.html` — Home and current highlights
- `about.html` — Background, life path, and other interests
- `research.html` — Research overview and publications
- `research-atmospheres.html` — Exoplanet atmospheres and retrievals
- `research-dynamics.html` — Exoplanet dynamics
- `research-disks.html` — Protoplanetary disk chemistry
- `research-technosignatures.html` — Fusion-drive technosignature modeling
- `outreach.html` — Communication, public engagement, teaching, talks, and advocacy
- `contact.html` — Contact routes and profile links

The research pages share a plain-language/scientific explanation switch. The selected mode is remembered in the visitor's browser.

Historical visual comparisons live under `archive/`. They are intentionally absent from the public navigation and include `noindex` metadata. Open `archive/index.html` directly to compare them.

## Content updates

The current content is based on `Eshan_Raul_Curriculum_Vitae.pdf` and the supplied biography. Replace the PDF in `assets/` when a new CV is ready.

Publication metrics are labeled with their source and date because citation counts change over time.

## Preview locally

From this directory:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/`.

## GitHub Pages

The public site is deployed from the `main` branch at:

https://evraul01.github.io/eshanraul/
