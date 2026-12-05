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
