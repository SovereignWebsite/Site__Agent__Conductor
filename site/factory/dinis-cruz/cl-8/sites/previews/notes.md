# Round 2 previews: notes

Designer-builder, sites cell, round 2, 5 December 2026. Static files only: no cookies, no tracking, no scripts, no external requests (fonts self-hosted). Every page carries `noindex` and its Open Graph and Twitter tags. Not committed or pushed.

## What is here

- `design/`: the shared design system. `tokens.css` (colour, type scale, spacing, radius), `components.css` (nav, hero, button, browser and phone frames, work card, case study, five-design strip, service card, steps, stats strip, call to action, footer, people grid), `fonts/` (Inter Tight and Instrument Serif, SIL Open Font Licence, licences alongside), and `index.html`, a specimen page of all of it.
- `sovereignwebsite-ai/index.html`: the selling home page.
- `hub/index.html`: the hub's home, led by people's sites.
- `assets/`: 20 screenshots of live pages, taken by me with Playwright on 5 December 2026 (Chromium, deviceScaleFactor 1, JPEG quality 80, all under 150 KB), plus `card-1200x630.jpg`, the share card.
- `shots/`: the previews themselves, desktop 1440x900 and mobile 390x844, above the fold.

## What changed against round 1 (rounds/round-1/audit.md)

1. **One brand.** "Sovereign Website" everywhere, one mark (the check in a rounded square, kept from the .ai site), one colour system (dark studio ground, warm paper, one signal orange), one type pairing. The hub is "Sovereign Website" with a small "Hub" tag, not a separate brand.
2. **Real work on the first screen.** The .ai hero is Dima's live site on a laptop and a phone, linked; the hub's first screen is the people's sites themselves (Silvio Switha, Emily Cruz, Marc Noah), not the car-buyer tool.
3. **Disclaimers moved to one honest footer line** ("Where things stand": beta, no price yet, one site handed over so far, no cookies). Nothing on the first screen says what we cannot do.
4. **One call to action**, "Ask for yours", to the existing request page `https://sovereignwebsite.ai/invite/`, repeated in the nav, hero and closing band.
5. **Navigation cut** from 19 links to 4 plus the button.
6. **Work shown, not described**: Dima's site and its five designs (Night Session, Matchday, Club Poster, Cover Story, Court in Motion), PrompTugal.news and its Live site, four people's sites from the hub; services each with a picture of real work (Websites, Films, Design) or the Factory's real list, with a link to the live Factory site only.
7. **Facts only from live pages**: Dima's three proof lines are quoted from his page; the hub's numbers (32 sites working, 11 people's own, 1 handed over) are as the hub's home page states them on 5 December 2026; the film length (about 82 seconds) is as its video page states.

## The three worst things I saw in my own first shots, and fixed

1. The .ai headline ran to five lines and pushed the button below the fold at 1440x900. Smaller hero scale, accent line on one line; the button now sits at about 680px.
2. The five-design strip was squeezed into half the width and cropped each design to a sliver. It now runs full width under its text, each design shown whole.
3. The header button sat beside the links instead of at the right edge, and the hub header scrolled sideways on a 390px phone (402px wide). Both fixed; no page scrolls sideways at 390px.

Also: the PrompTugal.news case had its pictures in the narrow column (fixed), and paragraphs in case studies had no space between them (fixed).

## Checks

Run on these files only (the full `tools/check.sh` fails on `site/index.html`'s missing tags and a leak-scan hit in the `send/` area, neither ours): build passed; share check has no error for these pages; quality (internal links, 33 external links, no em dashes) passed; html-validate passed; axe-core passed on all three pages.

## Needs a yes before going live

- **Dima**: his site, its five designs, his photos (inside the screenshots) and his three proof lines on a sales page. Needs Dima's yes, through Dinis.
- **The nine hub people** (Silvio Switha, Emily Cruz, Marc Noah, Gabriel DaCruz, Grace Farrell, Mondweep Chakravorty, Yiheng (Vicky) Wang, Indi Gupte, José Bota): already public on the live hub, but larger here, and four of them (Silvio Switha, Emily Cruz, Gabriel DaCruz, Marc Noah) also appear on the .ai sales page. Each owner's yes, or Dinis's, before either page goes live. Each owner is named on their own site's first screen (checked 5 December 2026); their roles are the hub's own lines.
- **Grace Farrell's site** as the picture on the Websites service card: the same yes.
- **PrompTugal.news and PrompTugal.news Live**: Dinis's yes (he is named as editor).
- **The Agile Cells and The history of Agile films**: their studio pages say "In review" and that no signed review record exists yet; the cell's video page lists published versions. Dinis's yes before a frame is used to sell the Films service.
- **The Factory link**: the Factory home still says it takes requests from inside Sovereign Web only; linking a buyer there needs Dinis's yes, or that line changed.
- Sarah Cruz and the unnamed first handed-over site are deliberately left out of both pages.

## Open questions

1. **Which request page?** The brief says the existing "Ask for yours" page on sovereignwebsite.ai. The "Ask for yours" buttons on its Prices page go to `hub.sovereignweb.site/start/` (email agent@withmandate.ai); the request page on sovereignwebsite.ai itself is `/invite/` ("Yes, make mine", email agent@riskmandate.ai). I used `/invite/`. The two addresses differ: which one is the route?
2. **Price wording.** The brief says no price; the invite page says "Free for now" and the Prices page shows £0, £50 and £500 as promotional. I said "in beta, with no price yet" everywhere. Confirm.
3. **Design service.** I described it as the five-design approach. If "design" means something more (brand, packaging, infographics), what real example may be shown?
4. **The hub's numbers** are read from its home page today; a live version should read them from `sites.json` at build time so they never drift.
5. **Mark and accent.** I kept the .ai check mark and moved the accent from terracotta to a brighter signal orange. Dinis to approve the look before it is applied to the Factory and Agencies.

# Round 3 previews: notes

Builder, sites cell, round 3, 5 December 2026. Same rules as round 2: static files only, no scripts, no cookies, no tracking, no external requests; `noindex`, Open Graph and Twitter tags on every page. Not committed or pushed.

## What is new

- `sovereignwebsite-org/index.html`: the open pattern, made visual. First screen: the headline and one inline SVG diagram of the whole pattern (agents and your own AI inside a written behaviour policy; your files as signed commits; the same files in a public repository and an sgit vault; checked, then served as static files by GitHub Pages today, any web host, a folder on your computer, or your browser from the vault). Then the seven principles, each with its test, rewritten tight; the six levels as a rising ladder (level 4 marked "Our own sites are here", level 5 dashed as the goal) with the one honest status line under it; three live examples (the .org's own public repository, the vault opener, the Padel Studio reading its pose model from a vault); two ways in (do it yourself, or have one made, linking to the .ai preview).
- `agencies/index.html`: positioning for agencies. First screen: "Five designs for every client. Agents that keep your rules." beside a fan of Dima's five live designs. Then what an agency gets (five designs per site, agents inside an Agent Behaviour Policy, sites the client owns), the real policy of the Agencies site itself as plain-English rules beside an excerpt of its live `policy/abp.json`, real work (Dima's five designs, six people's sites from the hub, labelled "examples of the work, not agency clients"), four steps, and one call to action, "Ask for an invite", to `https://sovereignwebsite.ai/invite/` (the same target as the .ai preview).
- `design/components.css`: round 3 components appended, nothing above changed (diagram with theme variables, principles grid, maturity ladder, code panel, rules list, split, trio, paths, fan). The .ai and hub previews render as before; the specimen page footer now links the two new previews.
- `assets/`: four new screenshots of live pages, taken by me with Playwright on 5 December 2026 (1280x800, JPEG 80, under 110 KB each): `repo-org.jpg` (github.com/SovereignWebsite/SovereignWebsite__Org), `vault-opener.jpg` (vault.sovereignwebsite.site), `padel-studio-how.jpg` (padel.sport.sovereignweb.site/studio/how/), `agencies-policy.jpg` (agencies.services.sovereignweb.site/policy/). Two share cards rendered from the pages: `card-org-1200x630.jpg`, `card-agencies-1200x630.jpg`.
- `shots/`: `sworg-desktop.jpg`, `sworg-mobile.jpg`, `agencies-desktop.jpg`, `agencies-mobile.jpg`.

## Both themes

The diagram is drawn with CSS variables, not fixed colours: on the dark ground it uses paper text and signal orange; inside any `.on-paper` section it switches to ink text, light boxes and the deep accent. I rendered it on paper as a test and it reads cleanly. The design system has no light mode for whole pages (round 2's choice); if Dinis wants one, the diagram is ready for it.

## The three worst things in my first shots, and fixed

1. The .org headline broke over three lines and pushed the diagram's last row to the fold at 1440x900. The text column is wider and the diagram capped at 30rem; the whole diagram and its caption now sit above the fold.
2. On a 390px phone, the agencies fan's caption sat behind the screenshots. It now sits below the fan, clear of it.
3. Section headings in half-width columns ("Rules written down, not remembered", "Use the pattern, or have it used for you") ran to three lines. The split heading is a step smaller and the .org heading is shorter ("Do it yourself, or have it made").

## Checks

On these files: html-validate passed for every preview page; axe-core passed on all five previews (.ai, hub, design, .org, agencies); quality: internal links and assets passed, 46 external links passed, no em dashes. Link previews: no error on any preview page. The full `tools/check.sh` still stops on `site/index.html` (missing tags) and the leak scan's five hits in `send/dev/`, neither ours.

## Facts used, and where from

- Principles, levels, "Like WordPress, anyone can use the pattern without paying us": sovereignwebsite.org (source `SovereignWebsite__Org/site/`), by Dinis Cruz, CC BY 4.0.
- "Our own sites are here" (level 4): sovereignwebsite.ai's Examples page rates sovereignwebsite.ai, .org and .site at level 4; level 5 needs the every-host pipeline, which does not exist yet.
- "A public repository and an sgit vault holding the same files": the hub's plan (`SovereignWebsite__Hub/docs/plan.md`). Note: no site on the hub publishes a vault today (every `vault` field in sites.json is null), so the vault examples are the vault opener (its two demo sites are made up, and the page says so) and the Padel Studio's big files.
- The Agencies policy: `agencies.services.sovereignweb.site/policy/abp.json`, live, copied 5 December 2026.

## Needs a yes before going live

- Everything round 2 listed for Dima and the hub people still applies; the agencies page shows Dima's five designs large in its hero and six hub people (Silvio Switha, Emily Cruz, Gabriel DaCruz, Grace Farrell, Mondweep Chakravorty, Marc Noah) as examples on a page aimed at agencies. Each owner's yes, or Dinis's.
- The Padel Studio screenshot (padel.sport.sovereignweb.site): Dinis's yes, as owner until handover.
- The agencies positioning lines are proposals, not facts: "Your brand rules go in alongside" (in the policy and the agents' instructions), "You keep the relationship", and the four steps under "How it would work". The Agencies site says the service is "AI agents that follow your brand guidelines and rules, controlled by Agent Behaviour Policies"; no brand-rule check exists in any pipeline yet. Dinis to confirm the offer.

## Questions for Dinis

1. The agencies call to action goes to `/invite/` as briefed, but that page is written for one person asking for their own site ("Yes, make mine"). Should agencies have their own request page, or a line on `/invite/`?
2. May the .org lead with the vault as half of the pattern while no hub site publishes a vault yet? I kept the diagram as the pattern and put the facts in the examples.
3. Brand rules: should they live in `policy/abp.json` (enforced) or in CLAUDE.md (followed)? The page says "the policy and the instructions the agents work from" until you decide.

# Round 4 previews: notes

Builder, sites cell, round 4, 5 December 2026. Fixes 1 to 10 of `rounds/round-4/critique.md`, in order. Same rules: static files, no scripts, no cookies, no tracking; touched only `previews/`. Not committed or pushed.

## What changed

1. **Contact rule (Dinis, 5 December 2026).** Every contact and call to action is now `mailto:agent@riskmandate.ai`, labelled "Contact us": nav button, hero, the .ai Websites card, closing bands and footers on all four pages, and the three buttons on the design specimen. The 15 `/invite/` links and the hub's "How to start" (`hub.sovereignweb.site/start/`) are gone. The .org nav button, its "Made for you" card and its closing band now say "Contact us" (the card keeps "See what we make" as a quiet link to the .ai preview).
2. **Agencies, no brand-rule claim.** h1 accent "Agents inside a written policy."; lead "After launch the agents keep the site current inside a written policy: what they may change, and what needs a yes."; card 2 "Brand rules can be added to it."; step 1 is now "Agree the policy" (what the agents may change, what needs a yes, what they must never do; brand rules can be added). The other lines that implied it were brought in line: the section lead ("inside a written policy"), the card title ("Agents inside a policy"), the rules lede, the "How it would work" heading ("One policy, written once.") and the page title and share tags. The agencies share card was re-rendered from the new hero.
3. **Hub "Get one".** Now: "Then an agent team built it and the owner picked a design. Handing over the repository is the last step; one site has reached it so far."
4. **.org hero lead.** Now begins "In the pattern, your site is plain files...". The .org share card was re-rendered from the new hero.
5. **Nav on phones.** Below 52rem the links no longer vanish: they sit in a row under the bar and scroll sideways inside it if they do not fit (no script). At 390px all four pages' links fit in the row.
6. **Focus on paper.** `.on-paper :focus-visible{outline-color:var(--signal-deep)}`.
7. **Brand tag on phones.** Kept below 26rem, a step smaller (the name, mark and button shrink a little with it), so the hub, .org and agencies are told apart on a phone.
8. **Footers.** One status line on all four: "In beta, with no price yet. One site handed over to its owner so far. No cookies, no tracking." (.org adds its credits and licence after). One link set: Contact us, What we make, The hub, The open pattern, For agencies, all relative to the previews.
9. **Hub hero.** A "Contact us" button (and "See the sites") under the stats; the three stats stay in three columns at 390px.
10. **Ghost buttons.** Outline in `--bone` at rest on the dark ground (`--paper` on hover); on paper sections, `--muted-ink`, since bone on paper would be as faint as before.

All design fixes (5, 6, 7, 9, 10) are in `design/components.css` once, not per page.

## What I did not change, and why

- **Fixes 11 to 13** (agencies card 1 picture, code panel wrapping, "For agencies" capitalised, a `.band` class, one skip link wording): outside the brief, which asked for 1 to 10.
- **The copy suggestions** in the critique's "Copy" section: not ranked fixes, so not applied, except the agencies lead sentence, which fix 2 needed and which I took word for word from that section. "The client keeps every file. You keep the relationship." stays as a proposal for Dinis.
- **Navigation links that are not contact**, such as "See the work", "Browse the hub", the .org hero's "Or have one made for you" (to the .ai preview) and its "How to start" (sovereignwebsite.org/get-started.html, the do-it-yourself guide): kept. I read the rule as covering every request or contact, not every link between pages. Say if it should be stricter.
- **The status line drops** the .ai footer's "Sites are handed over as a repository" and the agencies footer's "shown as examples, not as agency clients"; the agencies work section still says the second.
- **The hub footer column** ("How the hub is governed", the directory) and the .org pattern column went with fix 8's one link set; the same links are still on the pages above.
- **notes.md above** still records `/invite/` in rounds 2 and 3; that is history, not a link.

## Checks

- grep in `previews/`: no `invite`, `withmandate` or `/start/` link in any HTML or CSS file; every `mailto:` is `agent@riskmandate.ai`; no em dashes.
- 390px: no page scrolls sideways (`scrollX` stays 0 after a scroll to the right on all four and the specimen); the nav row fits; the agencies `abp.json` panel still scrolls inside its own box.
- html-validate passed on every preview page; axe-core passed on all five (.ai, hub, .org, agencies, design); quality: internal links and assets passed, 40 external links passed, no em dashes. The full `tools/check.sh` still stops on `site/index.html` (no Open Graph tags) and the leak scan's five hits in `send/dev/`, neither ours.
- Shots re-taken over `shots/` (same names), above the fold, desktop 1440x900 and mobile 390x844, JPEG 80, 54 to 144 KB each.

## Still needs a yes

Everything listed under rounds 2 and 3 still applies (Dima, the hub people, the Padel Studio shot, the agencies offer). New: Dinis to confirm that agencies use the same "Contact us" address as everyone else, which answers round 3's question 1 for now.
