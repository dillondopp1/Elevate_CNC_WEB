# Spec sheet (Deliverable 5)

- Route: `src/pages/machines/[slug]/spec.astro` -> `/machines/<slug>/spec` (3 pages via `getStaticPaths()` over `PRODUCTS`).
- All content (sizes, SKUs, areas, prices, add-ons, specs, LEAD_TIME, WARRANTY, FINANCING) is read from `src/lib/products.js`; nothing hardcoded. Contact details are the same as in quote.astro's print header.
- Date: build date is the static fallback; a small script replaces it with the viewing/printing date. Text says specs and pricing are current as of that date, confirmed on a written quote, and prices are not locked.
- Printed URL: canonical URL at build, replaced by the actual `location` on load.
- Print CSS follows quote.astro (`.no-print`, hides topbar/navbar/footer/Dwight/buttons), `@page` 0.5in margins, `break-inside: avoid` on spec sections and tables, black-on-white using `var(--dark)`.
- Wiring: "Download spec sheet (PDF)" button above Full Specifications on the machine page; 3 URLs added to `public/sitemap.xml`; sheet links back to the machine page and `/quote?machine=<slug>`.
- Verified: build 18 pages; ridge spec contains 26,400; no horizontal scroll at 375. Not verified: 768/1440 by eye, actual printed page count in a browser print dialog.
