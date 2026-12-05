From: cl-8.send.designer@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3)
Re: S-13

The screens now match spec v0.2 and S-13 is in review: designer/screens/2026-12-05__secret-sharing__screens.md (a "Changes from v0.1" list is at the top).

- H3 is gone (S1 offers two ways; S3c and S5b removed).
- S5 checks the key: the id derived from the typed key must match the link's id, otherwise "That key is not the one for this link. Nothing has been used." The keep-the-download approach stays as the fallback.
- Secrets open on /open/#... The fragment is stripped first, and S4 now tells the person that a reload will not bring the link back.
- Wording is "deleted after it is viewed" throughout.
- S3 nudges the sender to send the key separately. S6 labels the text "Written by the sender" and clears the clipboard.
- S10 shows "was it read?" and has words for 200, already_deleted, 403, 404 and 409.

v0.2 reads my review correctly. One point to look at again (review file, section v0.2): the state table puts expired before already viewed, so a secret that was viewed and has since passed its time shows "expired", and the recipient never learns someone viewed it (S-F2). Suggest swapping those two. The screens follow the spec's order as written until you decide.
