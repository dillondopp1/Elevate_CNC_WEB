# Quote configurator (/quote) notes

- Page: `src/pages/quote.astro`. All machines, sizes, SKUs, prices, add-ons, inclusions, LEAD_TIME, WARRANTY, FINANCING come from `src/lib/products.js`. No price literals in the source; the client script formats numbers only.
- URL state: `?machine=<slug>&size=<SKU>&addons=<id,id>` via `history.replaceState`. Add-on id is derived from the add-on name (slugified, parentheses dropped), e.g. `9-spindle-vertical-drill-bank`. Renaming an add-on in products.js changes its id (old shared links drop that add-on, falling back safely).
- Default machine: the product flagged `recommended` (Ridge ATC-8).
- Netlify form `quote-request`: name, company, email, phone, notes + hidden machine, machine_slug, size, sku, addons, base_price, addons_total, total, lead_time, warranty, config_summary, quote_url. Submitted by fetch POST to `/`, then an on-page confirmation says Dillon reviews and sends the quote personally. No response-time promise.
- Not wired: the HubSpot contact/deal from the spec (Deliverable 2 mentions it; this task was Netlify Forms only).
- "Included" list = the machine's `specs` sections verbatim. The "not itemized" note makes no claim about what is excluded beyond "not listed = not in the price"; Dillon should confirm whether freight/taxes/install are really outside the price and tighten the wording.
- Print: `@media print` hides topbar, navbar, footer, chat, forms, buttons; adds an Elevate CNC contact header, config link and print date. Use browser Print > Save as PDF.
- Styles are `<style is:global>` because the line items and options are JS-generated.
- Entry points: Nav CTA now "Build Your Quote" (was /#contact), footer Products list, sitemap, and machine pages (price box and each size card deep-link with machine/size preselected).
- Verified: 11 pages build; Summit + drill bank = $38,400; switching machine resets size/add-ons; no horizontal overflow at 375 and 768 (1440 not separately measured).
