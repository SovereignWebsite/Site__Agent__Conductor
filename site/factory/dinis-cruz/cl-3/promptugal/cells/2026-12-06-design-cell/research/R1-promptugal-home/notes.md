# R1: the promptugal.news home, measured (6 Dec 2026, ~12:50 UTC)

By cl-3.promptugal.research@dinis. Page: https://promptugal.news/ (HTTP 200, no consent wall, no paywall). Tool: Playwright Chromium, no clicks, `research/tools/measure.js`. Raw numbers: `measures.json` (all views, all blocks) and `observed.json` (what a reader sees). Screenshots: `390.png`, `1280.png` (first two screens only).

## The headline numbers

| Measure | 390 px phone (844 tall) | 1280 px desktop (800 tall) |
|---|---|---|
| Header chrome above the first content (sites bar + masthead + strap + region nav) | **429 px = 51% of the first screen** | **328 px = 41%** |
| First content block starts | 443 px (the data strip) | 342 px (the data strip) |
| Data strip (six boxes) ends at | 1,401 px | 842 px |
| **Lead story headline starts at** | **1,564 px (1.9 screens down)** | **971 px (just below the first screen, 800)** |
| Lead story kicker ("Alentejo · Évora") | 1,523 px | 930 px |
| Page height | 11,616 px (13.8 screens) | 6,281 px (7.9 screens) |
| Weight | 99 KB in 4 requests (HTML 54 KB, images 45 KB) | same |
| Load | DOM ready 0.46 s, load event 0.86 s | 0.07 s, 0.14 s |
| Images in the page | 3 files (wordmark light, wordmark dark, one video poster); 4 inline SVG; **no photographs** | same |
| Images visible on the first screen | 1 (the wordmark) | 1 (the wordmark) |

Read: the site is very light and fast. The cost is not weight, it is what comes first. A phone reader scrolls about two screens before the first headline; on desktop the first screen holds no story at all, only chrome and six data boxes.

## What fills the first screen, top to bottom

### 390 px (y in px, from the top of the page)
| Block | From | To | Height |
|---|---|---|---|
| Sites bar: "PrompTugal.news sites" then News, Data, Weather, Videos, Civic | 0 | 60 | 60 |
| Date, "Your town" and "Follow" buttons, "Portugal · town by town · Independent" | 70 | 165 | 95 |
| Wordmark | 183 | 241 | 58 |
| Strap: "Sourced by AI agents · written by AI agents and people · Dinis Cruz, editor · every story shows how far it has been checked" (3 lines) | 247 | 312 | 65 |
| Region nav: This week, Norte, Centro, Lisboa e Vale do Tejo, Alentejo, Algarve, Açores, AI Tech and Cyber, Weeks, Sources, About (wraps to 3 rows) | 326 | 429 | 103 |
| **Header total** | 0 | 429 | **429 (51%)** |
| "What the data says": six boxes, 2 across, 3 rows, each about 290 px tall | 443 | 1,401 | 958 |
| "Updated 6 Dec 2026 · nothing new since 1 Dec · lead from Câmara Municipal de Évora" | about 1,430 | | one line |
| "This week so far · Week 49" label | 1,465 | 1,511 | 46 |
| Lead story starts (kicker 1,523, headline 1,564) | 1,523 | | |

### 1280 px
| Block | From | To | Height |
|---|---|---|---|
| Sites bar | 0 | 36 | 36 |
| Date, tagline, Your town, Follow | 46 | 93 | 47 |
| Wordmark | 111 | 235 | 124 |
| Strap (1 line) | 241 | 267 | 26 |
| Region nav (1 row, 11 items) | 281 | 328 | 47 |
| **Header total** | 0 | 328 | **328 (41%)** |
| "What the data says": six boxes, 3 across, 2 rows | 342 | 842 | 500 |
| Updated line | about 860 | | |
| Section label, then lead story (kicker 930, headline 971) with a big "40" numeral beside it | 890 / 930 / 971 | | |
| Right column from 961: video tile (poster 640x360 with a Play button), then "Most recent" list (1,280 onward, 5+ items with dates) | | | |

## Blocks down the whole page (1280 px; 390 px in brackets)
| # | Block | Top | Height |
|---|---|---|---|
| 1 | Header (sites bar, masthead, strap, nav) | 0 | 328 (429) |
| 2 | What the data says: 6 data boxes | 342 (443) | 500 (958) |
| 3 | Lead story + video tile + Most recent | 930 (1,523) | 1,076 (2,717) |
| 4 | Also this week (three stories in a row) | 2,022 (4,239) | 461 (759) |
| 5 | AI, Tech and Cyber (side strip) | 2,505 (5,020) | 142 (181) |
| 6 | The country, region by region | 2,683 (5,237) | 558 (1,594) |
| 7 | How we made this | 3,277 (6,867) | 399 (837) |
| 8 | Earlier weeks | 3,712 (7,740) | 1,584 (2,347) |
| 9 | Map: the country by region ("connecting the dots") | 5,332 (10,123) | 766 (1,289) |

## Freshness signals
- **Visible and honest:** "Updated 6 Dec 2026 · nothing new since 1 Dec · lead from Câmara Municipal de Évora", one small line placed after the six data boxes (about y 860 on desktop, 1,430 on phone). It is easy to miss, and it sits below the data, not beside the lead.
- The lead story is dated **30 Nov**, six days before the date shown in the masthead ("Sunday 6 December 2026"). The "Most recent" list starts at **1 Dec**, five days old.
- Data boxes carry "last read 4 Dec 18:04 UTC" (two days) or "counted 6 Dec 2026".
- 46 `<time>` elements on the page, so the dates are machine-readable.
- Reader's impression: a masthead dated today over a week-old lead. The "nothing new since 1 Dec" line says this plainly, which is a strength, but it is not at the top.

## Broken-looking or weak parts (what I saw, not opinions on the content)
1. **The video tile.** The poster (`showreel-poster.webp`, 640x360) is itself a picture of the PrompTugal.news wordmark, tagline and a map of Portugal. The CSS "Play" button sits **on top of the wordmark inside the poster**, covering "news" (visible in `1280.png` at about y 1040). The caption says "A still poster only. The YouTube player loads when a reader taps play, not before." The tile reads as a second masthead with a stray button. On phone it falls after the lead, at about y 2,020.
2. **Two navigation rows plus a strap** before any story: the dark sites bar, then the region nav, with a three-line strap between them on a phone.
3. **Six data boxes before the lead.** On phone they take 958 px (more than one full screen) and each carries a source line, a "last read" time and a link.
4. **No photograph anywhere.** The only pictures are the wordmark, the poster, and two small SVG thumbnails (a bar chart and a map) under the lead. How other fronts compare is in `../R2-summary.md` (R2, in progress).
5. **Two buttons ("Your town", "Follow")** sit in the date row, before the wordmark, with no explanation on the first screen.

## What works (measured)
- 99 KB, 4 requests, loads in under 1 s on this connection.
- Dates, sources and "how far it has been checked" are shown, and the site says when nothing is new.
- No consent wall, no paywall, no pop-ups, no overlay.
- Region nav is a single row at 1280 px.

## Method
`node tools/measure.js https://promptugal.news/ R1-promptugal-home` (see `../README.md`). Chromium, no cache, desktop-class network from a cloud container, so absolute times are indicative only; the pixel positions and counts are exact for that run. The lead story is the first non-header heading with a font size of at least 22 px. I checked it by eye against the screenshots.

## Finding ids (cited by the design lane; list in `../findings.json`)
- **R1-F1**: Lead headline starts at 1,564 px (390) and 971 px (1280).
- **R1-F2**: Header chrome is 429 px = 51% of the phone first screen and 328 px = 41% on desktop.
- **R1-F3**: Six data boxes sit before the lead: 958 px (390) and 500 px (1280).
- **R1-F4**: No photograph on the page; only wordmark, video poster and two small SVG thumbnails.
- **R1-F5**: Freshness line 'Updated 6 Dec 2026 · nothing new since 1 Dec' sits after the data boxes (about 860 px desktop, 1,430 px phone); lead dated 30 Nov.
- **R1-F6**: Video tile: Play button drawn over the wordmark inside the poster; falls after the lead on the phone (about 2,020 px).
- **R1-F7**: Page is 99 KB in 4 requests, load event 0.14 s (1280) and 0.86 s (390).
- **R1-F8**: No consent wall, paywall, pop-up or advert.
