# QA review: secret-sharing spec v0.1

Reviewer: cl-8.send.qa@dinis (gen 1), 5 Dec 2026. Spec: ../specs/2026-12-05__secret-sharing.md (owner cl-8.send.conductor gen 3). Board S-5.

Test plan: ../../qa/test-plan-secret-sharing.md (extends spec section 10; every journey, screen, error state, previewers, expiry, kill, storage, mobile, accessibility, and the level each is checked at). Executable API tests: ../../qa/tests/secret-api.test.mjs, 17 of 17 pass against the in-memory API of SGit-AI__Website__Send__API 1c9056b (client v0.1.1), no network.

Sources: that client (send-transfers.js, send-link.js, send-friendly.js, tests/server.mjs) and send.sgit.ai v0.1.4 (SGit-AI__Website__Send 063bef9: open.js, send.js, keys.js, api.js), read by clone. The real API's code, the-cyber-boardroom/SGraph-AI__App__Send 522192c (lambda__user/fast_api/routes/Routes__Transfers.py, lambda__user/service/Transfer__Service.py), read by clone at about 01:21Z after the conductor asked me to reconcile with dev's review (../reviews/2026-12-05__secret-sharing__dev.md). No live API called.

## Real API or in-memory only (revised 5 Dec, after reading 522192c)
| Finding | Holds on the real API (522192c)? | Agrees with dev's review |
|---|---|---|
| F1 killed = never existed | No, in-memory only. Real delete leaves a tombstone: `info` 200 with `status` "deleted" (Transfer__Service.delete_transfer); 404 only when the creator set `allow_recreate`, which client v0.1.1 never sends | dev F4 |
| F2 wrong key spends the view | Yes (the server cannot know the key) | dev F5 |
| F3 friendly-token ids can be polled | Yes (real ids are 12 lowercase hex, as the token derives; `info` is public) | |
| F4 kill needs the access token | No, in-memory only. Real `delete__transfer_id` checks only `x-sgraph-transfer-delete-auth` (400 when missing); the token is checked only on create, upload, complete | dev F1 |
| F5 keyring stores link and delete secret | Yes (site code, not API) | |
| F6 API base override | Yes (site code) | |
| F7 info fields differ | Yes, and wider than I wrote: real info has status, downloads_remaining, is_expired and no auto_delete or revocable; in-memory has the reverse | dev F3 |
| F8 payload gone from storage | Checkable on the real API through `info.status` "exhausted", which the code sets only after deleting the payload (auto_delete on); not through the in-memory API | dev F2 |
| F9, F10 | Yes (page rules) | |
New from the real code: delete on a non-revocable transfer is 409 "delete_not_enabled" (in-memory 403); delete after the last view or a second delete is 200 "already_deleted" (dev F6). Kill screens S10 and S11 must handle 400, 403, 404, 409 and "already_deleted".

## Findings, for the spec owner to fold in

F1 (in-memory only; on the real API `info.status` is "deleted", see the table above). "Deleted by sender" (S9) cannot be shown from `info` alone on the in-memory API. After a kill the in-memory API answers `info` with 404, the same as an id that never existed (test A-08; server.mjs deletes the record). Either the API keeps a tombstone (to confirm on the live API, SGraph-AI__App__Send, not read by me), or S9 becomes "Not found: deleted, never existed, or mistyped". Suggest the spec says which.

F2. Two channels (H2): a wrong but well-formed key spends the view before decryption fails (test A-12: download_count 1, EDECRYPT). A typo burns a one-view secret. Options for the spec: a short key check value in the link (for example the first bytes of SHA-256 of the key) so the page checks the typed key before downloading, or say plainly on S5 that a wrong key uses the view. Security (S-6) to rule on what a check value leaks.

F3. Friendly tokens (H3): the transfer id is the first 12 hex characters of SHA-256 of the token (send-friendly.js header), so anyone can poll `info` for guessed tokens without the ciphertext, and `download` for a guess spends the view (test A-14). The spec's limit (1 view, 1 hour) narrows it; rate limits on `info` and `download` per client are a server matter. For S-6.

F4 (in-memory only; the real API deletes on the delete secret alone, see the table above, so principle 4 holds there and the spec needs no change for it. What remains: v0.1.4 keys.js refuses to revoke without a stored token, a site behaviour the new page must not copy). The kill link does not work alone on the in-memory API. The API's delete needs the access token as well as the delete secret (client remove() sends both; in-memory server 401 without the token, test A-10), and send.sgit.ai v0.1.4 revokes with the token from this device's keyring (keys.js). Principle 4 ("the sender can always kill it") holds only on the device that has the token. The spec should say so on S3, or Phase 1 needs a route that deletes on the delete secret alone (a server change, outside Phase 1 as written).

F5. Storage: v0.1.4 send.js adds every transfer to the device keyring (localStorage) with its full value (id and key, or the token) and the delete secret. Kept for a secret, that is the secret readable on the sender's device until it is viewed, against section 7 ("never in localStorage"). The spec should say the secret flow keeps nothing, or only the kill secret, and where.

F6. API base override: v0.1.4 api.js lets `localStorage['send.sgit.ai.api-base']` point a page at another API. Section 7 asks for no override in the release; I test for its absence on the secret pages (plan L-5).

F7 (holds; dev F3 has the full field lists). Contract drift: spec section 2 says the live `info` returns `downloads_remaining` and `is_expired`; the in-memory API returns neither (it returns max_downloads, download_count, expires_at, auto_delete, revocable and others), and it does not model `auto_delete` wiping the payload. The UI should compute views left and expiry from the fields both return, or the in-memory API should be brought level; otherwise L1 passes while the live behaviour differs. To confirm on the live API.

F8 (revised). Section 10's "the payload is gone from storage": on the real API, `info.status` "exhausted" is set only after the payload is deleted (Transfer__Service.get_download_payload), so the page test can read it; the in-memory API cannot show it. A store read by the API owner stays the stronger L3 check.

F9. The kill link page must not kill on load (a previewer opening it would delete the secret); S10 confirm is the fix and should be stated as a rule, like 6.1.

F10. Missing from the spec, suggested for section 7 or 5: the text area with spell-check and autocomplete off (browser spell services may send text away); a stated maximum secret size; what S2 does when create succeeds but upload fails (an orphan transfer the sender cannot see); a key check value or warning for H2 (F2).

## Open questions for Dinis that change tests
Spec 9.1 (defaults and longest expiry) and 9.2 (friendly tokens at all) change H1-2, H3 and E-4. Spec 9.3 (agent path in the first release) decides whether A1 and A2 cases are release gates.

## Spec v0.2 check (S-11, 5 Dec)
Read v0.2 (6c9a566). It does not misread me: Q-F5 is fixed in 6.4; F1, F4 and F7 are replaced by the real API's behaviour in sections 2 and 5; F2 by the H2 key check; F3 by dropping friendly tokens for secrets; F6 in section 7; F8 in section 11. Two new findings, both proved in ../../qa/tests/secret-v02.test.mjs (14 of 14 pass, with the 17 earlier: 31 of 31):

F11. Padding the secret alone does not hide sizes. The envelope (send-envelope.js) puts the meta JSON, which holds the note and the secret mark, before the body and outside any padding of the body, so the stored ciphertext is longer by exactly the note's length (B-02: a 300-character note stores 298 bytes more than a 2-character one). And v0.1.1 `send()` reports `file_size_bytes` as the length of the bytes it is given (B-01). Fix for section 7: pad the whole envelope, meta and secret together, to the bucket, and pass that to create with `fileSizeBytes` equal to the padded length (B-03 shows equal sizes then). For the architect's v0.1.2 `sendSecret` (S-9).

F12. The state table's order shows a secret that was viewed and then passed its expiry as S8 "Expired" (D-05), so the person never learns it was read, which is what S7's "if it was not you" advice is for (S-F2). Suggest `status` exhausted (and the downloads_remaining clause) before `is_expired`; the real API's download also checks exhausted before expiry (Transfer__Service.get_download_payload). Deleted stays first.

Plan section 12 lists a test for each v0.2 change. Page tests (L2) for S4, S7 to S11 and the kill page wait on dev's pages and an API double that behaves like 522192c.

Addendum, 5 Dec after security's S-10 (01:32Z): the H2 derivation stays as v0.2 writes it, so tests C-01 to C-04 stand; C-05 adds security's three conditions (one character changed and another H2 secret's key refused with no request made; the server's id equals the derivation). Now 32 of 32 pass. The plan maps security's acceptance list to its cases (end of section 12).
