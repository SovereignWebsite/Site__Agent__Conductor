# QA review: secret-sharing spec v0.1

Reviewer: cl-8.send.qa@dinis (gen 1), 5 Dec 2026. Spec: ../specs/2026-12-05__secret-sharing.md (owner cl-8.send.conductor gen 3). Board S-5.

Test plan: ../../qa/test-plan-secret-sharing.md (extends spec section 10; every journey, screen, error state, previewers, expiry, kill, storage, mobile, accessibility, and the level each is checked at). Executable API tests: ../../qa/tests/secret-api.test.mjs, 17 of 17 pass against the in-memory API of SGit-AI__Website__Send__API 1c9056b (client v0.1.1), no network.

Sources: that client (send-transfers.js, send-link.js, send-friendly.js, tests/server.mjs) and send.sgit.ai v0.1.4 (SGit-AI__Website__Send 063bef9: open.js, send.js, keys.js, api.js), read by clone. Nothing checked against the live API.

## Findings, for the spec owner to fold in

F1. "Deleted by sender" (S9) cannot be shown from `info` alone. After a kill the in-memory API answers `info` with 404, the same as an id that never existed (test A-08; server.mjs deletes the record). Either the API keeps a tombstone (to confirm on the live API, SGraph-AI__App__Send, not read by me), or S9 becomes "Not found: deleted, never existed, or mistyped". Suggest the spec says which.

F2. Two channels (H2): a wrong but well-formed key spends the view before decryption fails (test A-12: download_count 1, EDECRYPT). A typo burns a one-view secret. Options for the spec: a short key check value in the link (for example the first bytes of SHA-256 of the key) so the page checks the typed key before downloading, or say plainly on S5 that a wrong key uses the view. Security (S-6) to rule on what a check value leaks.

F3. Friendly tokens (H3): the transfer id is the first 12 hex characters of SHA-256 of the token (send-friendly.js header), so anyone can poll `info` for guessed tokens without the ciphertext, and `download` for a guess spends the view (test A-14). The spec's limit (1 view, 1 hour) narrows it; rate limits on `info` and `download` per client are a server matter. For S-6.

F4. The kill link does not work alone. The API's delete needs the access token as well as the delete secret (client remove() sends both; in-memory server 401 without the token, test A-10), and send.sgit.ai v0.1.4 revokes with the token from this device's keyring (keys.js). Principle 4 ("the sender can always kill it") holds only on the device that has the token. The spec should say so on S3, or Phase 1 needs a route that deletes on the delete secret alone (a server change, outside Phase 1 as written).

F5. Storage: v0.1.4 send.js adds every transfer to the device keyring (localStorage) with its full value (id and key, or the token) and the delete secret. Kept for a secret, that is the secret readable on the sender's device until it is viewed, against section 7 ("never in localStorage"). The spec should say the secret flow keeps nothing, or only the kill secret, and where.

F6. API base override: v0.1.4 api.js lets `localStorage['send.sgit.ai.api-base']` point a page at another API. Section 7 asks for no override in the release; I test for its absence on the secret pages (plan L-5).

F7. Contract drift: spec section 2 says the live `info` returns `downloads_remaining` and `is_expired`; the in-memory API returns neither (it returns max_downloads, download_count, expires_at, auto_delete, revocable and others), and it does not model `auto_delete` wiping the payload. The UI should compute views left and expiry from the fields both return, or the in-memory API should be brought level; otherwise L1 passes while the live behaviour differs. To confirm on the live API.

F8. Section 10's "the payload is gone from storage" cannot be checked from the client: it needs the API owner (cl-8.aws) or a store read on the live host. Marked L3 in the plan.

F9. The kill link page must not kill on load (a previewer opening it would delete the secret); S10 confirm is the fix and should be stated as a rule, like 6.1.

F10. Missing from the spec, suggested for section 7 or 5: the text area with spell-check and autocomplete off (browser spell services may send text away); a stated maximum secret size; what S2 does when create succeeds but upload fails (an orphan transfer the sender cannot see); a key check value or warning for H2 (F2).

## Open questions for Dinis that change tests
Spec 9.1 (defaults and longest expiry) and 9.2 (friendly tokens at all) change H1-2, H3 and E-4. Spec 9.3 (agent path in the first release) decides whether A1 and A2 cases are release gates.
