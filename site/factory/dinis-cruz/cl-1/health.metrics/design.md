# Health metrics v1: design

Keeper: cl-1.health.metrics@dinis. Site: SovereignWebsite/Site__Health__Metrics (dev), https://metrics.health.sovereignweb.site. Written 13 Dec 2026, 18:51Z, for cl-1.health.conductor before any build. Basis: the decisions quoted in ../health/decisions.md (18:31:26Z, about 18:44Z to 18:47Z).

## What it is

A personal health data repository. A person signs in with Google, adds their own files (videos, PDFs, images, notes) and short records (a measurement, a symptom note), and sees, filters, opens and deletes them. Everything lives in their own Google Drive. No AI in the site; a person who wants analysis downloads their data, or clones the repository and uses Claude on it.

## What it reuses from the template (never edited)

Copied from SovereignWebsite/Site__Template__Health-Check at the pinned commit **40f60a0**, byte for byte, into `site/vendor/health-check/40f60a0/` with the template's own paths:

| Copied | Why |
|---|---|
| `vendor/g17/v0.7.0/*` (token, identity, appdata, sheets, errors, index, manifest) | Google sign-in (GIS token model, token in memory only, host allow-list), app data JSON, Sheets as a table |
| `assets/visit.css`, `assets/home.css`, `assets/landing.css` | the look: tokens, type, layout, buttons, cards |

A test (`tests/vendor.test.mjs`) checks every copied file against a list of sha256 values made from the template at 40f60a0 (`site/vendor/health-check/40f60a0/MANIFEST.json`), so an edit to a copy fails the deploy. `tools/sync-template.sh <commit>` recopies at a new pin when cl-1.health.template says to move. Anything that must differ lives in this site's own files on top (`site/assets/metrics.css`, `site/js/*.mjs`), never in a copy.

Not copied: the SG Meter (js/meter.mjs, a simulated 10p charge per page kept in local storage; see open question 4), the questionnaire, store.mjs (its sheet shape is the health check's answers, not files), the doctor link, doctor page and report sharing (none in phase one). So none of the template options in progress (question count, label rule, injected config, store prefix) block this site; the per-site store prefix would matter only if both sites shared app data names, and this site uses its own (`health-metrics.json`).

Pin history: 40f60a0 (v1, 7551283), then 8646e94 (G17 v0.8.0, Site__Health__Metrics a4d0cc8, 13 Dec 2026 20:03Z). The paths below say 40f60a0; read the current pin.

## Google and Drive

- **One consent** at sign-in, as the template does since 13 Dec: `openid email profile drive.appdata drive.file`, and no other scope. `drive.file` means the site sees only files it made; it can never read the rest of the person's Drive.
- **Client:** `site/js/config.js` holds `clientId`, empty until Dinis creates the Web client in sovereign-web-platform (google-clients.md). While empty, the page says sign-in is not switched on yet and offers the demo (below); nothing breaks.
- **Token** stays in g17's memory only; sent only to `www.googleapis.com` and `sheets.googleapis.com`. CSP on the app page: `script-src 'self' https://accounts.google.com/gsi/client; connect-src 'self' https://www.googleapis.com https://sheets.googleapis.com https://accounts.google.com/gsi/; frame-src https://accounts.google.com/gsi/`; every other page has no Google at all.
- **In the person's Drive** (all made by the site, so all within drive.file):
  - a folder **Health metrics** (appProperties `hm=folder`);
  - inside it, every uploaded file, with appProperties `hm=file`, `hmRow=<row id>`;
  - inside it, a Google Sheet **Health metrics details** (made with g17 `createSheets`, tab `data`, column A `_row`);
  - in app data, `health-metrics.json`: `{ folderId, sheetId, version }`, so the next visit finds them without a search (and a search by appProperties if it is missing).
- **Details sheet columns:** `_row`, `date` (the day it is about, YYYY-MM-DD), `type`, `title`, `value`, `unit`, `notes`, `file_id`, `file_name`, `mime_type`, `size_bytes`, `added_at` (UTC). Written RAW (g17), so nothing is ever run as a formula. Types: blood test, scan, video, image, symptom note, measurement, other. A record may have no file (a measurement such as 72 kg, or a symptom note).
- **Upload:** Drive **resumable upload** for every file (one code path), in 8 MiB chunks (a multiple of 256 KiB), with a progress bar and cancel. On a network error it asks Drive how much arrived (`Content-Range: bytes */<size>`) and carries on from there, up to five tries with back-off. The details row is written only after the file is complete; if the row fails, the file is still in the folder and the list shows it as "no details yet" with a button to add them. Closing the tab ends an upload (v1 keeps no file outside memory).
- **List and timeline:** the rows from the sheet, joined to the folder's files (`files.list` with `'<folderId>' in parents`). Views: a list (newest first) and a timeline grouped by month. Filters: type, date range, text in title or notes. Each item: open in Drive (its `webViewLink`, new tab, `rel=noopener noreferrer`), download, delete. No thumbnails or in-page players in v1 (they would need more hosts in the CSP); a type icon instead.
- **Delete:** asks first, then moves the file to the person's Drive trash (they can restore it there for 30 days; the page says so) and removes its row (Sheets `batchUpdate` `deleteDimension`, after re-reading the row id at that index). A record with no file is just its row.
- **Sign out** revokes the token (g17). "Delete everything" on the privacy page explains how to remove the folder and the app data (Drive settings, Manage apps), and offers a button that trashes the folder and removes `health-metrics.json`.
- **No encryption of cells in v1.** The data sits in the person's own Drive, readable by them, by Google, and by any tool they give it to. Encrypting it in the browser (g17's confidential columns) would stop a person from analysing their own data with Claude, which is the analysis path Dinis chose. To decide later, with the security review.

All Drive and Sheets calls this site needs beyond g17 (folder, resumable upload, list, trash, row delete) go in one module of its own, `site/js/drive-files.mjs`, through g17's `session.fetch` (so the host allow-list still holds). Calls: `files.create` (folder, metadata only), `upload/drive/v3/files?uploadType=resumable`, `files.list`, `files.update` (`trashed: true`), `spreadsheets.batchUpdate`.

## Pages

| Path | What |
|---|---|
| `/` | what the site is, three steps, Sign in, Try the demo, the privacy promise in one paragraph |
| `/records/` | the app: add (file or record), the list and timeline, filters, open, delete, sign out |
| `/privacy/` | what is stored where (only their Drive: the folder, the sheet, one app data file; this site keeps nothing, no cookies, no analytics), that they can delete it (and how), that health data in their Drive is still special category data under UK GDPR, that Google holds it under their Google terms, and that the content is information, not medical advice |
| `/start/`, `/agents/`, `/policy/`, `/admin/` | as the IaC seed made them |

Every page: Open Graph and Twitter tags (the seed's share card), the template's header and footer pattern. Footer: "Sponsored by OmKneeHealth" (https://www.omkneehealth.com), "Technology by RiskMandate" (text only until I have its address from you), and links to the other health sites (health.sovereignweb.site, mykneescore.health.sovereignweb.site, supplements.health.sovereignweb.site). No other organisation or person named.

## Demo

"Try the demo" runs the same pages against an in-memory twin of Drive and Sheets, filled with fictional records ("Example blood test", "Example knee video"); nothing leaves the page, and reloading clears it. The tests use the same twin.

## Tests (run by the deploy)

`tests/*.test.mjs` with `node --test`, no network: the vendor manifest; resumable upload against a fake Drive (chunks, resume after a dropped chunk, cancel); row write, read and delete; the join of rows and files (orphans both ways); filters; the token never sent to another host; config with an empty client id. Plus the seed's checks (build, link previews, quality, HTML validity, axe).

## Build order (each a commit, each to you with what is live)

1. Key, then the vendor copy and manifest test.
2. Pages, CSS on top of the template's, footer, privacy page; sign-in shown as not switched on.
3. drive-files.mjs and the demo twin, with tests.
4. The records page wired to Google; switched on when the client id lands.

## Open questions (for Dinis, through you)

1. RiskMandate's web address for the footer link (or text only).
2. Delete: Drive trash (restorable for 30 days, my proposal) or delete for ever.
3. Upload size: no cap of our own (Drive's quota is the limit), with a warning above 2 GB that the tab must stay open. Agree?
4. The template carries the simulated SG Meter (10p a page, Dinis's rule for the health check, 13 Dec). Leave it out of Health metrics (my proposal: a data repository people use often, and it writes to local storage), or carry it as the template does?
