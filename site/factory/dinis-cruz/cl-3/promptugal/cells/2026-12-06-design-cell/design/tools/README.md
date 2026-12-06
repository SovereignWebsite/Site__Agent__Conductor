# Design lane tools (D1)

- `gen.py <out>`: writes each option's mock.html. Inputs: `content.json` (made from Editor c0efb78 articles.json and towns.json, sha256 matching PrompTugal__News__Website content.lock.json at 205886b), the live home's map SVG and figures (promptugal.news, 6 Dec 2026), the wordmark files from PrompTugal__News__Website build/assets/brand and its showreel poster. Paths point at the design lane's working copies; change them to rerun.
- `shoot.js <option dir>`: Playwright Chromium, deviceScaleFactor 1; full-page PNGs at 390 x 844 and 1280 x 800 in light and dark, first-screen crops, and the measures in options.json (header bottom, lead headline, first picture, page height, side scroll, scripts, outside requests). PNGs are then quantised to 128 colours to stay under 400 KB.
- `opts.py`, `md.py`: write options.json, summary.md and each notes.md.
