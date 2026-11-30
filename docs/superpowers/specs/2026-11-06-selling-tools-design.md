# Elevate CNC — Selling Tools & Trust Layer

**Date:** 2026-11-06
**Goal:** Turn the site from a catalog into a selling tool: build buyer confidence, and cut the manual work in quoting and pre-sale support.

## Owner decisions (2026-11-06)
1. **Quote flow: owner approves first.** The configurator does NOT email the customer. It captures the config, notifies Dillon, and gives him a ready-made quote to review and send.
2. **ROI calculator uses customer-entered numbers only.** We publish no throughput claims. The shop enters its own rate/volume; we only do arithmetic on their figures. This avoids an implied performance promise.
3. **Trust content is real or absent.** Dillon has testimonials, install photos/video, and a true machines-sold count, but has not supplied them yet. Every trust component reads from one data file and renders NOTHING when a field is empty. No invented testimonials, stats, logos or review counts, ever.

## Buyer psychology model
The sequence a $18k–$39k capex buyer moves through, and what serves each step:

| Step | Buyer question | What answers it |
|---|---|---|
| Fit | "Will it do my job?" | Machine pages, comparison table, Dwight |
| Proof | "Is this real? Who are these guys?" | **Trust layer** (testimonials, installs, count, named owner, location) |
| True cost | "What's the all-in number?" | **Quote configurator** — published prices, no "call for pricing" |
| Justification | "Can I defend this purchase?" | **ROI calculator** on their own numbers |
| Post-purchase fear | "What happens after I pay?" | **What to Expect** page (power, space, delivery, install, training, warranty) |
| Low-friction step | "How do I move without committing?" | Spec sheet download, quote request, chat |

Trust is not a widget; it is the absence of evasion. Published prices, a real address, a real phone number, a named human, stated lead time and warranty, and plain admissions of what a machine does NOT do.

## Deliverables

### 1. Proof/trust data layer — `src/lib/proof.js`
Single source for: `TESTIMONIALS[]`, `INSTALLS[]`, `COMPANY_STATS` (machines sold, years, location), `CREDENTIALS`.
Every consumer must handle empty arrays by rendering nothing. Fields Dillon has not supplied stay empty.

### 2. Quote configurator — `/quote`
- Pick machine → size → add-ons. All 9 configs are fixed-price, from `products.js`.
- Live price breakdown, lead time, warranty, financing note.
- Config is encoded in the URL so a quote is a shareable, printable link.
- Submit = Netlify Form (notifies Dillon) + HubSpot contact/deal reusing `chat.mjs` helpers.
- Customer sees confirmation; the PDF-style quote goes to Dillon to review and send.
- Printable via CSS `@media print` — no PDF library.

### 3. ROI calculator — `/roi`
Inputs supplied by the customer only (shop rate, parts/week, current outsourcing spend, hours per part).
Outputs monthly gain and payback period against a chosen machine price.
Must state plainly that figures come from the user's own inputs and are not a performance guarantee.

### 4. What to Expect — `/what-to-expect`
Power requirements, floor space, dust collection, delivery, uncrating, install, training, warranty, support, lead time. Sourced from `products.js` constants where they exist.

### 5. Printable spec sheet per machine
`/machines/[slug]/spec` — clean, print-optimised, one page per machine. Linked from each machine page.

### 6. Privacy policy + terms
Now required, not optional: the configurator and financing form collect name, email, phone, and annual revenue, and the site will run analytics.

## Constraints
- No new npm dependencies. No PDF library, no email service — Netlify Forms + print CSS.
- Reuse `PRODUCTS`, `LEAD_TIME`, `WARRANTY`, `FINANCING` from `src/lib/products.js`. Never hardcode a price or spec.
- Reuse existing components and CSS custom properties; no parallel design system.
- No fabricated proof of any kind.
- No performance or earnings guarantees.
- Deploy via Netlify CLI, then verify live (GitHub push does not publish).
