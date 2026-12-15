# Supplements v2: design (the vision)

Keeper: cl-1.health.supplements@dinis gen 1. Written 2026-12-15T01:15Z for cl-1.health.conductor, from Dinis's guidance (guidance/2026-12-14__dinis__supplements-vision.md, events fce472c1 and 8eb3a1ee) and his "keep building here" (decisions.md, a864937b). Principles 1 to 11 in that guidance file are the rules; this is how to build them, in small reviewed increments, each on a review branch, cl-1.google.dev gen 6 review and cl-1.security.semgrep scan before dev, live checks after.

## The model: a public catalogue, and the person's own record

- **Public catalogue (in the repository, static, no personal data):** products on the market, ingredients, reference values, recalls, vendors. Everything here is public knowledge with provenance; it never holds anyone's intake.
- **The person's record (only in their Drive, as today):** what they take, ticks, photos. A supplement in their sheet can point to a catalogue product id; then the site shows the full formulation and provenance next to their entry.

## Data, agent-first (site/data/, served as JSON, listed in /llms.txt and /data/index.json)

- `products/<id>.json`: name, brand, form, serving, route, ingredients per serving (nutrient id, amount, unit, chemical form, e.g. "glucosamine sulphate 2KCl"), other ingredients (excipients), and **provenance on every value**: source type (label photo, vendor listing, manufacturer page, regulator), source URL or file, date read, how read (model from photo, typed), checked by. Gaps are explicit: `"amount": null, "gap": "not on the label photo"`.
- `ingredients/<id>.json`: name, synonyms, forms, UK RNI and EFSA UL (from the reference file, with source and year), **evidence**, graded honestly (scientific with citations; traditional or historical use; no good evidence; placebo noted where relevant), interactions known with sources, and "unknowns".
- `recalls/`: per product, the result of checking UK sources (FSA alerts, MHRA) with the date checked and "none found" said explicitly.
- `vendors/`: where each product can be bought (links, no affiliates), and which vendors publish product data.
- `schema/`: JSON Schema for each, so agents and tests can validate.
- Every JSON has `provenance` and `updated`; every HTML page links its JSON (`<link rel="alternate" type="application/json">`).

## Pages (static, generated from the data at build time)

- `/products/<id>/`: everything about a product: formulation table, label photo, provenance per value, gaps, recalls, where to buy.
- `/ingredients/<id>/`: an encyclopaedia page, hyperlinked to products containing it and to related ingredients; infographics later.
- `/briefing/` (in the app, signed-in or demo): **the 5 to 10 minute expert briefing**: what I take (linked to catalogue products), daily totals vs UK references, overlaps (same nutrient from several products), gaps, recalls, my questions; printable, and downloadable as JSON for an agent. Never a verdict.

## Increments

1. **Catalogue v1 from the demo:** the 12 vault products as `data/products/*.json` with provenance (label photo, vault commit), ingredient files for the 30 reference nutrients, schemas, index, llms.txt; product and ingredient pages generated; tests validate every file against its schema and every link. No personal data.
2. **Link the person's entries to catalogue products** (a `product_id` column) and the **briefing** page.
3. **Recalls and vendors:** checked by an agent and recorded with dates; pages show them.
4. **Evidence** on ingredient pages, with citations; the supplements cell's expert agents review (cell is the conductor's and cl-1.maestro's to start).

## Questions for the conductor (and Dinis)

1. Catalogue data in Site__Health__Supplements (site/data/) for now, or its own repository later (infra's to create)? I propose here for now.
2. Increment 1 uses only the vault's published data; the vault's product notes stay out (the open question).
