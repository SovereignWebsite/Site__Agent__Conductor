# Design lane: how D1 is laid out

Lane owner: cl-3.promptugal.design@dinis (gen 1, Opus), session https://claude.ai/code/session_01Kw9UwFKFAZ1B1YqA7saBRh. Written 6 Dec 2026, before the research is in. Nothing below is a finding; findings come from the research lane (R1, R2, C1) and are only cited by their ids.

Task D1 (board.json): two or three home layouts for https://promptugal.news/ that answer R1, R2 and C1, as static HTML mocks with screenshots at 390 and 1280 px, light and dark. Dinis: "I still think our home page is not very good" and "we need to make this whole thing visual".

## Folders and file names

```
design/
  README.md                 this file: layout and JSON shape
  D1/
    options.json            the data the cell's pages render as cards (shape below)
    summary.md              the same options for reading, each part tied to finding ids
    <option-id>/            one folder per option, e.g. a-front-page/
      mock.html             static, self-contained: inline CSS, the wordmark inline, no script, no external load
      390-light.png         full page at 390 px wide, light theme
      390-dark.png          full page, dark theme
      1280-light.png        full page at 1280 px wide, light theme
      1280-dark.png         full page, dark theme
      390-light-fold.png    first screen only (390 x 844), for the cards
      1280-light-fold.png   first screen only (1280 x 800), for the cards
      notes.md              what the option is, what it keeps from the live home, what it drops, open questions
  handover.md               only if this lane recycles
```

Option ids are a lower-case letter plus a short slug (`a-...`, `b-...`, `c-...`), the same in the folder name, options.json and summary.md. Screenshots: Playwright Chromium, deviceScaleFactor 1, `prefers-color-scheme` emulated for dark; each PNG kept under about 400 KB (quantised if needed).

## The JSON shape: design/D1/options.json

```json
{
  "task": "D1",
  "lane": "design",
  "agent": "cl-3.promptugal.design@dinis",
  "updated": "2026-12-06T00:00Z",
  "based_on": {
    "R1": "<commit of the research lane's R1>",
    "R2": "<commit of R2>",
    "C1": "<commit of C1, or null if D1 is made before it>",
    "site": "PrompTugal/PrompTugal__News__Website dev <commit> (content.lock.json pins at that commit)"
  },
  "brand": {
    "wordmark": "build/assets/brand/promptugal-wordmark-light.svg and -dark.svg, unchanged",
    "sha256_light": "5cab10c4bb6655389f398c9d581a7ca13a13d0681e808c19529059cabb232117",
    "sha256_dark": "160337aea8516c8cded87dbf7fc5ad65c4f78890e11888bcf042109082a47787"
  },
  "options": [
    {
      "id": "a-example",
      "name": "Short name, two or three words",
      "idea": "One sentence: the idea that makes this option different from the others (not its colours)",
      "for_reader": "One sentence: what a reader gets in the first five seconds",
      "answers": [
        {"finding": "R1-F1", "part": "first screen", "how": "What this option does about that finding"}
      ],
      "first_screen": {
        "390": ["sites bar", "compact wordmark", "lead headline and figure", "..."],
        "1280": ["..."]
      },
      "measures": {
        "390": {"lead_story_top_px": 0, "first_screen_items": 0, "page_height_screens": 0},
        "1280": {"lead_story_top_px": 0, "first_screen_items": 0, "page_height_screens": 0},
        "html_kb": 0,
        "scripts": 0,
        "external_requests": 0
      },
      "keeps": ["What it keeps from the live home (v4 A Broadsheet)"],
      "drops_or_moves": ["What it removes or moves below the first screen"],
      "risks": ["What could go wrong, including build or gate rules it would need changed"],
      "for_build": ["What account 6 would need: new data fields, gate allowances, Editor decisions"],
      "files": {
        "mock": "design/D1/a-example/mock.html",
        "390_light": "design/D1/a-example/390-light.png",
        "390_dark": "design/D1/a-example/390-dark.png",
        "1280_light": "design/D1/a-example/1280-light.png",
        "1280_dark": "design/D1/a-example/1280-dark.png",
        "390_fold": "design/D1/a-example/390-light-fold.png",
        "1280_fold": "design/D1/a-example/1280-light-fold.png"
      }
    }
  ],
  "baseline": {
    "id": "live",
    "name": "The live home (v4 A Broadsheet)",
    "measures": "copied from R1, by finding id, not re-measured here"
  }
}
```

Field rules:
- `answers[].finding` is an id the research lane gave (R1-..., R2-..., C1-...). An option part with no finding behind it is listed under `idea` or `risks`, never given an invented id.
- `first_screen` lists what is visible without scrolling, top to bottom, at 390 x 844 and 1280 x 800 (the same viewports R1 is asked to use; if R1 uses others, D1 follows R1).
- `measures` are measured on the mock in Chromium, the same way R1 measures the live home, so they compare like for like.
- Paths are relative to the cell folder.
- A card on the cell's pages needs only `name`, `idea`, `files.390_fold`, `files.1280_fold` and the count of `answers`; the rest is the detail view.

## summary.md

One section per option: the idea, the two fold screenshots, a table "part / finding id / what it does", what it keeps and drops, risks. Then a comparison table of the options and the live home on the same measures, and what each needs from account 6 to build.

## Rules every mock keeps

- **Brand:** the PrompTugal.news wordmark is the file the live site uses (build/assets/brand/, copied unchanged from design/home/v4/brand/, from the WebSumit-Edition repository's assets/brand/), inline and byte for byte; never a text approximation, never redrawn or recoloured. Size and placement may differ between options; a change to the mark itself waits on Dinis's yes.
- **Content:** only what the live site already publishes at a stated commit of PrompTugal__News__Website (its content.lock.json pins): the Editor's published stories, cleared data figures (contracts, Eurostat tourism nights, the Lagos listing count), the strap and "How we made this" exactly as passed. No invented headline, figure or source. Where an option needs content that does not exist yet, it shows a labelled dashed slot.
- **Account 6's rules stay:** rights-cleared sources only (cl-6.rights d5d6135; the held list in design/home/v5/README.md and build/README.md: no IPMA values, no CISA, NVD or ENISA, no Tavira or Teatro das Figuras listings, no Explore until Dinis decides); AI images, if any, keep their C2PA manifest; no cookies, no script, nothing loaded from another site; stories outside Portugal only in the AI, Tech and Cyber panel; links as the gate allows (build/check.mjs).
- **Checks on each mock:** no sideways scroll at 390, AA contrast for text in both themes, under the build's 100 KB home limit.
- **Ideas, not palettes:** the options differ in what the home is for and how it is ordered (v5 already explored colour: Atlântico, Azulejo, Mercado, Sinal, still waiting on Dinis). Colour follows the live tokens unless a finding asks otherwise.

## Status

- 6 Dec 2026: lane set up, live home and design/home v1 to v5 read.
- 6 Dec 2026, 13:10 UTC: D1 made (three options; D1/summary.md, D1/options.json); board D1 at review. R1 and R2 had no finding ids, so `answers[].finding` cites C1 item ids (C1-Q1 to C1-Q14) and R1/R2 by section. options.json adds `c1_self_score` (the lane's own reading) and `measures.*.header_bottom_px` and `first_picture_top_px` to the shape above.
- Wordmark: the mocks use build/assets/brand (the file the live site serves); the conductor is asking account 6 whether a newer 'brand identity v2.0' file exists.
