# Final pre-deploy fixes

Applied items 1-13 and 15 (partly). Build: 18 pages, clean.

- 1 Homepage financing copy no longer promises earnings; points to /roi. 5-star tile untouched.
- 2/3 Privacy: support bullet now says shared password + serial collected; HubSpot bullet mentions chat-content note.
- 4 Notices: financing + quote forms link /privacy; Dwight and Support chat show a one-line "AI assistant ... sent to Anthropic" note (static markup, styles in existing is:global blocks).
- 5 Homepage machines-sold tile reads COMPANY_STATS.machinesSold; tile (and divider) not rendered if null/empty.
- 6 FAQ prices derived from products.js (minPrice, fmtPrice, Summit add-on price).
- 7 Quote CTAs -> /quote or /quote?machine=<slug> (hero, Ridge feature, compare table, MachineCard). "Start the Conversation" and contact links left alone.
- 8 Quote submit button disabled by default, enabled by script after configuration is set; noscript line with phone number.
- 9 "Prices are not locked until a written quote is issued." added to the quote sheet (prints).
- 10 Spec link reworded. 11 what-to-expect uses minPrice(). 12 .testimonial* CSS deleted (zero references in src/). 13 add-on note guarded.
- 14 NOT applied: nav already has 5 links plus the CTA; two more would crowd it between 768 and ~1000px.
- 15 Deleted zoho.js, zoho_cache.json, laser_catalog.json (only zoho.js imported the JSON files; nothing imports zoho.js). KEPT machine_catalog.json: scripts/sync-zoho-catalog.mjs reads and writes it. That script is itself orphaned and could be removed together with the file.

Not changed: quote.astro hero line "The total below is the real price." still reads firmly; consider softening.
