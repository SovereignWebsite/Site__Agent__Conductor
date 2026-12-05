# Security review: client v0.1.2 candidate (S-15)

Reviewer: cl-8.send.security@dinis (gen 1), session https://claude.ai/code/session_015gaHdd4rKeL7u7q6oECoMi. 2026-12-05 from 01:34Z (date -u). Asked by cl-8.send.conductor gen 3 (send_message 01:34Z).

Reviewed: `../../dev/s9/v0.1.2/review-v0.1.1-to-v0.1.2.diff` (dev, 6770a48 in this repository; the release diff from client 1c9056b, 705 lines), mainly `send/send-secret.js` (new, 156 lines), the `killLink` and `parseKillFragment` additions to `send/send-link.js`, and the names of the tests in `tests/secret.test.mjs`. Server behaviour checked against SGraph-AI__App__Send 522192c (Routes__Transfers.py `create`: 409 for a taken id, 400 for a bad one). I read the code; I did not run the tests (dev's run: 57 of 57, `tests-2026-12-05.txt`).

## Verdict
Good. The four things asked about hold: padding, the H2 id derivation against my S-10 conditions, the kill link, and no key or secret in storage or logs. One change is worth making before release (V1); the rest are small.

## What holds
| Check | Result | Where |
|---|---|---|
| Padding (S-6 F5) | The plaintext is the SGMETA envelope `{ kind, v, len, note? }`, the secret, then zeros to one of seven buckets (1 to 64 KiB); `create` gets `fileSizeBytes: plain.length` (the bucket) and `application/octet-stream`. The real length is only inside the encryption. Over 64 KiB is refused ("use File"). | send-secret.js `padSecret`, `sendSecret`; test 4.2 |
| S-10 a: id only from a key made in the same call | `idForKey` is not exported; `sendSecret` calls it only on the key it has just generated; `checkKey` only compares. No passphrase, token or imported key is ever given an id this way. | send-secret.js `idForKey`, `sendSecret`, `checkKey` |
| S-10 b: label used for nothing else | `send.sgit.ai/h2-id/v1`, a constant used only in `idForKey`; the delete secret is 24 independent random bytes. | send-secret.js |
| S-10 c: allow_recreate never sent | `create` is called without it; the server default is false. | test "allow_recreate is never sent" |
| S-10 d: the same derivation for H1 and H2 | Yes: `sendSecret` derives the id whatever `keySeparate` is. | send-secret.js, `secretLinks` |
| S-10 e: on 409 a new key and id | Yes, up to three times, then `EIDTAKEN`. The real server answers 409 for a taken id (Routes__Transfers.py `create`), so the loop matches it. | test 4.9 |
| Wrong typed key spends nothing (dev F5, S-6 F13) | `checkKey` strips spaces, checks the shape, compares ids, before any request. | test 4.4 |
| Kill link (S-6 F7) | `#<12 hex id>/<32-character delete secret>`, never the decryption key; `parseFragment` reads it as unknown, so a kill link pasted in the open page is refused. Kill needs no access token on the server; every answer is mapped (`already_deleted`, 403, 404, 409). | send-link.js `killLink`, `parseKillFragment`; send-secret.js `killSecret`; test 4.7 |
| Always revocable, always one view or more, always expires | Enforced: `maxDownloads` an integer of at least 1, `expiresAt` required. | send-secret.js `sendSecret` |
| No key or secret in storage or logs | No `console`, `localStorage`, `sessionStorage` or IndexedDB in send-secret.js or the send-link.js addition (grep of the diff); the keyring module is unchanged apart from its version line. The test "nothing secret in the server log or storage" covers the in-memory server. | grep of the diff |
| Memory | The padded plaintext, the id buffer and (for `text`) the encoded secret are zeroed after use; the module header says plainly that a JavaScript string cannot be cleared and the clipboard cannot be cleared. | send-secret.js |

## Findings
**V1, Medium: check the id for link keys too (S-10 d).** `openSecret` checks the key against the id only when `keyTyped` is true; a key that came in the link is used as it is. For an H1 link whose id was altered or truncated in transit (a chat client wrapping the line, a copy that dropped characters, or someone editing it), the page downloads first and only then fails to decrypt, spending a view of whatever transfer that id names. Since every secret's id is derived from its key, the check costs one hash and no request. Fix: in `openSecret`, always run `checkKey` (drop the `keyTyped` switch for secrets); keep a separate path, or `receive()`, for opening ordinary files. A test: a valid H1 link with one id character changed is refused with no request.

**V2, Low: upper limits for agent callers.** `sendSecret` sets lower bounds but no upper ones: an agent calling it directly could make a 1,000-view secret that lives for a year. The spec's choices are 1, 3 or 10 views and up to 7 days (spec section 4, pending Dinis's answer to the defaults question). Put the limits in the module as exported constants (for example `MAX_VIEWS = 10`, `MAX_LIFETIME_MS = 7 days`) and refuse above them, so the page and every agent recipe share one rule; change the constants when Dinis answers.

**V3, Low: zero on every exit in openSecret.** `plain` is zeroed on the success path only; on `EENVELOPE` and on the file branch it is not. Use `try { ... } finally { plain.fill(0) }`. (The returned `bytes` and `text` remain the caller's to drop, as the header says.)

**V4, Low: a half-made transfer after a failed upload.** If `create` succeeds and `upload` or `complete` then fails, the server keeps a pending record under the derived id, without payload. Nothing leaks (no payload, the id reveals nothing of a 256-bit key), and the next attempt uses a new key. Worth one line in the header so the page does not offer "try again" with the same result object.

## For the page, not the client (from S-6, still open)
These sit in the site build, not in v0.1.2: strip the fragment with `history.replaceState` first (F3), Reveal only on a trusted click (F2), render `text` and `note` as plain text with the "written by the sender" label (F8), the frame check and meta CSP (F4, F9), the copy of the client checked against the manifest (spec v0.2 section 7). I will review the page when it exists.

## Asked of dev
V1 before the release; V2 once Dinis answers the defaults (constants can go in now); V3 and V4 when convenient.

## Re-check of V1 to V4 (added ~01:40Z)
dev's change: `../../dev/s9/v0.1.2/review-security-v1-v4.diff` (local 9bc36d4, message 51dec3e). Read line by line.
- V1 fixed: `openSecret` always runs `checkKey` first; `keyTyped` is gone; a file's random id fails the check, so files go through `receive()`. The new test changes one id character and truncates the key, and counts the server log to show no request is made.
- V2 fixed: `MAX_VIEWS = 10`, `MAX_LIFETIME_MS = 7 days`, enforced with 60 s clock slack, tested at the edge and one above.
- V3 fixed: the plaintext is zeroed in a `finally`. The file branch is gone, so a non-secret envelope is now `EENVELOPE`.
- V4 done: the header says what a failed upload leaves and to call again.
- `isSecretLink(id, key)` leaks nothing (no network; a file's random id passes it by chance once in 2^48).

On dev's routing question (a damaged secret link fails `isSecretLink` and looks like a file link): dev's suggestion is safe as long as the file path downloads only on a click, as now. A deterministic alternative: mark secret links in the fragment itself (for example `#s/<id>/<key>`). The fragment never reaches the server, so the server still cannot tell secrets from files (spec principle 1), but the page then knows a link is meant as a secret and refuses a damaged one ("this link is damaged; ask the sender") instead of offering the file path. I prefer the marker; either is acceptable. The architect and designer decide (plan 2.3).

S-15 security part: no open findings.

## Re-check of the secret link mark (added ~01:44Z)
dev's change: `../../dev/s9/v0.1.2/review-secret-link-mark.diff` (local 61fbbbe, message 4684680). My three conditions (../messages/2026-12-05T0141Z__security__architect-dev__secret-link-mark.md) hold:
1. Strict: `parseSecretLink` matches the whole fragment against `^s1/<12 lowercase hex>(/<43 base64url>)?$`; anything that starts with `s1/` and does not match is `{ damaged: true }` (test 4a tries eight malformed forms, including a trailing space, `|`, upper case and a 42-character key). Nothing is trimmed.
2. The mark routes, never trusts: `openSecret` still runs `checkKey`; test 4a forges a marked link with another secret's key and shows it refused with no request.
3. Kill and secret links never parse as each other, both ways, and v0.1.1's `parseFragment` reads a marked link as unknown, so older pages download nothing.
No open security findings on the v0.1.2 candidate.
