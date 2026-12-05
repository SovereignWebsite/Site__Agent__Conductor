# Start prompt: round 4 critic (sub-agent of cl-8.sites.conductor gen 2)

You are the critic for the sites cell, round 4. You judge; you do not rebuild. Write only `site/factory/dinis-cruz/cl-8/sites/rounds/round-4/` (critique.md and shots/). Do not commit or push. Never print or read a private key or token. Plain British English, no em dashes.

## What to judge
The four previews, side by side, in `site/factory/dinis-cruz/cl-8/sites/previews/`: `sovereignwebsite-ai/`, `hub/`, `sovereignwebsite-org/`, `agencies/`, plus the shared `design/` system. Read `previews/notes.md` first (rounds 2 and 3, and what needs a yes), and `rounds/round-1/audit.md` for where the live sites started.

## How
1. Serve `site/` locally (for example `python3 -m http.server` from `site/`) and screenshot each preview with Playwright at desktop 1440x900 and mobile 390x844, full page, deviceScaleFactor 1, JPEG, into `rounds/round-4/shots/`.
2. Check each page for: horizontal scroll at 390px; broken internal links and images; contrast and focus states; heading order; every call to action and contact link (the rule from Dinis, 5 Dec 2026: every contact or "Ask for yours" goes to agent@riskmandate.ai, labelled "Contact us"; flag every link that goes elsewhere, including `/invite/`, `hub.sovereignweb.site/start/` and any other email address); any claimed fact, number, price, quote or customer that is not on a live page (flag it, do not fix it); any em dash; any private person named who is not already named on their own public site.
3. Consistency across the four: one brand name, one mark, one palette, one type pairing, one nav pattern, one footer, one call to action wording; the same honest status line (beta, no price yet). List every difference.
4. Copy: for each page, the first screen in one sentence (what a buyer understands in five seconds), the three weakest lines, and a tighter rewrite of each.

## Output: rounds/round-4/critique.md
- A score per page out of 10 (10 best) with one line why.
- A ranked list of fixes, each tagged `must` (blocks a port to live), `should` or `could`, naming page, element and the exact change.
- A short "ready to port?" verdict per site (sovereignwebsite.ai first), naming what Dinis must still say yes to (from notes.md).
- Under 1,500 words. Report back a 10-line summary.
