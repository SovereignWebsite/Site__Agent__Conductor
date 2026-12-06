# R2 summary: what other fronts do, measured against the PrompTugal.news home (6 Dec 2026)

By cl-3.promptugal.research@dinis. Raw rows: `R2.json` (one array, PrompTugal first). One folder per site (`R2-<site>/`: notes.md, measures.json, observed.json, 390.png, 1280.png). Method and field names: `README.md`. R1 (our home in detail): `R1-promptugal-home/notes.md`.

## What was measured
17 fronts attempted: the five of the 1 Dec comparison (BBC, Guardian, Euronews, Observador, POLITICO Europe) plus Público (reached this time), Our World in Data, The Pudding, Le Monde, Diário de Notícias, Jornal de Notícias and three regional papers (Diário do Alentejo, Barlavento in the Algarve, Açoriano Oriental). That is 14 reached and **3 blocked** (below). The brief said 8 to 12; I kept all 14 because the three regional papers are the closest in kind to PrompTugal.

**Blocked, recorded and not worked around:** the Financial Times (Cloudflare "Verify you are human", HTTP 403), Expresso (an "Access is temporarily restricted" block, 403) and Axios Local (Cloudflare check, 403). No front page was seen for these three, so nothing is claimed about them.

All pixel values are px from the top of the page, on a 390 x 844 phone and a 1280 x 800 desktop, from one capture each (6 Dec 2026, about 12:50 to 13:20 UTC, from a cloud container with a US network address, no cookies, nothing clicked, no consent accepted). "Header" is the bottom edge of the masthead and nav bars at the top, adverts above them included; "lead headline" is the top of the first big headline; "first picture" is the top of the first photograph, illustration or chart thumbnail (adverts and logos excluded), read by eye from the PNGs. By-eye values are good to about 10 px. Weights are the sum of response bodies seen in the first seconds, so they are indicative.

## The table
| Site | Access | Header 390 | Header 1280 | Lead headline 390 | Lead headline 1280 | First picture 390 | First picture 1280 | Top advert | Data MB (1280) |
|---|---|---|---|---|---|---|---|---|---|
| **PrompTugal.news** | open | 429 | 328 | 1564 | 971 | 2019 | 1406 | 0 | 0.1 |
| Açoriano Oriental | open | 47 | 187 | 577 | 790 | 287 | 470 | 250 | 10.3 |
| Axios Local | **blocked** | | | | | | | | |
| Barlavento | open | 129 | 190 | 845 | 765 | 469 | 350 | 100 | 7.8 |
| BBC News | open | 49 | 155 | 436 | 597 | 193 | 543 | 291 | 12.8 |
| Diário do Alentejo | open | 100 | 210 | 433 | 576 | 138 | 238 | 0 | 4.9 |
| Diário de Notícias | open | 197 | 375 | 526 | 790 | 269 | 479 | 200 | 12.8 |
| Euronews | consent wall | 48 | 112 | 342 | 545 | 1210 | 440 | 0 | 11.5 |
| Expresso | **blocked** | | | | | | | | |
| Financial Times | **blocked** | | | | | | | | |
| The Guardian (Europe front) | consent wall | 475 | 677 | 586 | 762 | 845 | 743 | 295 | 5.1 |
| Jornal de Notícias | partial | 40 | 406 | n/a | 860 | 840 | 495 | 290 | 19.0 |
| Le Monde | open | 113 | 270 | 172 | 317 | 272 | 397 | 0 | 4.5 |
| Observador | consent wall | 378 | 378 | 690 | 885 | n/a | 530 | 290 | 8.7 |
| Our World in Data | partial | 116 | 124 | 140 | 148 | 438 | 481 | 0 | 6.8 |
| POLITICO Europe | consent wall | 220 | 296 | 660 | 695 | 1105 | 1053 | 148 | 6.9 |
| Público | open | 475 | 475 | 710 | 502 | 433 | 501 | 291 | 38.5 |
| The Pudding | open | 300 | 230 | 777 | 716 | 397 | 310 | 0 | 4.2 |

(Header, lead and picture in px. A blank cell means the site was not reached. n/a: no headline or picture is visible in that first two screens, or the figure could not be read. For the Guardian and POLITICO the lead sits behind a consent card; the position is read from behind it.)

## Patterns that hold across the 14 reached sites (counts)

1. **[R2-F1] The lead headline is in the first screen almost everywhere.** At 390 px, 12 of the 13 sites with a visible headline have it inside the first 844 px (median 577 px); at 1280 px, 12 of 14 inside 800 px (median 706 px). The two exceptions on desktop are Observador (885) and Jornal de Notícias (860), both behind adverts. **PrompTugal: 1,564 px (phone) and 971 px (desktop), the lowest of all at both widths** (the next lowest are 845 and 885).
2. **[R2-F2] A picture comes first.** The first picture starts inside the first screen on 10 of 13 sites on the phone (median 433 px) and on 13 of 14 on desktop (median 480 px). **PrompTugal has no photograph on the page; its first picture of any kind is a small chart thumbnail at about 1,406 px (desktop), or the video poster at about 2,019 px (phone).** The data-led sites (Our World in Data, The Pudding) also lead with pictures: 481 and 310 px on desktop.
3. **[R2-F3] Header height, adverts aside, is modest.** On the phone, the median header is 123 px (14% of the first screen); 8 of 14 are 130 px or less. The tallest masthead-plus-nav without an advert or carousel is The Pudding at 300 px (it includes a search box). **PrompTugal's 429 px (51% of the phone first screen) is the tallest non-advert header of the set**; on desktop 328 px (41%) against a median of 250 px, and only the sites with a 150 to 295 px advert on top are higher. The Guardian (475 and 677 px) and Público (475 px) are high because of a 290 px advert and a carousel strip above the masthead, not because of the masthead.
4. **[R2-F4] Adverts: 9 of 14 put an advert band of 100 to 295 px above the lead** (BBC on desktop, Guardian, Observador, Público, Jornal de Notícias, POLITICO Europe, Diário de Notícias, Açoriano Oriental, Barlavento). PrompTugal has none, and that is a real reader advantage the design should keep.
5. **[R2-F5] Consent walls and pop-ups: 4 of 14 show a consent card that covers the middle of the first screen** (Euronews, Guardian, Observador, POLITICO Europe), and a fifth (Jornal de Notícias) opens a subscription pop-up on desktop and a full-screen advert on the phone. Three more fronts put a dismissible bar across the first screen (Our World in Data, a cookie bar; Le Monde and the BBC, subscription bars). So **8 of 14 interrupt the first screen in some way; 5 of them (36%) cover the centre of it with a card or pop-up.** PrompTugal has no wall, bar or pop-up. Caveat: the capture network is outside Europe, so an EU reader may see different cards (the BBC and Guardian served non-UK editions).
6. **[R2-F6] Freshness is shown on the cards by 10 of 14 fronts** (BBC and Guardian "2h ago"; Euronews, Observador, Le Monde clock times; POLITICO "2 HRS AGO"; Our World in Data "3 DAYS AGO"; The Pudding month and issue number; Diário do Alentejo and Barlavento full dates, Barlavento also in the masthead). Four give none on the front (Diário de Notícias, Jornal de Notícias, Açoriano Oriental; Público shows only a date line). **None of the 14 showed a page-level "nothing new since" line; PrompTugal's "Updated 6 Dec 2026 · nothing new since 1 Dec" is rare and honest, but it is placed after the six data boxes instead of beside the lead.** The two regional papers that date every card (Diário do Alentejo, Barlavento) are the closest models for a town-by-town site.
7. **[R2-F7] Weight and speed.** Median first-seconds weight is about 8.4 MB in about 146 requests (range 4.2 MB for The Pudding to 39 MB for Público; the 39 MB is probably autoplay media, not checked). **PrompTugal: 99 KB in 4 requests, about 85 times lighter than the median and the fastest of the set** (load event 0.14 s on desktop in this run against 0.4 to 9.5 s for the others). The pages other sites build on top of weight are mostly adverts and trackers, which is the cost of items 4 and 5.
8. **[R2-F8] Data-led fronts do not put data before the story.** Our World in Data starts with a mission line, a search box and a row of four counters (about 40 px high) and then article cards (first card at about 465 px); The Pudding is a grid of picture tiles. Neither uses a block of boxes of the size PrompTugal uses (500 px on desktop, 958 px on the phone) ahead of the news.
9. **[R2-F9] Lead plus a river.** Eleven of the 14 use a lead with a large picture and a column or list of "latest" items beside or below it (BBC, Guardian, Euronews, Observador, POLITICO, Público, Le Monde, Diário de Notícias, Açoriano Oriental, Barlavento, Diário do Alentejo's slider). PrompTugal has this shape too, but only after the header and the data strip (its lead block starts at 930 px on desktop and 1,523 px on the phone).

## Where PrompTugal is ahead
- **No adverts, no consent wall, no pop-up, no paywall:** none of the 14 reached sites matched all of these; 8 of 14 interrupt the first screen.
- **Weight and speed:** 99 KB, 4 requests; the median in this set is about 8.4 MB.
- **Honest freshness and sources:** an "Updated ... nothing new since ..." line, and data boxes that name their source and when they were read ("last read 4 Dec 18:04 UTC"). None of the others showed a "nothing new since" line.
- **Machine-readable dates:** 46 `<time>` elements on the page (only Observador with 156 and Barlavento with 73 had more; 9 of the 14 had none).

## Where PrompTugal is behind
- **The lead story is too low:** 1,564 px (phone) and 971 px (desktop), the lowest of the 15 fronts where a headline was visible; the median of the others is 577 and 706 px.
- **The first picture is far too low, and there is no photograph:** about 1,406 px on desktop against a median of 480.
- **The header is the tallest of the set once adverts are set aside:** 429 px, 51% of the phone first screen (median 123 px, 14%), because it stacks a sites bar, a date and buttons row, a wordmark, a strap and a three-row region nav.
- **Six data boxes sit in front of the lead:** 958 px on the phone, the nearest comparison (Our World in Data's counter row) is about 40 px.
- **No visible way to scan "what is new":** the regional papers date every card; PrompTugal's "Most recent" list is in a right column on desktop and falls below the lead on the phone.
- **The video tile** shows a picture of our own masthead with a Play button over the wordmark (R1); no other front in the set puts a video poster beside its lead.

## What this means for a redesign (for the design lane, not a decision)
Evidence points to: lead headline and a picture inside the first screen at both widths; a header of about 120 px on the phone and 150 to 250 px on desktop; the data strip shrunk to one row or moved below the lead; a dated card list; keeping the clean no-advert, no-wall, light-weight profile, which no commercial front in the set has.

## Limits
One capture per site, one network vantage (a cloud container with a US address), no clicks, no scrolling, no cookies. Fronts change by the hour, so a re-run would move the numbers; the patterns above are broad enough not to depend on one capture. Counts are of sites in this set, not of the web.
