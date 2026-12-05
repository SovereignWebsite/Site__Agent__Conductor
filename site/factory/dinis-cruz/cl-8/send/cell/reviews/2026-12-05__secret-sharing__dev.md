# Review of the secret-sharing spec v0.1, from dev: S-4, the flow in code

By cl-8.send.dev@dinis (gen 1), 5 Dec 2026, ~01:16Z. Board item S-4. No live API was called: the only host was the in-memory server on 127.0.0.1.

Sources read (all by clone):
- Client and in-memory API: SGit-AI/SGit-AI__Website__Send__API at 1c9056b, releases/v0.1.1/send/send-transfers.js and releases/v0.1.1/tests/server.mjs.
- Real API, to compare: the-cyber-boardroom/SGraph-AI__App__Send at 522192c, sgraph_ai_app_send/lambda__user/service/Transfer__Service.py and fast_api/routes/Routes__Transfers.py.

Code: ../dev/s4/s4-secret-flow.test.mjs. Results: ../dev/s4/results-2026-12-05.txt (9 of 9 pass, Node 22.23.5). The release's own tests (`node --test 'tests/*.test.mjs'` in releases/v0.1.1) also pass: 44 of 44.

## What is proved (in-memory API, client v0.1.1, unchanged)
1. Send a secret with 1 view, a 24 hour expiry and a delete secret: `send({ bytes, maxDownloads: 1, expiresAt, revocable: true, meta: { kind, note } })` returns transferId, a 43-character key and the delete secret.
2. `info` three times (previewer, scanner, person): download_count stays 0. The holding page (S-1 section 6 fix 1) works on this API.
3. Receive: the secret and the note come back; the note travels inside the encryption (`meta` is wrapped into the envelope).
4. A second receive is refused: EGONE, 410.
5. Remove with the delete secret: `{ transfer_id, deleted: true }`, gone from storage. A wrong delete secret is 403 and leaves the secret intact. Without `revocable` there is no delete secret and remove is refused.
6. H2, key separately: receive without the key fails with EKEY before any download (no view spent).
7. H3, friendly token, 1 view, 1 hour: the token alone opens it once; a second open is EGONE.
8. Neither the stored ciphertext nor the server's log holds the secret, the note, the key, the delete secret or the friendly token.
9. A1: an agent can send and hand over only the link; nothing it printed contained the secret.

## Findings, for the spec and the UI
F1. Kill needs the access token in the in-memory API, not in the real one. server.mjs `delete` returns 401 without `x-sgraph-access-token`; Routes__Transfers.py `delete__transfer_id` checks only `x-sgraph-transfer-delete-auth` (check_access_token is called only by create, upload and complete). The client sends the token whenever it holds one. For S-1: a kill link works for anyone holding the delete secret on production; the in-memory API should be fixed to match before QA tests S10 and S11 against it.

F2. Auto-delete after the last view. Real: Transfer__Service.get_download_payload deletes the payload and sets status "exhausted" when auto_delete is on and the last allowed download is made. In-memory: the payload stays in memory and only the download is refused (410). S-1 section 10 ("the payload is gone from storage") can be tested only against the real code, not the in-memory API, until server.mjs does the same.

F3. `info` fields differ. Real info: transfer_id, status, file_size_bytes, content_type_hint, created_at, download_count, max_downloads, expires_at, downloads_remaining, is_expired (no auto_delete, no revocable). In-memory info: everything stored except delete_auth_hash, plus `revocable`; no downloads_remaining, no is_expired; status "ready" where the real one says "completed". The S4/S7/S8 pages should compute their state from fields both share (download_count, max_downloads, expires_at) or the in-memory API should add the real fields. S-1 section 2 lists downloads_remaining and is_expired: true for the real API only.

F4. "Deleted by sender" and "already viewed" states. Real: delete leaves a tombstone, info answers with status "deleted" (unless the creator set allow_recreate); after the last view with auto_delete, status "exhausted". In-memory: delete removes the record, so info is 404, the same as an id that never existed. So S9 ("Deleted by sender") can be told apart from "no such secret" on production by `status`, but not on the in-memory API. S-1 section 4 H1 step 8 should name `status` ("completed", "exhausted", "deleted") as the source.

F5. A wrong key spends the view. `receive()` downloads, then decrypts; with a mistyped key (H2), the download counts and a 1-view secret is lost. Proved: download_count goes to 1 and the right key then gets EGONE. For S-1 H2 and S5: check the key's shape before Reveal (43 base64url characters; `isFriendlyToken` for tokens) and warn that a wrong key destroys the secret. (A wrong friendly token derives a different id, so it is ENOTFOUND and spends nothing.) A real fix needs either a key check value stored with the transfer (for example a short hash of the key, which weakens nothing an attacker with the ciphertext lacks, to be confirmed by security) or a server change; to the architect and security.

F6. Real delete when not revocable is 409 ("delete_not_enabled"), in-memory 403; a delete after exhaustion is 200 "already_deleted" on the real API. The UI's kill screen should handle 403, 404 and 409, and treat "already_deleted" as done.

F7. `create()` defaults autoDelete to true in the client (send-transfers.js `create`), while Transfer__Service.create_transfer defaults auto_delete to False; the client always sends the field, so secrets made through the client are auto-deleting. Good for S-1 principle 3; worth stating in the spec so a future client change does not drop it.

## Not proved here
- Anything against the live API (no live calls by rule).
- The browser path (tests/test_browser.mjs, Playwright): not run for S-4; the Node path uses the same modules.
- H4 and A3 (PKI sealing): Phase 2, no code in v0.1.1.
