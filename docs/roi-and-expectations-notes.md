# ROI calculator and What to Expect: notes

Pages: `/roi` (`src/pages/roi.astro`) and `/what-to-expect` (`src/pages/what-to-expect.astro`).

## /roi design

- All inputs start empty. Placeholders are units only ("$ per part", "parts", "hours per part").
- Machine and size selectors read `PRODUCTS` (JSON embedded at build). `?machine=<slug>&size=<sku>` preselects; the "Build your quote" link follows the chosen machine and size.
- Arithmetic, all on the user's numbers:
  - Outsourcing per month = per-part cost x parts/week x (52 / 12), or the monthly figure if they enter one (it wins).
  - Own labour per month = rate x hours/part x parts/week x (52 / 12).
  - Monthly figure = outsourcing + labour - the optional running cost they estimate themselves.
  - Payback months = machine price / monthly figure, shown only when the monthly figure is positive.
- Each line is rounded to whole dollars before summing, so the visible formula adds up exactly.
- Blank, negative, or non-numeric input counts as "not entered". Nothing computes until at least one line has all its inputs. No NaN or Infinity can reach the page (verified in the browser).
- The one constant we supply is 52 / 12 weeks per month, which is calendar arithmetic and is printed in the formula.
- Disclosure appears twice: a prominent "Read this first" box above the form and a repeat inside the result panel, both linking `/terms`.

## Decisions Dillon may want to revisit

1. The calculator assumes "parts per week" applies to both the outsourcing line and the labour line. A shop that outsources some parts and hand-makes others should use the monthly outsourcing field for the outsourced part.
2. Optional "monthly cost to run a machine" field added so the result is not one-sided. Blank counts as $0 and the page says that flatters the result. Remove it if you want the simpler version.
3. Payback is machine price only (no add-ons, freight, install, tax, financing). Stated on the page.

## Places written as "confirmed on your quote" because the data is missing

`/what-to-expect`:

1. Floor space: only table working area is in `products.js`. Overall footprint and clearance are not.
2. Electrical: voltage/phase and amperage or circuit sizing are not in the data. Only component kW ratings and "working voltage customized to your shop" are.
3. Dust collection on Base Camp and Ridge: no collector is in the spec, so the table says "No dust collector listed. Confirmed on your quote."
4. Compressed air: Ridge and Summit list pneumatic pop-up pins, but no pressure or flow figure exists. Base Camp lists no pneumatic parts, and the table says air is confirmed on the quote.
5. Deposit amount and payment terms.
6. Build slot date.
7. Delivery: freight cost, packing list and crate count, delivery date, and what the buyer needs ready to unload (forklift or similar).
8. Install and training format (on site, remote, or mixed) and duration. The only facts used are from `faq.astro` (setup assistance and operator training with every machine, remote setup help available).

Facts used from existing site copy rather than invented: `terms.astro` (freight, rigging, electrical hookup and dust ducting not included unless the quote says so; lead time is an estimate; warranty document supplied with machine), `faq.astro` (training, nationwide delivery from Shelley), `SupportChat.astro` (support assistant is for customers).

## Wiring

- `public/sitemap.xml`: both pages.
- Footer: "Payback Calculator" under Products, "What to Expect" under Company.
- Machine detail pages: two links under the price box (`/roi?machine=<slug>` and `/what-to-expect`).
- `/financing`: one line linking both, above the machine packages box.
- `/roi` and `/what-to-expect` link to each other, to `/quote`, and to `/financing`.

## Existing copy worth a look (not changed, out of scope)

- `financing.astro` says "A CNC machine is an investment that generates revenue from day one" and "your machine pays for itself". That reads as an implied earnings promise and sits oddly beside the new calculator disclosure.
- `about.astro` and `faq.astro` state setup and training in general terms; they would need to match whatever the quote says once the specifics are filled in.
- Page hero labels on older pages type a literal `// ` (for example `// Financing`). New pages use plain labels.
