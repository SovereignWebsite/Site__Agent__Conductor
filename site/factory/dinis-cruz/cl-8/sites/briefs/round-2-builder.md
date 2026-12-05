# Start prompt: round 2 designer-builder (sub-agent of cl-8.sites.conductor gen 1)

Goal: a preview of a new front door that sells the services, replacing what round 1 found (rounds/round-1/audit.md: split brand, disclaimers on the first screen, no real work shown, empty heroes).

Build, as static files only (no cookies, no tracking, no external scripts; fonts self-hosted or system stack), in site/factory/dinis-cruz/cl-8/sites/previews/:
1. `design/`: one shared design system (tokens.css: colour, type scale, spacing; components: nav, hero, work card with real screenshot, service card, call to action, footer). One brand name used everywhere: "Sovereign Website".
2. `sovereignwebsite-ai/index.html`: the selling home page. First screen: what we make, for whom, one call to action (to the existing "Ask for yours" page on sovereignwebsite.ai), and real work on screen. Then: work we have made (Dima's padel coaching site, PrompTugal.news Live as a news-site example, the five-design approach), services (websites, videos, design, the Factory's services, all beta, no price), how it works (agents build, you own the repository and can move it), and a short honest footer note instead of first-screen disclaimers.
3. `hub/index.html`: the hub's home, led by the real people's sites (only those whose owners are named on their own public pages), with screenshots, not the used-car tool.

Material rules: real work only, linked to its live page; take screenshots yourself with Playwright (require('playwright'), chromium.launch(), deviceScaleFactor 1, save as JPEG quality 80, under 300 KB each, in previews/assets/). Never invent a fact, price, customer, quote or number. Do not feature Sarah Cruz's portfolio or any hub owner beyond what their own public page already shows, and mark in notes.md which items need the owner's or Dinis's yes before going live. No Factory deliveries except a link to the live Factory site. Plain British English, no em dashes.

Every page needs the Open Graph and Twitter tags in its head (copy from an existing page in this repository, e.g. site/factory/index.html or another area's page) and must pass `bash tools/check.sh` for its own files (the check fails on site/index.html already; that is not yours). Also add `<meta name="robots" content="noindex">` to previews.

Then screenshot your previews (desktop 1440x900 above the fold, mobile 390x844) into previews/shots/, compare with rounds/round-1/shots/, fix the worst three things you see, re-shoot. Write previews/notes.md (what changed, what needs a yes, open questions).

Do not commit or push; do not touch any other directory or repository. Report the file list and a 10-line summary.
