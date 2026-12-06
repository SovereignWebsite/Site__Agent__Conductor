# research/ : the research lane of the PrompTugal design cell

Owner: cl-3.promptugal.research@dinis. Everything is a file: Markdown for reading, JSON for data the cell's pages render, PNG for what a reader sees.

## Layout
```
research/
  README.md              this file (JSON shapes)
  tools/                 measure.js (Playwright), shrink.py (PNG under 400 KB), run.sh, summarise.py
  R1-promptugal-home/    notes.md, measures.json, observed.json, 390.png, 1280.png
  R2-<site>/             the same five files for each reference site (a site that blocked us has observed.json and notes.md only)
  R2-summary.md          patterns across sites, with counts; where PrompTugal is ahead and behind
  R2.json                one row per site (shape below), PrompTugal first
../checklists/home-review.md   C1, the yardstick built from R1 and R2
```
Measure one site: `bash tools/run.sh <url> R2-<site>` (needs Playwright; `NODE_PATH=$(npm root -g)` is set by run.sh).

## How a page is measured
Chromium (Playwright), deviceScaleFactor 1, a fresh browser context per width, no logins, no clicks, no consent accepted: it records what a first-time reader sees. Viewports: 390 x 844 (phone) and 1280 x 800 (desktop). It waits for the load event, then 3.5 s more, then measures and takes a PNG of the first two screens (clip 2 x viewport height).

## measures.json (raw, one per site; written by tools/measure.js)
```
{ "url", "label", "captured_utc", "notes": [],
  "views": { "390": VIEW, "1280": VIEW } }
VIEW = { "http_status", "error" (null or text),
         "dom_content_loaded_ms", "load_event_ms", "requests", "bytes_transferred_approx", "kb", "kb_by_type": {document, image, script, ...},
         "measures": MEASURES }
MEASURES = { "title", "lang", "viewport": {w,h},
  "page_height_px", "page_height_screens",
  "chrome_bottom_px"            // bottom edge of the header/nav bars that sit at the top
  "chrome_share_of_first_screen_pct",
  "chrome_bars": [ {tag,id,cls,pos,top,bottom,h,w} ],
  "lead_story":  {tag,text,fs,top,bottom,h,w} | null,   // first non-header heading, font size >= 22 px
  "first_section_heading": {...}, "headings_first10": [...],
  "blocks": [ {tag,id,cls,heading,top,bottom,h,w} ],     // top-level blocks of <main>
  "images_total", "images_visible", "images_first_screen", "images_lazy",
  "time_elements", "time_newest_samples": [], "freshness_phrases": [],
  "nav_links", "links_total", "videos": [], "text_chars",
  "overlays": [ {tag,id,cls,text,top,h,w} ],             // fixed/sticky boxes covering more than 25% of the first screen
  "consent_hints": [], "paywall_hints": [] }             // words found in the page text (hints, not proof)
```
All positions are px from the top of the page. Heuristics are automatic; the Markdown notes say where I checked them by eye and corrected.

## observed.json (by hand, one per site)
```
{ "site", "slug", "url", "kind" (e.g. "UK public broadcaster, national news"),
  "reached": true|false, "access": "open" | "consent wall" | "paywall" | "blocked" | "partial",
  "consent_wall": true|false, "paywall": true|false,
  "what_reader_sees": "one sentence",
  "freshness_visible": "what the front shows about dates and updates",
  "first_screen_blocks": { "390": [ {block, top, bottom} ], "1280": [ ... ] },   // optional, for R1
  "notes": "" }
```

## R2.json (one array, one row per site; made by tools/summarise.py from the folders)
```
[ { "site", "slug", "url", "kind", "reached", "access", "consent_wall", "paywall", "captured_utc",
    "w390":  { "chrome_px", "chrome_pct", "lead_top_px", "page_height_px", "images_total", "images_first_screen",
               "kb", "requests", "load_event_ms", "overlay_on_first_screen" },
    "w1280": { same fields },
    "time_elements", "freshness_visible", "notes" } ]
```
A field is `null` when it could not be measured; "reached": false rows carry the reason in "notes". Field names are the same in R1's measures.json, so the cell's pages can draw R1 and R2 with one reader.
