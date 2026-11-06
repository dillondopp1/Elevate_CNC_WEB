# Real terms alignment (2026-11-06)

Source: owner's invoice + Terms and Conditions of Sale, and owner confirmation.

## Changes
- index: removed the "5 star / Customer Rating" tile and its divider (informal, not from a review platform).
- products.js: added FREIGHT_ZONES, TRAINING, PRICE_VALID_DAYS, PAYMENT_TERMS (as specified), plus SALE_TERMS (180 / 5 / 10 days, 6 ft forks), WARRANTY_WEAR_ITEMS, COMPANY_ADDRESS. LEAD_TIME now "About 12 weeks from payment". FAQ and the Dwight chat prompt (netlify/functions/chat.mjs) now read LEAD_TIME instead of retyping "from deposit".
- quote: destination step (3 zones + Idaho + Outside lower 48 / not sure), invoice-style lines (equipment, options, freight, training, sales tax, total). Idaho and "not sure" show "Quoted separately" and add nothing; the total label then reads "Total (freight not included)". No tax amount is ever computed. `dest` round-trips in the URL; hidden fields: destination, freight_zone, freight, training, sales_tax, total_note, payment_terms, price_valid_days. Hero and meta softened. Print header carries the street address.
- what-to-expect: site prep list, payment, lead time + 180-day cancel, freight zones, risk of loss, 5-day damage report, acceptance, training, warranty with honest exclusions.
- terms: pricing/payment/taxes/lead time/delivery/warranty rewritten; governing law Idaho, venue Bonneville County; "full T&Cs accompany every quote and govern" note; not-legal-advice note kept.
- Address (Elevate CNC LLC, 154 E Center St, Shelley, ID 83274) in Footer, /privacy, /terms. Email untouched.

## Not sourced (deliberately not stated)
- Idaho freight and outside-lower-48 freight figures.
- Any tax amount or rate.
- When title passes (only risk of loss on delivery is stated).
- Full warranty exclusion list and cancellation terms beyond the 180-day rule. Pages say the full T&Cs list them. Existing wording about misuse/unauthorised modification was removed from what-to-expect and terms because it is not in the supplied terms.
- Which states count as "middle of the country" (label only).

## Verified
- Build: 18 pages. Ridge 4x8 + east = $28,900; adjacent $27,900; Idaho and not-sure: freight "Quoted separately", total $26,400 labelled freight not included; Idaho shows the Idaho tax line.
- No horizontal body scroll at 375 and 768 (quote, what-to-expect, terms, privacy, home at 375).
- Greps clean: "from deposit", "5★", hardcoded 1500/2000/2500/1000 in pages.
