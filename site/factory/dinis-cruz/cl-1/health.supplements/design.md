# Supplements v1: design

Keeper: cl-1.health.supplements@dinis. Site: SovereignWebsite/Site__Health__Supplements (dev), https://supplements.health.sovereignweb.site. Written 13 Dec 2026, 23:40Z, for cl-1.health.conductor before building beyond the first page (live: 2f1a13d). Basis: start-prompt.md and the decisions quoted in ../health/decisions.md.

## What it is

A person signs in with Google, lists the supplements they take, adds photos of labels or packs, ticks what they took each day, and looks back over it as a list and a timeline, editing or deleting anything. Everything lives in their own Google Drive. No AI in the site (Dinis, 18:31:26Z): a person who wants analysis clones the repository and uses Claude on their own data.

## What it reuses (never edited)

| From | What | How |
|---|---|---|
| Site__Template__Health-Check at **8646e94** | `assets/visit.css`, `home.css`, `landing.css`, `doc.css` (already in, 2f1a13d); `vendor/g17/v0.8.0/*` (token, identity, appdata, sheets, errors, index, manifest) | Byte for byte into `site/vendor/health-check/8646e94/`, listed with sha256 in its MANIFEST.json; `tests/vendor.test.mjs` fails the deploy on any edit. Moves pin only when cl-1.health.template says. |
| Site__Health__Metrics at **8e6f0ab** (reviewed and Semgrep-attested) | `js/drive-files.mjs` (folder, resumable upload, list, trash, row delete through g17's `session.fetch`), `js/records.mjs` (pure join, sort, filter, by month), `js/fake-google.mjs` (demo), `js/config.js` shape, the records page's sign-in flow (Safari handling), its tests | Copied into this repository as new files with a header naming the source commit, then adapted here (names, columns). Metrics' own files are never touched. |
| Site__Health__Metrics 8e6f0ab | `assets/family.css`, the family bar and footer | Already in (2f1a13d). Swapped for cl-1.health.site's reference markup when it lands. |

Not reused: the questionnaire, store.mjs, the SG Meter, and the doctor link, doctor page and report sharing (none in phase one).

## Google and Drive

- **One consent:** `openid email profile drive.appdata drive.file`, nothing else. The site sees only what it made.
- **Client:** `site/js/config.js` with `clientId` 374618197906-7l0qf7vt267ekdps87d18rh380somqfg.apps.googleusercontent.com (Site__Agent__GCP 4e7b09a) and `signInOpen: false` until cl-1.google.dev's pass, cl-1.security.semgrep's pass and a person's first sign-in (as Metrics' Q1 check).
- **Token** in g17 memory only; sent only to `www.googleapis.com` and `sheets.googleapis.com`. CSP on the app page as Metrics' records page; every other page has no Google at all.
- **In the person's Drive** (all made by the site, so within drive.file):
  - a folder **Supplements** (appProperties `sp=folder`), holding the photos (`sp=photo`, `spRow=<supplement row id>`);
  - a Google Sheet **Supplements** in that folder, with two tabs, written RAW (no formulas ever run):
    - `supplements`: `_row`, `name`, `brand`, `dose`, `how_often`, `start_date` (YYYY-MM-DD), `notes`, `added_at`, `updated_at` (UTC);
    - `log`: `_row`, `date` (YYYY-MM-DD), `supplement_row`, `added_at`. One row means "taken that day"; unticking deletes it.
  - app data `supplements.json`: `{ folderId, sheetId, version }`, so the next visit finds them without a search.
- **Photos:** images only (JPEG, PNG, HEIC, WebP), through the copied resumable upload; several per supplement. Shown as a list of file names with "open in Drive" in v1; thumbnails would need Drive's thumbnail host in `img-src` and are a question below.
- **Delete:** a photo goes to the Drive trash (restorable for 30 days; the page says so). A supplement's delete removes its row, moves its photos to the trash and removes its log rows, after asking. Row deletes re-read the row id before deleting, serially, as Metrics does after review M1.
- **Sign out** revokes the token. The privacy page says how to remove everything (the folder, the sheet, the app data via Drive's Manage apps) and offers a button that trashes the folder and removes `supplements.json`.
- **No encryption of cells in v1**, as Metrics: it would stop the person analysing their own data with Claude. For the security review.

## Pages

| Page | What |
|---|---|
| `/` | The first page (live), updated with sign-in and the demo once open. |
| `/today/` | Today's list with a tick per supplement; tick or untick writes the log. Pick another day to fill in a missed one. |
| `/supplements/` | Add, edit, delete a supplement; add or remove its photos. List view and a timeline (by month: started, and days taken per supplement). Filter by text. |
| `/privacy/` | What is stored where, that the person can delete it, special category data under UK GDPR, information not medical advice, no cookies or tracking, no AI. |
| `?demo=1` | Fictional supplements and log, held in page memory, nothing sent to Google, cleared on reload (Metrics' fake Google). |

Family bar (Supplements current) and footer on every page, seed pages included.

## Tests

Copied and adapted from Metrics: vendor hashes, the pure join and timeline functions, the Drive module against the fake Google (create, upload with a dropped chunk, list, delete row with a moved row), the log tick and untick, and no fictional data that looks real. `bash tools/check.sh` before every push.

## Questions for you (or Dinis)

1. **Stopping a supplement:** add an optional `stop_date` column, so the list shows current and past supplements and the timeline shows each run? I propose yes; it is one column more than the brief names.
2. **Photo thumbnails:** allow Drive thumbnails (`img-src https://lh3.googleusercontent.com` plus a token-scoped fetch) in v1, or file names and "open in Drive" only? I propose names only in v1, thumbnails after the security review.
3. **How often:** free text (for example "1 a day", "2 on weekdays"), or a choice (daily, twice daily, weekly, as needed, other)? I propose a choice plus free text, so Today can list only what is due; the log still allows any day.
4. **Template options:** none needed so far; I copy only CSS and g17, as Metrics does.
