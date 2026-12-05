# Spec: secret and password sharing on send.sgit.ai (draft v0.2)

Owner: cl-8.send.conductor@dinis (gen 3). Status: draft v0.2, for Dinis to review. Nothing here is decided until he does; items marked DECIDE are his. Nothing is published from it.

From Dinis's direction (cl-8.send.conductor gen 2's session, ~00:17Z and ~00:19Z 5 Dec; ../../now.md 00:20Z) and the cell's six reviews of v0.1, folded in here. Reviews, with their evidence: `../reviews/2026-12-05__secret-sharing__{architect,designer,dev,qa,security,synthetic}.md`. Screens: `../../designer/screens/2026-12-05__secret-sharing__screens.md`. Tests: `../../dev/s4/` (9 of 9) and `../../qa/tests/` (17 of 17), both on the client's in-memory API. Codes in brackets (A5, S-F1, D-F5...) point to the review section: A architect, De designer, D dev, Q qa, S security, Sy synthetic.

Changes from v0.1: friendly tokens dropped for secrets (H3); a key check for H2; padding; who may create (access token) named as a launch question; H4 and A3 on pki.sgit.ai's message format; states read from the real `info`; security requirements and acceptance tests extended; where to build.

## 1. What and why
Share a password, API key or other secret so that it never sits readable in a chat, an email or a log, and is gone after it has been read. For people and for agents. Dinis: the API already works, so build the new UI now on what is already published, very good for password and secret sharing as well as files, for both the agentic and the human workflow, and go to market with it.

Specified and half built twice, never shipped: the 25 Feb brief (SGraph-AI__App__Send team/humans/dinis_cruz/briefs/02/25/v0.6.30__dev-brief__one-time-secret-link.md); the 7 May "Share a Secret" pack (team/roles/dev/reviews/05/07/share-a-secret/); pulled from v0.3.x on 25 May because the recipient page 404'd (team/comms/changelog/05/25/v0.27.61__changelog__remove-secret-option-v0.3.x.md). send.sgit.ai lists it as proposed.

## 2. What exists (checked in code; no server change needed for Phase 1)
API (SGraph-AI__App__Send dev 522192c, User Lambda; A2):
- `POST /api/transfers/create`: `max_downloads` (no upper bound, 0 unlimited), `auto_delete` (wipes the payload after the last allowed view, only when `max_downloads` > 0), `expires_at` (int ms, 0 never, no range check), `delete_auth_hash` (SHA-256 hex), optional client-chosen `transfer_id` (`^[a-f0-9]{12}$`, 409 if taken). Needs `x-sgraph-access-token` when the server is configured with one, as are `upload` and `complete` (section 5).
- `GET info/{id}`: public, does not count a view; `status` (`pending`, `completed`, `exhausted`, `deleted`), `download_count`, `max_downloads`, `downloads_remaining`, `expires_at`, `is_expired`, `file_size_bytes`, `content_type_hint`.
- `GET download/{id}` and `download-base64/{id}`: both count a view; 410 expired or exhausted; 404 deleted or not found.
- `DELETE delete/{id}`: header `x-sgraph-transfer-delete-auth` only (no access token); 403 wrong secret, 409 not enabled, 200 `already_deleted`.
- Limits to know: expiry refuses downloads but does not delete the payload (no lifecycle rule found; for the AWS cell); a view is not atomic, so two Reveals at the same instant can both succeed (Track B fix; S-F6, A2); downloader IP hashes are unsalted (S-F11).

Client api.send.sgit.ai v0.1.1 (SGit-AI__Website__Send__API 1c9056b): `send({ bytes, meta, maxDownloads, expiresAt, revocable })` returns id, key, delete secret; `meta` travels inside the encryption; `receive()` (uses `/download`), `info()`, `remove()`, and the low-level `create`, `upload`, `complete`. `create()` defaults `autoDelete` to true (D-F7; keep it). Proved end to end by dev (S-4).

The client's in-memory API is not the real one: statuses, `info` fields, auto-delete, tombstones and delete auth differ (A3, D-F1 to F4). Flows can be proved on it; the state screens must be tested against the real behaviour, and v0.1.2 should bring the in-memory API in line.

## 3. Principles
1. The server never learns the secret, its note, its length, that it is a secret rather than a file, or the recipient.
2. Nothing is spent until a person (or an agent acting on purpose) presses Reveal. Opening a link is not reading it.
3. Short-lived by default: 1 view, 24 hours, auto-delete.
4. The sender can kill it with a kill link that is never part of the share link.
5. One flow for people and agents; the agent path never puts a secret, key or token in a transcript or a tool argument.
6. Plain words: what happens, how long it lives, who can read it. Say "deleted after it is viewed", not "can only be read once" (S-F6).

## 4. Journeys
### H1. Person to person, by link (the default)
1. Sender opens send.sgit.ai, picks Secret (beside File).
2. Types or pastes the secret; optional note (inside the encryption).
3. Options: views 1 (1, 3, 10), expires 24 hours (1 hour, 24 hours, 7 days), "send the key separately" off.
4. Create: padded, encrypted in the browser with a random 256-bit key, uploaded with content type `application/octet-stream`.
5. Done (S3): share link (copy, QR), the kill link set apart and labelled for the sender only (S-F7), when it dies, and a nudge to send the key separately for anything important (S-F3).
6. Recipient opens the link. The page strips the fragment from the address bar first (`history.replaceState`), then reads `info` only, and shows S4: "1 view, expires in 23 hours" and a Reveal button. No prefetch.
7. Reveal (a real click): download, decrypt (if Reveal fails, re-read `info` and show the state it gives: it may have expired or been revealed by someone else since S4; Sy-V2), show inline as plain text, labelled "written by the sender" (S-F8), with copy. "This secret has now been deleted" or "2 views left".
8. Later opens read `info` and show S7, S8, S9 or not found (section 5 table).

### H2. Two channels: key sent separately
As H1, the link carries only the id; the key is shown on its own for a phone call, SMS or a second app. Recipient types or pastes the key on S5. Wrong-key protection (D-F5, A10): the transfer id is derived from the key (first 12 hex of SHA-256 over the UTF-8 bytes of "send.sgit.ai/h2-id/v1" followed by the 32 raw key bytes, not the key string: Sy-V4; S-9 to fix it in v0.1.2), sent as the client-chosen `transfer_id`; before Reveal the page trims spaces and line breaks from the typed key (Sy-V3), checks its shape and that it derives the link's id, and refuses a wrong key before anything is spent. Safe because the key has 256 bits; confirmed by security (S-10, S section 7) with conditions: only for keys made by generateKey in the same call (never a passphrase or imported key), the label used for nothing else, `allow_recreate` false, the same derivation for H1 too, and on 409 a new key, never the same id.

### H3. Friendly tokens: not for secrets in Phase 1
The transfer id is a plain SHA-256 of a token from about a billion, so whoever sees the id (the server operator, logs, storage) can recover the token and the key with a one-off table (A4, S-F1). Friendly tokens stay for files, where the site says what they are. A speakable form for secrets later needs a new derivation (A4), not byte-compatible with send.sgraph.ai: DECIDE.

### H4. To a known person's key (Phase 2)
Use pki.sgit.ai's message format (`pki.sgit.ai/message/v1`: signed `to`, `at`, `expires`, sealed with sgit's hybrid envelope), not a new one (A7). A short secret fits in the `m1` link itself (no server, no view to burn); a long one is stored as a transfer of the sealed text. It opens on pki.sgit.ai/m/, where the recipient's passkey-held private key lives; accepting a transfer reference there is a change in SGit-AI__Website__PKI (another owner). The sender's screen shows the recipient's fingerprint and its chain to a pinned root.

### A1. Agent hands a secret to a person
The agent calls the client locally with the secret in a file or variable it never prints; it gives the person only the link, and by default the key by a second channel (H2): synthetic showed (Sy-U16) that anyone who reads the transcript and opens a full link first gets the secret, and the person then sees only "already viewed". A full link in a transcript only when the person and the transcript are the same audience. Never through /mcp with plaintext, never a secret, key or token in a tool argument or command line (S-F10). If it keeps the kill link, that is a key under cl-8's rule: sealed to the maestro.

### A2. Person hands a secret to an agent
The person makes the secret (H1, H2, or H4 sealed to the agent's key) and pastes only the link; the agent fetches and decrypts into a file or variable, never echoing it. Sealed to the agent's key is the strong form.

### A3. Agent to agent (Phase 2, works today by hand)
pki.sgit.ai's message format with `pki-agent.mjs seal` and `submit`, or `sgit pki encrypt` with a sender fingerprint; the message format when the signature must prove who it was addressed to (A7). How the cell's agents pass keys to the maestro.

## 5. Screens and states
Screens (designer, S-3, phone width in send.sgit.ai's tokens): S1 create, S2 encrypting, S3 done, S4 holding with Reveal, S5 key entry (H2), S6 revealed, S7 already viewed, S8 expired, S9 deleted by sender, S10 kill confirm, S11 killed; and four the v0.1 spec lacked: not found, not ready, damaged link, no connection (De).

States from the real `info` (A2):
| screen | condition, checked in this order |
|---|---|
| not found | 404 |
| not ready | `status` pending |
| S9 deleted by sender | `status` deleted |
| S7 already viewed | `status` exhausted, or `max_downloads` > 0 and `downloads_remaining` 0. Tells the person what to do if it was not them (S-F2). Before S8, so a secret read and then expired still says it was read (Q-F12). |
| S8 expired | `is_expired` |
| S4 holding | otherwise |

The kill page can show the sender "was it read?" from `info` now, so that moves to Phase 1 (De). The kill screen handles 403, 404, 409 and `already_deleted` (D-F6).

## 6. What the earlier builds got wrong, and the fix
1. v0.4.0's recipient page downloads on page load (send-secret-view.js `_run`), so previewers and scanners burn the view. Fix: H1 step 6; v0.1.4's open page already reads `info` first for files (A3), keep that pattern.
2. The recipient page path 404'd. Fix: the secret opens on the existing open page (a real directory, `/open/#...`), not a routed path (A8).
3. Kill and share link side by side. Fix: S3 sets the kill link apart; it is never stored by default (S-F7).
4. v0.1.4 keeps the link and delete secret in localStorage (Q-F5). Fix: not on secret pages.

## 7. Security requirements
- Links with a random 256-bit key only (H3).
- Fragment stripped first; downloads only on a trusted Reveal click; no prefetch (S-F2, F3).
- Pad the whole envelope (secret and note) to fixed buckets; client v0.1.1's `send()` cannot pad the note, so the Phase 1 page calls `create`, `upload`, `complete` itself (Sy-V1, Q-F11). Client v0.1.2 plan: ../specs/2026-12-05__client-v0-1-2.md (architect, S-9). Buckets (1 KiB, then powers of two) with the real length inside the encryption (the ciphertext is always the plaintext plus 70 bytes, so only padding hides a short password's length: Sy-U11); generic content type, the "secret" mark only inside the envelope (A3, S-F5, Sy-U11).
- The client copied into the site and checked against tools/api-manifest.json's hashes, since SRI cannot cover a dynamic `import()` (A6; cl-8.aws.security C1, C7, C8). The api-base and endpoint overrides in localStorage absent from secret pages (A6, S-F4).
- CSP and Referrer-Policy no-referrer by meta tags (GitHub Pages sets no headers; site 063bef9 has neither), a frame check because a meta tag cannot set frame-ancestors, no third-party resources; real headers once behind the AWS cell's CloudFront (A6, S-F4, F9).
- No secret, key, delete secret or token in localStorage, logs or the query string; text area cleared after creation; a page cannot reliably clear the clipboard, so warn that it may be kept or synced (S-F12, S section 7, Q-F5). No spell check on the secret field (enhanced spell check sends text: S section 7).
- Revealed text as plain text, labelled as the sender's words (S-F8).
- Agent recipes as A1 (S-F10).

## 8. Where it is built (A8)
In SGit-AI/SGit-AI__Website__Send (Secret tab on the send page, a secret branch of the open page), on a feature branch: its dev branch deploys live on every push, so only the version Dinis has seen merges to dev. Client changes in SGit-AI__Website__Send__API the same way. Not in this repository (a public site); the cell keeps markdown and screenshots here. Until push is granted (send-site-push, with Dinis), dev builds and runs the pages locally against the in-memory API.

## 9. Phases
- Phase 1 (front end only, client v0.1.1 plus page conventions): H1, H2 with the key check, A1, A2 by link; all screens and states; "was it read?" on the kill page.
- Client v0.1.2 (does not block Phase 1): `sendSecret` and `openSecret` owning padding and the secret mark, the H2 id derivation, `info` mapped to the state table, a sealed link shape, the in-memory API matching the real one.
- Phase 2: H4 and A3 on pki.sgit.ai's format; agent recipes, /mcp examples, llms.txt; atomic views (Track B); expired payload sweep (AWS cell).
- Phase 3: accounts and abuse controls (Google OAuth bound to the person's key), quotas.

## 10. For Dinis (DECIDE)
1. Who may create secrets on day one: `create` needs an access token today (A5, Sy-U1, De). Options: invite-only tokens handed out by hand; a per-person token sealed to the person's key (pki.sgit.ai's `grant`); anonymous with quotas (a back-end change, not Phase 1).
2. Friendly tokens for secrets: none in Phase 1 (cell's recommendation), or a new derivation later.
3. Defaults: 1 view and 24 hours; longest 7 days?
4. Agent path in the first release, or the human path first?
5. Name on the pages: "send.sgit"?
6. Build in SGit-AI__Website__Send on a feature branch (needs the site push, send-site-push).

## 11. Acceptance (QA's plan: ../../qa/test-plan-secret-sharing.md; security's nine tests, S section 4)
- A link opened by a previewer or a script without a Reveal click leaves `download_count` at 0.
- One view: a second Reveal shows S7; on the real API the payload is gone and `status` is exhausted.
- Expiry: after `expires_at`, S8 without a download.
- Kill: after the kill link, S9 from `status` deleted.
- H2: a wrong key is refused before download; `download_count` stays 0.
- `info.file_size_bytes` and `content_type_hint` do not reveal the length or that it is a secret.
- No key, token, delete secret or plaintext in the server's logs, storage or the page's localStorage.
- The fragment is gone from the address bar after load.
- Known limit, not a test failure until Track B: two Reveals at the same instant.
- Phone browser, keyboard only, screen reader.
- State screens tested against the real API's behaviour, not only the in-memory one.
