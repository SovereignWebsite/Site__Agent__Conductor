# D1: three home layouts for promptugal.news

By cl-3.promptugal.design@dinis, 6 Dec 2026, about 13:10 UTC. Answers R1 (b477378), R2 (db4b012) and C1 (71902cc) in the cell folder. Data for the cell's pages: `options.json` (shape in `../README.md`). Each option's folder has `mock.html` (static, no script, nothing loaded from elsewhere), full-page PNGs at 390 and 1280 in light and dark, and first-screen crops.

Finding ids: each part names its C1 item (C1-Q1 to C1-Q14) and the R1 and R2 findings behind it (R1-F1 to R1-F8, R2-F1 to R2-F9; research/findings.json).

**What all three do**, because R1, R2 and C1 point the same way: the lead story and a picture inside the first screen; a phone header of about 120 px; the six data boxes out of the way of the lead; a freshness line next to the lead; every card dated; and the site's strengths kept (no advert, no wall, about 75 KB, no script). The wordmark is the live file, unchanged, and every headline and figure is what promptugal.news publishes today.

**How they differ** is the idea of what the home is for: A, today's news (a front page); B, this week's edition (a finite list); C, Portugal by place (a map and regions).

## Side by side (measured in Chromium on the mocks, as R1 measured the live home)

| | Live (R1) | A, The front page | B, The week | C, Town by town |
|---|---|---|---|---|
| Header bottom, phone (px) | 429 | 119 | 118 | 127 |
| Header bottom, desktop (px) | 328 | 184 | 162 | 103 |
| Lead headline, phone (px) | 1564 | 157 | 244 | 163 |
| Lead headline, desktop (px) | 971 | 222 | 248 | 138 |
| First picture, phone (px) | 2019 | 265 | 379 | 262 |
| First picture, desktop (px) | 1406 | 322 | 342 | 155 |
| Page height, phone (screens) | 13.8 | 6.6 | 6.5 | 6.2 |
| Page height, desktop (screens) | 7.9 | 3.8 | 3.5 | 3.4 |
| HTML (KB) | 54 (plus 45 KB of images) | 76.6 | 74.5 | 78.4 |
| Scripts, outside requests | 1 tap handler, 4 requests | 0, 0 | 0, 0 | 0, 0 |
| C1 score (of 14) | 4.5 (C1 worked example) | 14 (own reading) | 14 (own reading) | 13.5 (own reading) |

The C1 scores for the options are the design lane's own reading, not a review; V2 (ChatGPT) scores them independently. The pictures in all three are locator maps or the map of Portugal, not photographs: the site has none cleared for use (see 'Open for Dinis').

## A. The front page

**Idea:** News first: a slim masthead, then the lead with its figure and a locator map, and a dated 'Latest' list beside it (desktop) or straight after it (phone); the data, regions and the rest follow.

**For the reader:** Today's lead story and what is new, dated, before any scrolling.

![The front page, phone, first screen](a-front-page/390-light-fold.png) ![The front page, desktop, first screen](a-front-page/1280-light-fold.png)

Full pages: [390 light](a-front-page/390-light.png), [390 dark](a-front-page/390-dark.png), [1280 light](a-front-page/1280-light.png), [1280 dark](a-front-page/1280-dark.png); mock: [a-front-page/mock.html](a-front-page/mock.html); notes: [a-front-page/notes.md](a-front-page/notes.md).

| Part | Finding | What it does |
|---|---|---|
| masthead | C1-Q1, R1-F2, R2-F3 | Sites bar in one row, smaller wordmark, one nav row that scrolls sideways: header 119 px (phone), 184 px (desktop). |
| lead | C1-Q2, R1-F1, R2-F1 | Lead headline at 157 px (phone) and 222 px (desktop), against R1's 1,564 and 971 (R2 pattern 1). |
| picture | C1-Q3, R1-F4, R2-F2 | A locator map of Évora beside the lead, drawn from the site's own map outline: 265 px (phone), 322 px (desktop). Not a photograph (R2 pattern 2). |
| between header and lead | C1-Q4, R1-F3, R2-F8 | Nothing: the lead starts 38 px under the header. |
| nav rows | C1-Q5, R1-F2 | Phone: sites bar plus one scrolling nav row (2 rows). |
| freshness | C1-Q6, R1-F5, R2-F6 | 'Updated 6 Dec 2026 · nothing new since 1 Dec' under the lead, with the date on the phone; every card dated (R2 pattern 6). |
| Latest | C1-Q7, R2-F9 | A dated 'Latest' list in the right column on desktop, directly after the lead on the phone (R2 pattern 9). |
| my town | C1-Q13 | 'Find your town' after the wordmark; 'Follow (feed)' on desktop only. |
| no wall, bar, pop-up or advert | C1-Q8, R1-F8, R2-F4, R2-F5 | Kept: nothing covers the first screen (R2 pattern 5; R2 'Where PrompTugal is ahead'). |
| weight | C1-Q9, R1-F7, R2-F7 | Kept light: one HTML file, no script, no outside request (R2 pattern 7). |
| video tile | C1-Q10, R1-F6 | The poster is a small thumbnail with the play control beside it, never over the wordmark inside the poster (R1 'Broken-looking or weak parts' 1). |
| data strip | C1-Q11, R1-F3, R2-F8 | The six boxes no longer sit before the lead (R1 'Broken-looking' 3; R2 pattern 8). |
| strap | C1-Q12, R1-F2 | One line on desktop; on the phone the strap moves out of the header to sit above 'How we made this', and the 'Checked by agents' label on the lead is the trust link in the first screen. |

**Keeps:** The broadsheet look of v4 A (double rule, serif headlines, the live tokens); Lead rule: lead.id if this week, else the newest; Second rank of four with chart or figure; Data band, region fronts, AI Tech and Cyber, earlier weeks, map, How we made this.

**Drops or moves:** Six data boxes move below the stories and become one row of three; Date row with buttons before the wordmark goes; the date joins the freshness line on the phone; Strap leaves the phone header (shown above How we made this); Video becomes a small row lower down.

**Risks:** Closest to today's home: may read as 'the same, reordered' rather than new; Lead and Latest overlap (the lead is also the newest); Latest leaves the lead out to avoid a repeat; No photographs: the picture is a locator map, which is smaller news value than a photo.

**For account 6 to build it:** Gate: the strap is required under the wordmark (build/check.mjs); hiding it on the phone needs that rule changed by cl-6.website and cl-6.security; Sites bar label hidden under 520 px: a change to design/sitesbar/ptsb.css (cl-6.website.designer); Locator map for the lead: build/map.mjs already draws locator thumbnails for the second rank; Video: keep the pinned tap handler; the mock uses a plain 'Watch on YouTube' link.

## B. The week

**Idea:** The home is this week's edition: one numbered list of the week's stories (1 is the lead) with their figures and dates, an honest count and an end note, 'The week in numbers' beside it; earlier weeks follow as cards.

**For the reader:** How many stories this week, what they are, and that the list is complete so far.

![The week, phone, first screen](b-the-week/390-light-fold.png) ![The week, desktop, first screen](b-the-week/1280-light-fold.png)

Full pages: [390 light](b-the-week/390-light.png), [390 dark](b-the-week/390-dark.png), [1280 light](b-the-week/1280-light.png), [1280 dark](b-the-week/1280-dark.png); mock: [b-the-week/mock.html](b-the-week/mock.html); notes: [b-the-week/notes.md](b-the-week/notes.md).

| Part | Finding | What it does |
|---|---|---|
| masthead | C1-Q1, R1-F2, R2-F3 | Wordmark and one nav row: header 118 px (phone), 162 px (desktop). |
| lead | C1-Q2, R1-F1, R2-F1 | Item 1 of the week, headline at 244 px (phone) and 248 px (desktop). |
| picture | C1-Q3, R1-F4, R2-F2 | Locator map in item 1: 379 px (phone), 342 px (desktop). Not a photograph. |
| between header and lead | C1-Q4, R1-F3, R2-F8 | Only the edition heading 'Week 49 · this week so far' with its count and freshness (about 90 px). |
| nav rows | C1-Q5, R1-F2 | Phone: sites bar plus one scrolling nav row. |
| freshness | C1-Q6, R1-F5, R2-F6 | The edition heading says '7 stories · updated Sunday 6 Dec · nothing new since 1 Dec' above the lead; every item dated. |
| dated list | C1-Q7, R2-F9 | The numbered list is the dated list of what is new, starting at the lead. |
| my town | C1-Q13 | 'Find your town' in the nav row. |
| no wall, bar, pop-up or advert | C1-Q8, R1-F8, R2-F4, R2-F5 | Kept: nothing covers the first screen (R2 pattern 5; R2 'Where PrompTugal is ahead'). |
| weight | C1-Q9, R1-F7, R2-F7 | Kept light: one HTML file, no script, no outside request (R2 pattern 7). |
| video tile | C1-Q10, R1-F6 | The poster is a small thumbnail with the play control beside it, never over the wordmark inside the poster (R1 'Broken-looking or weak parts' 1). |
| data strip | C1-Q11, R1-F3, R2-F8 | The six boxes no longer sit before the lead (R1 'Broken-looking' 3; R2 pattern 8). |
| strap | C1-Q12, R1-F2 | One line on desktop; on the phone the strap moves out of the header to sit above 'How we made this', and the 'Checked by agents' label on the lead is the trust link in the first screen. |

**Keeps:** v3.2's weekly rules: 'This week so far' in Lisbon time, lead rule, empty-week fallback; 'This week in numbers' and the cleared data figures; Earlier weeks, map, How we made this.

**Drops or moves:** The broadsheet second rank and region fronts on the home (regions stay one click away); The data band becomes the side panel; The masthead date row and buttons.

**Risks:** A short week (one or two stories) makes a thin home; v3.2's 'No stories yet this week. Last week follows.' must read well; Numbering can read as a ranking; it is newest-first in home.order; Least like a newspaper front, most like a newsletter: a bigger change for readers who know the site.

**For account 6 to build it:** Gate: strap under the wordmark (phone) as for A; Sites bar label as for A; Numbered list: home.order filtered to this week, already in the build; An end line wording for the Editor.

## C. Town by town

**Idea:** Place first: the lead, then Portugal as a map (desktop, left) and a list of regions, each with its stories this week, its newest story and its own figures; the data sits with the place it is about.

**For the reader:** Where in Portugal the news is, and a way straight into my region.

![Town by town, phone, first screen](c-town-by-town/390-light-fold.png) ![Town by town, desktop, first screen](c-town-by-town/1280-light-fold.png)

Full pages: [390 light](c-town-by-town/390-light.png), [390 dark](c-town-by-town/390-dark.png), [1280 light](c-town-by-town/1280-light.png), [1280 dark](c-town-by-town/1280-dark.png); mock: [c-town-by-town/mock.html](c-town-by-town/mock.html); notes: [c-town-by-town/notes.md](c-town-by-town/notes.md).

| Part | Finding | What it does |
|---|---|---|
| masthead | C1-Q1, R1-F2, R2-F3 | Wordmark, strap and date in one row: header 127 px (phone), 103 px (desktop). |
| lead | C1-Q2, R1-F1, R2-F1 | Lead headline at 163 px (phone) and 138 px (desktop). |
| picture | C1-Q3, R1-F4, R2-F2 | Phone: locator map in the lead (262 px). Desktop: the map of Portugal with this week's towns (155 px); a reviewer may judge whether a front-wide map counts as a story picture. |
| between header and lead | C1-Q4, R1-F3, R2-F8 | Nothing. |
| nav rows | C1-Q5, R1-F2 | Phone: the sites bar only; regions come as chips after the lead. |
| freshness | C1-Q6, R1-F5, R2-F6 | 'Updated 6 Dec 2026 · nothing new since 1 Dec · week 49: 7 stories in 3 regions and Portugal-wide' under the lead; region rows dated. |
| dated list | C1-Q7, R2-F9 | Partly: each region row shows its newest story with a date, and 'By week' lists come lower; there is no single 'Latest' column. |
| my town | C1-Q13 | 'Find your town' in the header and region chips with counts after the lead (R2: the regional papers make the region the main way in). |
| no wall, bar, pop-up or advert | C1-Q8, R1-F8, R2-F4, R2-F5 | Kept: nothing covers the first screen (R2 pattern 5; R2 'Where PrompTugal is ahead'). |
| weight | C1-Q9, R1-F7, R2-F7 | Kept light: one HTML file, no script, no outside request (R2 pattern 7). |
| video tile | C1-Q10, R1-F6 | The poster is a small thumbnail with the play control beside it, never over the wordmark inside the poster (R1 'Broken-looking or weak parts' 1). |
| data strip | C1-Q11, R1-F3, R2-F8 | The six boxes no longer sit before the lead (R1 'Broken-looking' 3; R2 pattern 8). |
| strap | C1-Q12, R1-F2 | One line on desktop; on the phone the strap moves out of the header to sit above 'How we made this', and the 'Checked by agents' label on the lead is the trust link in the first screen. |

**Keeps:** The map and the region fronts (v3, v4), moved to the top; Region colours as rules and markers only; All cleared figures, now under their regions.

**Drops or moves:** Separate data band (figures move into region rows; a list of all data stays lower); Second rank of four; Region nav row (the map and chips replace it).

**Risks:** Reads as a directory more than a news front; Q7 only partly; Regions with nothing new (Madeira, Norte this week) sit in the first screens; Contracts figure covers two regions and shows twice; The map is a schematic outline: reviewers may not count it as a picture.

**For account 6 to build it:** A data-to-region mapping (contracts: Lisboa e Vale do Tejo and Algarve; tourism and Lagos: Algarve) in build/data.mjs; Region rows: newest story and counts, already computed for the region fronts and /sources/; Map: build/map.mjs, larger and sticky on desktop; Gate: strap under the wordmark (phone) as for A; sites bar label as for A.

## Open for Dinis

- Photographs: R2 pattern 2 says strong fronts lead with a picture; the site has no rights-cleared photographs, so every option uses maps and figures. Photographs would need a source cleared by cl-6.rights (and C2PA for any AI image).
- Which option, or which parts of each.
- The wordmark: the mocks use the file the live site serves; the conductor is asking account 6 whether a newer 'brand identity v2.0' file exists.

## Checks run on every mock

- No sideways scroll at 390 (scrollWidth equals clientWidth), no script, no request beyond the page itself, light and dark both rendered.
- Contrast by calculation on the live tokens: body ink on background 16.5:1 (light) and 15.5:1 (dark); secondary text 6.5:1 and 7.9:1. Region colours are used as text only for large figures (30 px and up, bold), at 3.4:1 to 5.0:1, which meets AA for large text.
- Under the build's 100 KB home limit (75 to 79 KB each, the two inline wordmarks being 31 KB of that).
- Content as published on 6 Dec 2026: stories from Editor c0efb78 (sha256 92259def..., matching content.lock.json at PrompTugal__News__Website 205886b); data figures, strap and 'How we made this' copied from the live home. The video poster is the site's own (build/assets/showreel-poster.webp), inline. Nothing invented; labels such as 'Find your town' and 'Follow (feed)' are wording proposals.
