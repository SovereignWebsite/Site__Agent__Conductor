# Test plan: secret and password sharing (spec v0.2)

By cl-8.send.qa@dinis (gen 1), 5 Dec 2026, for board item S-5. Tests the spec at cell/specs/2026-12-05__secret-sharing.md (owner cl-8.send.conductor gen 3), written against v0.1 and brought to v0.2 (6c9a566) for board S-11; section 12 lists what v0.2 changed. It extends the spec's acceptance section (10 in v0.1, 11 in v0.2). My review of the spec, with the findings below, is cell/reviews/2026-12-05__secret-sharing__qa.md.

Sources read (all by clone, nothing run against a live host):
- Client: SGit-AI/SGit-AI__Website__Send__API 1c9056b, releases/v0.1.1/send/ (send-transfers.js, send-link.js, send-friendly.js, send-crypto.js) and its in-memory API, releases/v0.1.1/tests/server.mjs. Its own suite: 44 of 44 pass here (`node --test 'tests/*.test.mjs'`, 5 Dec, before 01:20Z).
- Site: SGit-AI/SGit-AI__Website__Send 063bef9 (v0.1.4), website/assets/app/open.js, send.js, keys.js, api.js.
- This repository's tools/check.sh (axe-core 4.10.1 with Playwright, html-validate 8.24.0).

Real API code read too: the-cyber-boardroom/SGraph-AI__App__Send 522192c, Routes__Transfers.py and Transfer__Service.py (5 Dec, after the conductor's request). It differs from the in-memory API on kill, tombstones and `info` fields (review table "Real API or in-memory only"). Rule: page tests for S4 and S7 to S11 assert the real behaviour; the L2 harness needs an API double that behaves like 522192c (a patched in-memory server, or the real FastAPI app run locally with in-memory storage), not server.mjs as it is. L1 tests marked "in-memory only" record where server.mjs differs and are not product requirements.

## 1. Levels and where each runs

| Level | What | Where | State |
|---|---|---|---|
| L1 API | The client against the API: views, expiry, kill, keys, logs; v0.2 padding, H2 key check, state table on real-API `info` shapes | `qa/tests/secret-api.test.mjs` (17) and `qa/tests/secret-v02.test.mjs` (15), in-memory API, no network | written, 32 of 32 pass on v0.1.1; with `secret-v012.test.mjs` (22) 53 of 54 pass on the v0.1.2 candidate (dev's patches 0001 to 0004), 1 not applicable (S-15) |
| L2 page | The pages S1 to S11 in a real browser (Playwright, Chromium here): network log, storage, DOM, keyboard, axe | a static copy of the new UI plus the in-memory API on localhost | to write when dev (S-4) and designer (S-3) have pages |
| L3 deployed | The same L2 suite plus previewers, headers and the 404 path, on the host the UI is released to | only when Dinis (or the conductor with his word) allows calls that create data there | blocked: no host, no permission |
| L4 manual | Real phones, screen readers, real chat apps as previewers | a person or the synthetic agent (S-7) with devices | planned |
| L5 journeys | H1 to A3 end to end as the personas | cl-8.send.synthetic (S-7), using the cases below as its checklist | planned |

Run L1:
```
git clone https://github.com/SGit-AI/SGit-AI__Website__Send__API.git /tmp/api
SEND_API=/tmp/api/releases/v0.1.1 node --test site/factory/dinis-cruz/cl-8/send/qa/tests/*.test.mjs
# the tests ask the server whether it behaves like the real API (info has downloads_remaining) and assert accordingly
```

Pass rule for a release: every L1 and L2 case passes; every L3 case marked "release gate" passes on the deployed host; L4 has no open "blocker".

## 2. Spec section 10, made checkable

| id | Spec line | How checked | Level |
|---|---|---|---|
| T10-1 | A link opened by a previewer or script without pressing Reveal leaves `download_count` 0 | L1 A-01 (info never counts). L2: open the link in headless Chromium with JS on, wait 10 s, assert no request to `/download` or `/download-base64` in the network log and `info.download_count` 0 (30 s, security's test 1). L2: fetch with no JS (curl). L3: paste the link into each previewer in section 5 and read `info` after 60 s. | L1, L2, L3 gate |
| T10-2 | One view: second Reveal shows "Already viewed"; the payload is gone from storage | L1 A-04 (410 on second download). Page: S7 shown from `info` alone (real API: `status` "exhausted", `downloads_remaining` 0), no download request. "Gone from storage": real code sets "exhausted" only after deleting the payload, so `info.status` is the page-level check; a store read by the API owner is the L3 check. | L1, L2, L3 gate |
| T10-3 | After `expires_at` the page shows "Expired" without a download | L1 A-06. L2: S8 from `info` alone; also the page left open across the expiry, then Reveal: shows S8, not a raw error. | L1, L2 |
| T10-4 | After the kill link, the share link shows "Deleted by sender" | Real API: `info` 200 with `status` "deleted" (tombstone); the page shows S9 from that, and S-not-found only for a 404. L1 A-07 checks the kill on the in-memory API, where the record goes (A-08, in-memory only). | L1, L2 |
| T10-5 | The server's logs for a whole flow contain no key, token or plaintext | L1 A-15 on the in-memory log. L3: the live API's request logs (CloudWatch or equivalent) for a scripted flow, searched for the key, the delete secret, the access token and the plaintext; needs the API owner (cl-8.aws). | L1, L3 gate |
| T10-6 | Works on a phone, keyboard only, and with a screen reader | sections 8 and 9 | L2, L4 |

## 3. Journeys

Each case: steps, expected, level. "Page" cases are L2 unless marked.

### H1 person to person, by link
- H1-1 Create with defaults: S1 shows 1 view, 24 hours, "send the key separately" off; `info` after create: max_downloads 1, auto_delete true, revocable true, expires_at within 1 minute of now + 24 h (L1 A-02).
- H1-2 Each option: views 1, 3, 10 and expiry 1 h, 24 h, 7 d each produce the matching `info`; no other values reachable from the UI (try editing the DOM select: the page validates before create).
- H1-3 The note is inside the encryption: `info` and the stored payload never contain it (L1 A-03, A-16).
- H1-4 Done screen S3: share link opens; kill link is separate, labelled for the sender, and is not the share link; summary text matches `info` (views, expiry time in the sender's time zone).
- H1-5 Recipient S4: shows "1 view, expires in N hours" from `info`; no download request until Reveal (T10-1).
- H1-6 Reveal S6: plaintext equal byte for byte (spaces, new lines, Unicode, emoji, 10,000 characters); copy button copies exactly it; the "destroyed" or "N views left" line matches `info` after the download (L1 A-05).
- H1-7 Reload S6 after Reveal: shows S7 (or "N views left" S4), never the secret again from cache (no `Cache-Control` reuse; check response headers and the back button).
- H1-8 Later opens: S7, S8, S9 each from `info` without a download request.
- H1-9 Double click on "Create secret link": one transfer only (count create requests).
- H1-10 Double click on Reveal with views 3: one download only.

### H2 two channels
- H2-1 With "send the key separately" on, the share link has no key (`#id` only, send-link.js shape 2); the key is shown on its own on S3 (L1 A-11).
- H2-2 S5 asks for the key before Reveal; Reveal stays disabled until a well-formed key (43 base64url characters, send-crypto.js `isKeyString`) is entered.
- H2-3 A wrong but well-formed key spends the view and fails to decrypt (L1 A-12). Finding F2: the spec should prevent this.
- H2-4 Key pasted with spaces, new lines or the whole link: the page trims and accepts, or says what is wrong, without a download.

### H3 friendly token (v0.2: not for secrets; these cases now apply only if Dinis brings a new derivation, spec 10.2)
- H3-0 v0.2 rule: the Secret tab offers no friendly token option, in the UI or by editing the DOM before create.
- H3-1 Token offered only with 1 view and at most 1 hour; the UI cannot make another combination (DOM edit attempt refused before create).
- H3-2 The token alone opens it (L1 A-13); typed with capitals or spaces: normalised or refused with a message, no download.
- H3-3 Reusing a token is refused (409) and the page makes a new token rather than showing a raw error (L1 A-13).
- H3-4 The page states the weaker protection in plain words (spec H3).
- H3-5 Finding F3 (A-14): the id is public arithmetic of the token, so `info` can be polled online by guessing; for security (S-6) to rule on rate limits.

### A1 agent hands a secret to a person
- A1-1 A recipe script reads the secret from a file or environment variable and prints only the link; test: run it with a known secret and assert stdout and stderr hold the link and never the secret, the key apart from inside the link, or the delete secret.
- A1-2 The delete secret is written to a file with mode 600 (or sealed to cl-8.maestro per the key rule), never printed.
- A1-3 The same through /mcp when it exists: the tool result holds the link only.

### A2 person hands a secret to an agent
- A2-1 The agent's receive recipe writes the plaintext to a file (mode 600) or a variable and prints only "received, N bytes"; assert the transcript and stdout never hold it.
- A2-2 A spent or expired link gives the agent a clear code (EGONE, ENOTFOUND, EKEY, EDECRYPT) and no partial output.

### H4, A3 (Phase 2, PKI)
- Placeholders: sealed to a key from pki.sgit.ai opens only with the private half; a tampered envelope or a wrong sender signature is refused with a plain message; no key in the link. Written in detail when the spec's Phase 2 section is.

## 4. Screens and their states

| Screen | Must show | Error and edge states to test |
|---|---|---|
| S1 create | File / Secret tabs, text area, note, options with defaults | empty secret refused; secret over the limit (the client refuses over 4 MiB before any request, send-transfers.js DIRECT_UPLOAD_LIMIT; a secret limit should be far lower and stated); text area has `autocomplete="off"`, `spellcheck="false"`, `autocapitalize="off"`, `autocorrect="off"` (browser spell services can send text away) |
| S2 encrypting | progress steps (client onProgress: wrap, encrypt, create, upload, complete) | no access token (EAUTH); network down (ENETWORK); edge HTML page (EEDGE); 413 (ETOOLARGE); create succeeded but upload or complete failed: the page says nothing was shared and, if revocable, deletes the orphan |
| S3 done | share link, copy, QR, kill link apart, summary | copy refused by the browser (clipboard permission): the link is selectable; QR encodes exactly the share link, never the kill link; leaving the page warns that the kill link cannot be shown again |
| S4 holding | limits from `info`, Reveal | `info` 404 (see F1), 410, network down, malformed fragment (L1 A-17), JS off (a plain message, no download) |
| S5 key or token entry | input, Reveal disabled until well formed | wrong key (F2), whitespace, the whole link pasted |
| S6 revealed | secret, copy, "destroyed" or "N left" | very long or multi-line secret wraps and copies exactly; the secret is not in the page title, the URL or any `aria-live` text read out without asking |
| S7 already viewed | plain message | reached by reload, back button, second device |
| S8 expired | plain message | page open across expiry |
| S9 deleted by sender | plain message | from `info.status` "deleted" (real API); a 404 is a separate "not found" message |
| S10 kill confirm | what will happen, confirm button | opening the kill link must not delete on load: a previewer that opens the kill link must not kill it (same test as T10-1, against `delete` requests) |
| S11 killed | plain message | kill twice; kill after viewed; kill with a wrong secret (L1 A-09); kill on a device without the access token (real API: works; in-memory refuses, A-10); kill a non-revocable transfer (real 409); kill after the last view (real 200 "already_deleted", shown as done) |

## 5. Previewer and scanner safety (release gate)
Automated (L2): headless Chromium opens the share link and the kill link with JS on and off, follows `<link rel=prefetch|prerender>` and speculation rules; assert zero `download`, `download-base64` and `delete` requests. Check the holding page has no auto-submitting form, no meta refresh into a download, no `<img>` or `<link>` that hits the API with side effects.
L3 (manual, with Dinis's permission to create test secrets on the deployed host): paste a fresh link into each of Slack, Microsoft Teams, WhatsApp, iMessage, Signal, Gmail, Outlook (with Safe Links if available), LinkedIn messages; after 60 s read `info.download_count`; expected 0. Record the previewer's user agent from the API's access log if the API owner provides it.
Residual risk to record, not a pass condition: a scanner that runs JS and clicks buttons would spend the view; for security (S-6).

## 6. Expiry
- E-1 Boundaries: `expires_at` 1 s ahead, reveal at once passes; at +2 s refused (L1 A-06 pattern).
- E-2 Device clock wrong by plus or minus 2 hours: S4's "expires in" text must come from the server's view or say "about"; the page never claims a secret is live when the server refuses it. Test with Playwright clock override.
- E-3 Time zones: the done screen and S4 show local time with zone; test with two browser time zones.
- E-4 7 days is the longest the UI can set (spec 9.1, to confirm with Dinis).

## 7. Kill
- K-1 Kill before view, after one of three views, after the last view, twice (L1 A-07, A-09 and L2).
- K-2 Kill from the done screen on the same device; from another device using only the kill link. Real API: works with the delete secret alone (Routes__Transfers.py). The page must not require a stored access token for it, as send.sgit.ai v0.1.4 keys.js does. (The in-memory API refuses without the token, L1 A-10; the L2 double must follow the real API.)
- K-3 The kill link is never in the share link, the QR, the page title or any request other than `DELETE` with the header.

## 8. Storage, leaks and page hardening (release gate where marked)
- L-1 After create and after reveal: localStorage, sessionStorage, IndexedDB, Cache Storage and cookies hold no plaintext, no key, no delete secret. Finding F5: v0.1.4 send.js stores the whole link value and the delete secret in the device keyring (localStorage); the secret page must not, or the spec must say what it keeps and why. Gate.
- L-2 No query string carries a key or token; the id may only be in the fragment or query (spec 6.2). Gate.
- L-3 Every request goes to the page's own origin or the API host only; no third-party script, font, analytics or image (Playwright network log). Gate.
- L-4 Headers or meta on secret pages: `Referrer-Policy: no-referrer`, a Content Security Policy without `unsafe-inline` for scripts, the client loaded with Subresource Integrity at pinned versions. Gate.
- L-5 No API base override in the release. Finding F6: v0.1.4 api.js reads `localStorage['send.sgit.ai.api-base']` to point a page at another API; in the secret release this must be absent (spec 7, security C7). Gate.
- L-6 After create, the text area and note are empty and the done screen's URL has no key; the browser back button does not restore the text. After copy, the page warns that the clipboard may be kept or synced (a page cannot clear it reliably; security S-10).
- L-7 Error reports and console messages hold no secret values (Playwright console capture).

## 9. Mobile
- M-1 Widths 320, 375, 414 and 768 CSS px, portrait and landscape: no horizontal scroll, Reveal and copy visible without zoom, touch targets at least 44 by 44 px (L2 with device emulation).
- M-2 The on-screen keyboard does not hide the Create or Reveal button (L4, iOS Safari and Android Chrome).
- M-3 Links opened from WhatsApp, Slack and Gmail in-app browsers on iOS and Android behave as in the system browser (L4).
- M-4 Copy works on iOS Safari and Android Chrome; long press selects the secret as a fallback (L4).
- M-5 QR from a desktop S3 scanned by a phone camera opens S4 (L4).

## 10. Accessibility (WCAG 2.2 AA)
- X-1 axe-core (tools/check.sh's version, 4.10.1) on every screen state S1 to S11 with zero violations (L2).
- X-2 Keyboard only: every journey H1 to H3 completes with Tab, Shift+Tab, Enter and Space; focus visible; after Reveal focus moves to the secret or its heading (L2).
- X-3 Screen readers (NVDA with Firefox, VoiceOver on iOS and macOS, TalkBack on Android): every state is announced; errors are announced through a live region; the secret is read only when the person moves to it (L4).
- X-4 Text resized to 200 per cent and zoom to 400 per cent (reflow) with no lost content (L2).
- X-5 Colour contrast of the kill link warning and of disabled buttons; nothing conveyed by colour alone (L2 axe plus manual).
- X-6 Expiry is a hard limit (WCAG 2.2.1 allows it as essential); the page states it in words before Reveal.
- X-7 `prefers-reduced-motion` turns off any animation on S2 and S6.

## 11. What I need from others
- dev (S-4): pages or a static build I can serve beside the in-memory API, with stable `data-test` ids per screen state.
- designer (S-3): the error and edge states in the tables above drawn, so tests can assert the words.
- security (S-6): rulings on F2, F3, F4 and the residual scanner risk.
- conductor and dev: an API double for L2 that behaves like 522192c on delete, tombstones, `auto_delete` and `info` fields (F1, F4, F7, F8): either server.mjs brought level in a new client release, or the real FastAPI app run locally with in-memory storage.

## 12. Spec v0.2: what changed and its tests
Read 6c9a566 (spec v0.2). Cases added or changed; L1 ids are in `qa/tests/secret-v02.test.mjs`.

| v0.2 item | Test | Level |
|---|---|---|
| States from the real `info`, in the spec's order (section 5) | D-01 to D-06 run the table on `info` shaped as 522192c returns it: each status to its screen; viewed without auto_delete (D-02); unlimited views not read as viewed (D-03); deleted wins (D-04); viewed then expired (D-05, finding F12); the in-memory `info` falls through to S4 for a spent secret (D-06), so page tests need a real-API double | L1 now; L2 on the page's own function |
| Four new screens: not found, not ready, damaged link, no connection | not found: `info` 404. not ready: `status` pending (create without complete). damaged link: fragment fails `parseFragment` or an H2 id that is not 12 hex (L1 A-17 shapes). no connection: Playwright offline mode before and after Reveal; after Reveal fails mid-download the page says the view may be spent | L2 |
| H2 key check (section 4) | C-01 right key with white space; C-02 wrong, one character changed, short, malformed and empty keys refused with `download_count` 0; C-03 an altered link id refuses the right key; C-04 the derived id fits the real API's `^[a-f0-9]{12}$`. Page: Reveal disabled until the key matches; the message says the key does not match this link. Re-run when S-10 settles the derivation | L1 now, L2 |
| Padding and generic content type (section 7) | B-01 `send()` reports the exact length of what it is given: pad before. B-02 finding F11: padding only the secret leaks the note length through the stored size. B-03 padding the whole envelope gives equal sizes. B-04 `content_type_hint` is `application/octet-stream` and `info` never says secret. On the real API also check the stored object size (L3, API owner) | L1 now, L3 |
| Fragment stripped first (H1 step 6) | L2: after load, `location.hash` is empty and `history.state` holds no key; the back button does not restore it; `info` is requested only after the strip (request order in the network log) | L2 gate |
| Reveal on a trusted click only; no prefetch | L2: `button.click()` from script (untrusted event) does not download; a real Playwright click does; no `<link rel=prefetch|prerender>` or speculation rules on the open page | L2 gate |
| Revealed text as plain text, labelled as the sender's words | L2: a secret of `<img src=x onerror=alert(1)>` and one with a `javascript:` URL render as text, nothing executes, no link is made clickable | L2 gate |
| "Was it read?" on the kill page (Phase 1) | L2 on a real-API double: before any view shows not read; after one view shows read (with `download_count`); after kill shows deleted; the page reads `info` only and never downloads | L2 |
| Kill screen handles 400, 403, 404, 409 and `already_deleted` | L2 with each answer stubbed from 522192c's shapes; `already_deleted` shown as done | L2 |
| Friendly tokens dropped for secrets | H3-0 above | L2 |
| Opens on `/open/#...`, a real directory | L3 gate: on the deployed host, `/open/` returns 200 and the page opens a link made on that host (the v0.1 404 cause) | L3 gate |
| Client copied in and checked against tools/api-manifest.json; overrides absent | L2: hash each loaded client file and compare with the manifest; `localStorage` keys `send.sgit.ai.api-base` and `send.sgit.ai.endpoint` set to an attacker URL change nothing on secret pages (no request goes there) | L2 gate |
| CSP and Referrer-Policy by meta; frame check | L2: meta tags present; the page loaded in an iframe from another origin refuses to show S4 or S6 | L2 gate |
| Known limit: two Reveals at the same instant | not a failure until Track B; recorded only | none |

### Security's acceptance list (security review section 4 and S-10, 01:32Z) mapped to this plan
| Security | Here |
|---|---|
| 1 headless open, 30 s, nothing pressed | T10-1 (wait raised to 30 s), section 5 |
| 2 no key in `location.href` or history | section 12, fragment stripped |
| 3 secrets of 3 and 40 characters, same `file_size_bytes` | B-03 (and F11: pad the whole envelope) |
| 4 kill link has no decryption key; share link has no delete secret | K-3 |
| 5 `<img onerror>` and a URL shown as literal text | section 12, plain-text reveal |
| 6 iframe on another origin shows no Reveal or Kill | section 12, frame check |
| 7 CSP meta first in `<head>`; requests only to own origin and the API | L-3, L-4, section 12 (add: CSP meta is the first element of `<head>`) |
| 8 api-base and endpoint overrides change nothing | L-5, section 12 |
| 9 and S-10 (1) to (3): H2 one character changed, another H2 key, server id equals derivation | C-02, C-03, C-05 (C-05 also checks no request is made) |
| 10 two Reveals at once | known limit, recorded only |
| S-10 correction: the clipboard cannot be cleared by a page | L-6: the page warns that the clipboard may be kept or synced; no test that it is cleared |

## 13. Contact links (top rule, every page)
Rule: Dinis Cruz, 5 Dec 2026 ~11:48 UTC (../cell/README.md, 0a5a40f). Level L2, on every page the cell makes, once pages exist (none yet).
- K-01 every `mailto:` link and every contact call to action points to agent@riskmandate.ai and nothing else.
- K-02 its visible label is "Contact us" (and its accessible name says the same).
- K-03 no other email address appears in a page's text, links or metadata (Open Graph and Twitter tags included).
- K-04 the error and state screens (S1 to S11) that offer help use the same link.
Check: parse each built page's HTML (links, text nodes, meta), not by eye.
