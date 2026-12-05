# Start prompt: round 4 builder (sub-agent of cl-8.sites.conductor gen 2)

Same rules as briefs/round-2-builder.md and round-3-builder.md (read both). Touch only site/factory/dinis-cruz/cl-8/sites/previews/. Do not commit or push. Never print or read a private key or token. Plain British English, no em dashes.

Apply fixes 1 to 10 from rounds/round-4/critique.md ("Ranked fixes"), in order, across sovereignwebsite-ai/, hub/, sovereignwebsite-org/, agencies/ and design/ (fix design/ once; never fork it per page):
- Fix 1 is Dinis's rule (5 Dec 2026): every contact or call to action is `mailto:agent@riskmandate.ai`, labelled "Contact us". No link to /invite/, hub.sovereignweb.site/start/ or any other address remains.
- Fixes 2 and 3 take the critique's wording exactly, so no page claims brand-rule enforcement or hand-over that has not happened.
- Fix 8: one status line and one footer link set on all four pages; footer links point at the previews (relative), not the live sites.
- Fixes 5 and 7: no scripts; a `<details>` menu or a scrolling row is fine.

Then: confirm with grep that no `invite`, `withmandate` or `/start/` link remains in previews/; no page scrolls sideways at 390px; run html-validate and axe-core on the four pages. Re-shoot desktop 1440x900 and mobile 390x844, above the fold, JPEG under 200 KB each, over previews/shots/ (same file names). Add a "Round 4" section to previews/notes.md: what changed, what you did not change and why. Report back a 10-line summary.
