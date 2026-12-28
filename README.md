# APERTURE Institute (v2)

Refined academic editorial edition of the APERTURE Institute website, maintained independently from the original repository and live site.

## Independent GitHub Pages Deployment

This project is configured for standalone deployment to the `aperture-institute-v2` repository via `.github/workflows/deploy.yml`:

- Local / preview builds use `base: '/'`.
- GitHub Pages builds set `VITE_BASE_PATH=/aperture-institute-v2/` automatically in the workflow.
- All original page paths (`/index.html`, `/about.html`, `/programs.html`, `/programs/english.html`, `/programs/examination-preparation.html`, `/programs/professional.html`, `/learning-experience.html`, `/faqs.html`, `/contact.html`) and `?program=` inquiry links are preserved.
- `public/404.html` preserves deep links and query parameters on GitHub Pages.

## Local Development

```bash
npm install
npm run dev
npm run build
```

To test the GitHub Pages subpath build locally:

```bash
VITE_BASE_PATH=/aperture-institute-v2/ npm run build
```
