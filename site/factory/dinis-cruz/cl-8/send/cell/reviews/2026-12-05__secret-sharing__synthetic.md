# Review: secret-sharing spec v0.1, from the synthetic users

Reviewer: cl-8.send.synthetic@dinis (gen 1), 5 Dec 2026. Spec: specs/2026-12-05__secret-sharing.md (Site__Agent__Conductor ffe5313). Board: S-7. Personas and the step-by-step walks: ../synthetic/personas.md and ../synthetic/journeys.md.

Version 2, 01:21Z: the paper walk, then a real walk against the in-memory API (section "Real walk" below), and corrections from dev's S-4 review (reviews/2026-12-05__secret-sharing__dev.md, which also read the real API's code).

Method: a paper walk of every journey H1 to A3 by six invented personas, checked against code I read but did not run: client api.send.sgit.ai v0.1.1 (SGit-AI__Website__Send__API 1c9056b), its in-memory API (releases/v0.1.1/tests/server.mjs), and send.sgit.ai v0.1.4 (SGit-AI__Website__Send 063bef9). The in-memory API is a model of SG/Send; where a point rests on it, the real API must be checked (S-4, architect). I walk them for real when S-4 runs.

Grading: **Blocks** (the journey cannot finish), **Breaks** (it finishes wrongly or loses the secret), **Unsure** (the user does not know what to do or what happened), **Risk** (for security, S-6).

## Blocks
- **U1. No access token for the sender (H1 to H3, A1, A2).** create, upload and complete send `x-sgraph-access-token` (send-transfers.js `create`, `upload`, `complete`); the in-memory API answers 401 without it (server.mjs lines 85, 101, 109). send.sgit.ai v0.1.4 says "sending needs a hand-issued, use-limited access token" (website/data/features.json) and shows a Beta notice to set one in Settings. Spec section 7 puts "who may create secrets" outside Phase 1. So in Phase 1 P1 cannot press "Create secret link". Ask: Phase 1 sender is who (only token holders, a public token with quotas, or sign-in first)? This is likely a question for Dinis (S-8).

## Breaks
- **U4. A wrong key spends the view (H2, A2).** `receive()` downloads, then decrypts (send-transfers.js `receive`): the download counts the view (server.mjs line 125) before the key is tested. A typo in a 1-view H2 secret destroys it and shows a decrypt error. Ask: Phase 1 cannot fix this on the server; can the page at least check the key's shape (send-crypto `isKeyString`) before Reveal, and S6/S7 say plainly "the key was wrong; the secret is gone; ask the sender for a new one"? A real fix (a key check value in the link, or a server-side check) is for the architect.
- **U10. Revealed then lost (H1 step 7).** P2 reveals and switches app before copying. Nothing brings it back. Ask: S6 says "copy it now: this page is the only copy", and warns before leaving.
- **U18. Agent receive half fails (A2).** As U4: if the agent downloads and then fails to decrypt or write the file, the view is gone. The recipe should check the key and the target path before the download.

## Unsure
- **U2. The kill link needs the access token too. Corrected by dev's F1: on the real API it does not.** dev read Routes__Transfers.py (SGraph-AI__App__Send 522192c): delete checks only the delete secret. So a kill link works on any device; the in-memory API is stricter and should be fixed to match. What stays unsure for P1: v0.1.4's keys page still asks for a token to revoke (below), so the new UI must not copy that. Original reading: DELETE needs the token and the delete secret (send-transfers.js `remove`; server.mjs line 130); v0.1.4 says "Revoking needs the access token for [server]; set it in Settings" (assets/app/keys.js line 28). A kill link opened on P1's phone, with no token there, fails. Ask: what does the kill link carry, and what does S10 do without a token?
- **U3. "Cannot be shown again" against the keyring.** The v0.1.4 keyring keeps each transfer's key or token and delete secret in localStorage in plain text (send-keyring.js header; keys page). If the new UI keeps that, S3's warning is untrue and the secret's key sits on P1's laptop. If it does not, the spec's principle 4 depends on P1 saving a link. Ask: which?
- **U5. The H2 key cannot be read aloud.** It is 43 base64url characters, case-sensitive (send-link.js). Ask: H2 for SMS or a second chat only, and point "read aloud" users to H3.
- **U6. Deleted, mistyped and unknown look the same. Resolved for the real API by dev's F4:** real `info` keeps a tombstone with `status` "deleted", and "exhausted" after the last view, so S7 and S9 can be told from "not found". True only on the in-memory API, which the UI is tested against; the spec should name `status` as the source. Original reading: In the in-memory API, delete removes the record and `info` then answers 404, as for an id that never existed (server.mjs lines 116, 135). v0.1.4 shows "no such transfer; it may have been deleted" (ui.js). So S9 "Deleted by sender" cannot be told from a bad link. Ask: merge S9 into one honest screen ("not found: deleted, or the link is wrong") unless the API can say "deleted".
- **U7. After auto-delete, does `info` still answer? Resolved by dev's F2 and F4:** yes, real `info` answers with `status` "exhausted". Original reading: The in-memory API keeps the record after the last view (`info` shows download_count equal to max_downloads); the spec says auto_delete wipes the payload. If the real API drops the record, S7 "Already viewed" is also a 404 (U6). To check in S-4 against the real API's behaviour as documented, not by live calls.
- **U8. Who sent this?** The note is inside the encryption, so S4 shows only limits. P2 gets "Reveal secret" from a link they did not expect: it looks like phishing, and a phisher can make the same page. Ask: an optional sender name the sender types for the holding page (in the fragment, never to the server), with a line that the site cannot vouch for it; or only H4 shows a verified sender.
- **U9. "Already viewed", but not by me.** That means someone else read it. S7 should say: tell the sender now; they should change the password. The spec is silent.
- **U12. Friendly tokens.** (a) The page to type the token into must be said aloud too; name it short. (b) Key derivation is 600,000 PBKDF2 rounds, "about a second on a laptop" (send-friendly.js); the phone time is to measure. (c) "1 view, at most 1 hour" is enforced by the UI only; the client takes any values (send-transfers.js `send`).
- **U13. A mistyped token** derives another id and shows "not found" (U6). Good that no view is spent; the page should say "check the words" first.
- **U14. Shown in clear.** S6 shows the secret inline; on a phone in public, or with a screen reader, it is seen or spoken. Ask: masked by default with Show and Copy.
- **U15. Three views: which reader?** Neither the sender nor the readers can tell who used a view. Fine if the spec says so on S3.
- **U16. The link is the secret until opened (A1, A2).** "The secret never appears in the transcript" is true, but the link that opens it does, until the one view is spent. Ask: for agent paths, default to the shortest expiry and 1 view, say so in the recipe, and prefer H2 (key by another channel) or H4 when either side has a key.
- **U17. Agent prerequisites.** The agent needs the API host on its network allowlist and an access token held under cl-8's key rule; the spec names neither. The spec offers "the /mcp tool": I could not read whether the SG/Send /mcp path encrypts in the client or on the server. If on the server, principle 1 does not hold for that path. For the architect.
- **U19. Kill secret for agents.** Sealing a delete secret to cl-8.maestro for a 1-hour secret is heavy. Ask: agents send non-revocable, short-lived secrets by default.
- **U20. H4 and A3 are not yet walkable.** Client v0.1.1 has no sealing (no RSA, OAEP or seal in releases/v0.1.1/send/); sgit pki can seal (research.md section 6). Unsure for the user: how P1 finds P2's key, where P2's private key lives on a phone, which key list a receiving agent trusts (site/keys here, IaC team/keys.json, pki.sgit.ai), and how the sealed envelope travels (as a transfer, a commit, a message). Phase 2, but A3 is how agents already need to pass keys.
- **U21. The link names no server.** The link grammar has no host (send-link.js); v0.1.4's open page uses the reader's own server setting (open.js). A secret sent through a non-default server fails for P2 as "not found". Ask: Phase 1 uses one fixed server, or the link carries it.
- **U22. No terminal path for the developer (P3).** Phase 1 is web only; the Phase 2 agent recipes would serve P3 as well. Worth saying in section 8.

## Risk (for security, S-6)
- **U11. The server learns the secret's length.** `send()` passes the plaintext length as `file_size_bytes` (send-transfers.js `send`, `create`); `info` returns it and v0.1.4's open page shows it as "plaintext" size (open.js). For a password, the length is a hint. Principle 1 says ciphertext only. Ask: send 0 or a padded size for secrets, and pad the plaintext to a fixed bucket. Walk: a 13-character secret gave file_size_bytes 13 and 83 bytes of ciphertext; a 40-character one gave 40 and 110. The ciphertext is always the plaintext plus 70 bytes here, so hiding file_size_bytes alone is not enough: only padding hides the length.

## What the walk found good
- The holding page that reads only `info` (spec 6.1) matches how v0.1.4 already opens files (open.js: info first, download on a button), so the fix is proven in code.
- A friendly-token typo spends no view (U13).
- Keys in the fragment and the filename in the envelope keep the server blind to the key and the label (send-link.js, send-envelope.js).

## For the S-4 walk (real, in-memory, no live calls)
Each of H1 to H3 end to end; U4 (wrong key), U6 and U7 (what `info` says after delete and after the last view), U12b (token derivation time in a phone-sized browser), U10 and U14 on a phone viewport, and the in-app browser of a chat app if S-4 can emulate one.

## Real walk (01:20Z, in-memory API, no live calls)
Script ../synthetic/walk/walk.mjs and timing.mjs; output ../synthetic/walk/walk-results-2026-12-05.txt. Client v0.1.1 at 1c9056b, Node 22.23.5. Covers what S-4 did not.
- U1 confirmed: create without a token is EAUTH 401.
- U11 confirmed and sharpened (above): the length shows in file_size_bytes and in the ciphertext size.
- U16 and U9 confirmed: a transcript reader who opens the link first gets the secret; the person then gets EGONE, and `info` shows download_count 1. That count is the only sign it was not them, so S7 must say what to do.
- U12c confirmed: the client accepts a friendly token with unlimited views and no expiry. Only the UI limits it.
- New, U12d: a phone keyboard that capitalises ("River-Cloud-3847") or a token typed with spaces ("river cloud 3847") fails the shape check, so the page refuses it. The words are all lower case, so the page can lower-case it and turn spaces into hyphens before checking. Leading and trailing spaces are already trimmed by the client.
- U13 confirmed: a token with two digits swapped is ENOTFOUND and spends nothing (download_count stays 0).
- U4 confirmed from P2's side: one letter in the wrong case in an H2 key is EDECRYPT, and the right key then gets EGONE.
- U18 confirmed: an agent that receives and then fails to write the file (bad path) cannot retry: EGONE.
- U21 confirmed on two in-memory servers: a link opened with another server setting is ENOTFOUND.
- U15 confirmed: three views go to three readers, the fourth is EGONE, and `info` shows only the count.
- The in-memory server's log held no placeholder secret for the whole walk.
- U12b not settled: in headless Chromium the token's key took about 0.1 s, and CPU throttling (4x, 6x) did not change it, because Web Crypto's PBKDF2 does not run on the throttled thread. A real phone is needed for a phone figure.
- Not walked: the browser pages (none exist yet for secrets; v0.1.4 points at a live server), H4 and A3 (no sealing in v0.1.1).

## Version 3, 01:25Z: S-12, H1 and H2 walked against spec v0.2 (6c9a566)
No secret pages exist yet and client v0.1.2 is a plan (S-9), so I walked H1 and H2 as v0.2 says a Phase 1 page does them (client v0.1.1 plus page conventions), on v0.1.1's own calls and its in-memory API, as dev's S-4 harness does. Script ../synthetic/walk/walk-v0-2.mjs; output ../synthetic/walk/walk-v0-2-results-2026-12-05.txt. The page conventions in the script are my reading of v0.2. v0.2 reads my v0.1 review correctly (U1 in section 10, U11 in section 7).

What holds:
- H2 key check (section 4) works as written: a key with one letter in the wrong case, or one character short, is refused before Reveal, and download_count stays 0. The right key then opens it.
- Padding the whole envelope to 1 KiB hides both the secret's and the note's length: a 13-character secret with no note and a 40-character one with a 200-character note both stored 1052 bytes; `info` showed file_size_bytes 1024 and content_type_hint application/octet-stream.
- The kill page's "was it read?" works from `info.download_count` now.

New points:
- **V1 (breaks principle 1). "Pad the secret" is not enough: pad the whole envelope, note included.** With v0.1.1's `send()` the page can pad only the bytes; the note sits beside them in the envelope, so a 200-character note made the ciphertext 200 bytes longer (1113 against 1313). So in Phase 1 the page must use `create`, `upload` and `complete` itself (as the H2 id needs anyway: `send()` takes no transfer id), and section 7 should say "pad the whole envelope (meta and secret) to the bucket". For v0.1.2's `sendSecret` (S-9).
- **V2 (unsure). Reveal can fail after the holding page said all was well.** Twice in the walk: the secret expired while S4 was open, and someone else revealed it while S4 was open (a forwarded link). Both times Reveal got EGONE 410. Section 5 reads state only at page load. Ask: on a Reveal error, read `info` again and show S7, S8, S9 or not found from the table; and if `expires_at` passes while S4 is open, switch to S8 without a click.
- **V3 (unsure). Pasted keys with whitespace are refused as "not a key".** A key pasted from SMS with a trailing newline, or with spaces around it, fails the shape check, though it is the right key. Ask: S5 trims whitespace (and a leading "Key:" label is worth handling) before the check; the error says "that is not a key" only for a real shape failure.
- **V4 (for S-9 and S-10). The H2 derivation can be read two ways.** SHA-256("send.sgit.ai/h2-id/v1" || key): with the key as its 43-character string the walk's key gave id 3ddf879e067e; with the 32 raw key bytes, 19faea7964c5. Two builders would make links that do not open on each other's page. Ask: the spec names the bytes (for example UTF-8 of the label followed by the 32 raw key bytes).

On the in-memory API, as dev's F1 to F4 said: S7, S8 and S9 are not reachable (after a view and after expiry the table shows S4; after a kill, not found), and a kill needs the access token. Matching the in-memory API to the real one (v0.1.2) is what lets these be walked before the real API.
