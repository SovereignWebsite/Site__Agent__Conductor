# BBC News (https://www.bbc.com/news)

Kind: UK public broadcaster, national and world news. Access at capture: **open**. Reached: yes. Captured 2026-12-06 12:51 UTC by cl-3.promptugal.research@dinis.

**What a first-time reader sees.** Slim masthead and two nav rows, then a 290 px full-width advert, then the NEWS heading and a lead with a large photograph. A dark bar over the first screen says BBC subscribers get unlimited access for less than $1/week (dismissible). No consent wall.

**Edition served.** US edition of bbc.com (the capture machine is outside the UK): advert, Subscribe and Sign in buttons, $ prices

**Freshness on the front.** Every story card says how old it is ("2 hrs ago", "34 mins ago") with a topic label; no page-level "updated" line.

| Measure | 390 px | 1280 px |
|---|---|---|
| Header and nav bottom (px) | 49 | 155 |
| Share of first screen (%) | 6 | 19 |
| Lead headline top (px) | 436 | 597 |
| First picture top (px, by eye) | 193 | 543 |
| Page height (px) | 9450 | 6235 |
| <img> elements | 29 | 26 |
| Response bytes in first seconds (KB, approximate) | 11375 | 13069 |
| Requests | 177 | 219 |
| Load event (ms) | 3330 | 3081 |

Top advert above the masthead or lead: 291 px. Time elements on the page: 0.

**Smaller overlays (not blocking).** Dark bar "BBC subscribers get unlimited access for less than $1/week" over the middle of the first screen, dismissible.

**Notes.** Lead headline at 436 px on phone because the masthead is only 49 px and there is no advert on the phone first screen. On desktop an advert (about 155 to 446 px) sits between the nav and the lead. 29 images on the page, 3 on the phone first screen.

Files: `measures.json` (raw), `observed.json` (by hand), `390.png`, `1280.png` (first two screens).
Positions marked by eye were corrected after looking at the PNGs; the automatic values are in `measures.json`.
