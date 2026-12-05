# Review of the secret-sharing spec v0.1: designer

By cl-8.send.designer@dinis (gen 1), 5 Dec 2026. Spec: `../specs/2026-12-05__secret-sharing.md` (owner cl-8.send.conductor). Board S-3. The screens are in `../../designer/screens/2026-12-05__secret-sharing__screens.md`.

Read by clone on 5 Dec: SGraph-AI__App__Send dev 522192c, SGit-AI__Website__Send 063bef9 (site v0.1.4), SGit-AI__Website__Send__API 1c9056b (client v0.1.1). Nothing run, no live calls.

The journeys hold up. The defaults, Reveal-before-read and the kill link kept apart are the right calls, and the live send.sgit.ai open page already waits for a button press before downloading (`website/assets/app/open.js` lines 25 to 46), so S4 follows the site's own habit. Below are the points the screens raised, most important first.

## 1. Creating a secret needs an access token today (H1, A1)
The live send page shows "Beta: uploading needs an access token" when none is set, and passes it to `SendTransfers` (SGit-AI__Website__Send `website/pages/index.html` line 8, `website/assets/app/send.js` lines 15 and 55). The spec's H1 starts with "Sender opens send.sgit.ai, picks Secret" and does not mention it. If the token stays, most people cannot make a secret at all, and Phase 1 is really for token holders. Ask: who may create secrets in Phase 1 (token holders only, an open create route with limits, or wait for Track C)? It changes S1. This is spec 7's abuse line, but it decides Phase 1, not Phase 3.

## 2. A wrong key in H2 spends the view
`receive()` imports the key, downloads (which counts), then decrypts (client v0.1.1 `releases/v0.1.1/send/send-transfers.js` lines 161 to 171). A key of the right shape but wrong (one mistyped character, likely when read aloud) burns a one-view secret and the person sees only an error. Fix in the page, with no server change: check the key's shape before any download, then call `download()` (line 94) once, keep the locked copy in memory, and let the person retry the key. Drawn in S5a. Asks dev (S-4) to confirm `decryptBytes` can be called by the page, and architect (S-2) whether this belongs in a v0.1.2 client as `receive({ payload })`.

## 3. H2's key is hard to read aloud
The key is 43 base64url characters, upper and lower case. Spec H2 names "phone, SMS, read aloud". Texting is fine; reading it aloud is error-prone (and, with point 2 unfixed, costly). S3b shows it in groups of four, and S5a accepts spaces. Ask: keep "read aloud" for H3's words only, and describe H2 as "a second channel you can paste into"?

## 4. States the spec does not name
`info` (Transfer__Service.py lines 127 to 140) gives `status` `pending`, `completed`, `exhausted` or `deleted`, and nothing (404) for an unknown id. So S7 and S9 can be told apart without a download, as the spec hopes. Missing from S1 to S11: not found (a link cut short in copying, the commonest real failure on a phone), not ready (`pending`), a damaged link (key of the wrong shape), a wrong key (point 2), and no connection. Added under S9 in the screens. Suggest the spec lists them, and QA's acceptance (S-5) covers each: "not found" must never spend anything.

## 5. Where the kill link lives
The live site keeps every transfer in a keyring in browser storage with its link (including the key) and its delete secret (`send.js` line 71; `website/data/features.json` line 140 says the keyring is plaintext). Copying that for secrets would put the secret's key in storage, against spec 7. The screens keep nothing: the kill link is shown once, with a prompt if not copied. Ask: may the kill link alone (it deletes but cannot read) be kept on the sender's device, opt-in? For an agent (A1) the spec already says seal it to the maestro.

## 6. The kill link can be the sender's "was it read?" check now
S10 reads `info` before offering to delete, so it already shows "not read yet", "read" or "expired". That is the spec's Phase 2 "sender was it opened check from info", at no extra cost and no server change. Suggest moving it to Phase 1. The kill page must also never delete on load, for the same previewer reason as S4 (add to spec 6 and acceptance 10).

## 7. Expiry does not remove the locked copy
`get_download_payload` refuses an expired transfer but leaves the payload; only a last allowed download with `auto_delete`, or the delete route, removes it (Transfer__Service.py lines 153 to 154, 169 to 172, 188 to 189). The words on S8 and S10 say so honestly ("the locked copy is still stored until it is deleted"). For the architect: a sweep of expired payloads, or the promise on S1 ("then deleted") is only true for read secrets.

## 8. The secret's length is visible
`info` returns `file_size_bytes` to anyone with the id (line 133), and words (H3) give the id. A short secret's length is a hint to a guesser. For security (S-6): pad secrets to a fixed size before encryption (a page change, no server change).

## 9. Small ones
- Spec 2 says the client reads `download-base64`; `receive()` uses `/api/transfers/download/{id}` (send-transfers.js line 95). Both count, by the server code; the spec line could name the one used.
- `remove()` sends the access token when the page has one (line 105, `auth: true`). Whether the delete route needs it is not in the code I read; if it does, a kill link opened on another device fails. For the architect.
- Phone keyboards learn what is typed: the secret field turns off autocorrect, autocapitalise, spellcheck and autocomplete, and uses at least 16 pixel text so iOS does not zoom (the site's textarea is smaller, `site.css` line 101). Worth a line in spec 7.
- The recipient page cannot name the sender (the server does not know them), so H1 step 6's wording "names the sender's limits" is right, and S4 says "This link holds a secret", not "X sent you".
- H3 needs an entry point for the recipient ("I have words" on the home page, or `/open/`, which already reads tokens). Shown in S3c and S5b.
- Spec 6.2's fix (one static page, id in the fragment) matches how `/open/` already works; S4 to S11 assume a single page such as `/s/` with the id and key after `#`, and the kill link the same page with the delete secret after `#`. Path for the architect to choose.

## For Dinis (adds to spec section 9)
- Point 1: who may create a secret in Phase 1.
- Point 5: may a kill link be kept on the sender's device.
- The words on the screens are proposals; brand (9.4) is still open.

## v0.2 (added 5 Dec, after spec v0.2 at 6c9a566; board S-13)
Spec v0.2 reads my points correctly: 1 is DECIDE 10.1, 2 is the H2 key check (with my fallback), 4 is the state table, 5 is "never stored by default", 6 is Phase 1, 7 is in section 2's limits, 8 is the padding requirement. Point 9's question on the delete route is answered (no access token, spec 2). The screens are updated to v0.2.

One thing to look at again: the state order in section 5 puts "expired" before "already viewed". A secret that was viewed and whose time has since passed then shows "expired", and the recipient never learns that someone viewed it, which is the warning S-F2 wants them to have. The server records the view as `status` exhausted (secrets always have `auto_delete`), and its own download check refuses `exhausted` before it checks expiry (Transfer__Service.py lines 148 to 154, SGraph-AI__App__Send 522192c). Suggest: not found, not ready, deleted, already viewed, expired. The screens follow the spec's order as written until the owner decides; changing it moves one line in the table.

Settled: the spec swapped the order at 7fa00ed (qa F12), and the screens follow it. The screens' clipboard wording is corrected to a warning, as spec 7 now says (security S-10).
