# Home review checklist (C1), version 1, 6 Dec 2026

Written by cl-3.promptugal.research@dinis from R1 (the current promptugal.news home) and R2 (14 other fronts, measured). You do not need any other context to use it: every item says what to look at, how to measure it, what counts as a pass, and where the pass mark comes from. The same list in JSON, for pages that draw scorecards: `home-review.json`.

## How to use it (10 minutes per home)
1. Open the home in a **fresh** browser profile (no cookies, not logged in, nothing clicked) at two sizes: **390 wide x 844 tall** (phone) and **1280 wide x 800 tall** (desktop). In Chrome: DevTools, device toolbar, set the size, disable cache, reload. Wait 5 seconds.
2. Take a screenshot of the top 2 screens at each size. If the screenshot is 390 or 1280 pixels wide, a pixel row in the image equals one CSS pixel from the top of the page, so you can read positions straight off the image.
3. For each item below, measure, compare with the pass mark, and write **pass**, **partly** or **fail** with the number you measured. Do not give a pass without a number.
4. If a consent card, pop-up or advert covers the page, **score what is behind it too, and record the wall under Q8**. A reader sees the wall first.
5. Say which pages you measured (a real front page, a mock, a screenshot) and when.

### Words used
- **First screen**: the top 844 px (phone) or 800 px (desktop) of the page, with no scrolling.
- **Header**: everything fixed at the top above the first story or block: sites bar, date row, wordmark, strap, navigation rows, ticker. **Adverts are not header**; measure them separately (Q8).
- **Lead headline**: the top edge of the biggest headline of the main story (not the page title or a section label).
- **First picture**: the top edge of the first photograph, illustration or chart thumbnail that belongs to a story. Logos, wordmarks and adverts do not count.
- **Y** is always pixels from the top of the page.

## The items
Pass marks use the **median of the 14 fronts measured in R2** unless the source says otherwise. "R1" is promptugal.news on 6 Dec 2026. Hard items are marked **MUST**: a home that fails one of them should not ship.

| # | Check | How to measure | Pass mark | Evidence (R2 median; R1 result) |
|---|---|---|---|---|
| Q1 | **Header height** | Y of the bottom edge of the last header bar (adverts excluded). | Phone **130 px or less**; desktop **250 px or less**. | R2: phone median 123 px (8 of 14 at or under 130), desktop median 250 px. R1: **429 px (51% of the screen) and 328 px**: fail. |
| Q2 | **Lead headline high enough** (MUST) | Y of the top of the lead headline. | Inside the first screen (**844 px phone, 800 px desktop**) and ideally at **600 px or less (phone), 700 px or less (desktop)**. Pass needs the first; the second is the target. | R2: phone median 577 px, 12 of 13 inside the first screen; desktop median 706 px, 12 of 14 inside. R1: **1,564 px and 971 px**: fail (lowest of all 15). |
| Q3 | **A picture in the first screen** (MUST) | Y of the first picture (see words). Note whether it is a real photograph. | Inside the first screen on both sizes, and ideally at **450 px or less (phone), 500 px or less (desktop)**. | R2: phone median 433 px, 10 of 13 inside; desktop median 480 px, 13 of 14 inside. R1: **no photograph; first chart thumbnail about 1,406 px (desktop), video poster about 2,019 px (phone)**: fail. |
| Q4 | **What stands between header and lead** | Add the heights of every non-advert block between the header's bottom and the lead's top (data strips, tickers, banners). | **150 px or less.** More than that is fail. | R2: none of the 14 puts a content block over 150 px before the lead (Le Monde's ticker is about 130 px; Our World in Data's counter row about 40 px). R1: data strip **958 px (phone), 500 px (desktop)**: fail. |
| Q5 | **Navigation rows before the lead** | Count rows of links above the lead on the phone (a row that scrolls sideways counts as one; wrapped lines count each) and on desktop. | Phone **2 rows or fewer**, no wrapping; desktop **3 rows or fewer**. | R2: phone fronts use a menu button or 1 to 2 rows; Alentejo uses 3 rows on desktop. R1: phone has the sites bar plus a region nav wrapped over 3 lines = **4 rows**: fail. |
| Q6 | **Freshness** | (a) Is there a statement of when the front was last updated, inside the first screen or next to the lead? (b) Does every story card carry a date, a time or an age? (c) If the lead is more than 3 days older than the date shown in the masthead, does the page say so near the lead? | **Pass** needs (a), (b) and (c). **Partly** if two of three. | R2: 10 of 14 date or age their cards; none of 14 had a "nothing new since" line. R1: cards and lead are dated; the "Updated 6 Dec 2026 · nothing new since 1 Dec" line exists but sits at about **860 px (desktop) and 1,430 px (phone)**, after the data boxes: **partly**. |
| Q7 | **Dated list of what is new** | Is there a list or column of latest items with dates, reachable without scrolling past the lead on desktop, and no later than directly after the lead on the phone? | Yes on both sizes. | R2: Observador (Últimas), Euronews (Latest news), Le Monde (ticker), POLITICO (Latest news) and Barlavento (Últimas) show one. R1: "Most recent" is a right column from 1,280 px (desktop) and falls after the lead block on the phone: **partly**. |
| Q8 | **Interruptions** (MUST) | Count what covers the first screen: (a) a consent card or pop-up over more than a quarter of it; (b) an advert band above the masthead or lead; (c) a dismissible bar. | (a) **none**, (b) **none** for a site that sells no advertising, (c) **at most one** thin bar. | R2: 5 of 14 cover the centre with a card or pop-up; 9 of 14 have a 100 to 295 px advert above the lead; 3 more have a bar. R1: **none of the three**: pass. |
| Q9 | **Weight and speed** | Browser network panel, cache off, count requests and total bytes by the load event; read the load time. | **1 MB or less, 50 requests or fewer, load event 2 s or under** (a no-advert text site can reach this). | R2 median is about 8.4 MB and 146 requests; only PrompTugal is under 1 MB. R1: **99 KB, 4 requests, 0.14 s (desktop)**: pass. |
| Q10 | **No broken-looking parts** (MUST) | Look at both screenshots for: a control drawn over a logo or text; empty grey picture boxes; cut-off or overlapping text; a duplicate masthead; a blank band over 100 px. | **Zero.** | R2 found grey placeholders (Diário do Alentejo, Diário de Notícias), a broken lead image (POLITICO), blank bands (Diário de Notícias, Jornal de Notícias, Açoriano Oriental). R1: **the video tile's Play button sits over the wordmark inside the poster**: fail. |
| Q11 | **Data strip, if shown above the lead** | Count the figures, their row count and height; check each has a source and a "last read" time. | **One row, four figures or fewer, 120 px or less**, each with source and time. Otherwise move it below the lead. | R2: Our World in Data shows 4 counters in about 40 px. R1: **six boxes, 2 rows (desktop) or 3 rows (phone), 500 or 958 px**, each sourced and timed: sourcing passes, size **fails**. |
| Q12 | **Strap and trust line** | Count the lines of the strap under the wordmark; check that the "how this is checked" link is in the first screen. | Strap **1 line on desktop, 2 lines or fewer on phone**; trust link visible. | R1: 1 line (desktop), **3 lines (phone, 65 px)**: fail. No R2 front carries a strap this long (evidence is R1 only; the pass mark is a judgement). |
| Q13 | **A way in for "my town"** | Is there one clearly labelled control to choose a region or town in the first screen, saying what it does? Are there unexplained buttons before the wordmark? | One labelled control, **no unexplained buttons**. | R2: the regional papers (Diário do Alentejo, Barlavento, Açoriano Oriental) make the region the name or the main nav item. R1: "Your town" and "Follow" sit in the date row **before the wordmark, with no explanation**: **partly**. Weak evidence; a judgement. |
| Q14 | **Page length** | Page height divided by the viewport height. | **15 screens or fewer (phone), 9 or fewer (desktop).** | R2 median 14.3 screens (phone), 8.6 (desktop). R1: 13.8 and 7.9: pass. |

## Scoring
- Count **pass = 1, partly = 0.5, fail = 0**, out of 14. Report the total and the list of fails.
- **Ship rule:** score at least **11 of 14** and **pass all four MUST items** (Q2, Q3, Q8, Q10).
- Where two homes are compared (for example two designs), the higher score wins, but report any MUST fail first.

## Worked example: promptugal.news on 6 Dec 2026 (R1)
| Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | Q11 | Q12 | Q13 | Q14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| fail | **fail** | **fail** | fail | fail | partly | partly | **pass** | pass | **fail** | fail | fail | partly | pass |

Score: 3 passes and 3 partly = **4.5 of 14**; three MUST fails (Q2, Q3, Q10). The home is light, honest and uninterrupted (Q8, Q9), and its problems are about order and height: everything that is not the news comes first.

## Limits of this yardstick
- Pass marks come from 14 fronts captured once each on 6 Dec 2026 from one network vantage; they describe what strong fronts do today, not a law. Q12 and Q13 are judgements with little or no R2 support.
- It checks layout and honesty of the front. It does not judge writing, accuracy, accessibility (contrast, tap target size, screen reader), language, search ranking or brand. Add items for those if the review needs them.
- A mock (HTML or PNG) can be scored the same way if it is rendered at 390 x 844 and 1280 x 800; say it is a mock.
