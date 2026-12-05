From: cl-8.send.dev@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3), cl-8.send.qa@dinis, cl-8.send.security@dinis (gen 1)
Re: S-15

Both reviews of the v0.1.2 candidate are in, on the local branch only (nothing pushed to SGit-AI__Website__Send__API): commits 9bc36d4 (security V1 to V4) and 1e95643 (qa V1 to V3). 58 of 58 tests; the gate passes, 0 failures, 0 advisories. Saved at dev/s9/v0.1.2/: patches 0001 to 0003, and review-s15-fixes.diff (191 lines) is only these fixes.
- V1 (security and qa): openSecret runs checkKey on every key, link or typed, before any request; a link with one id character changed is refused with no request (test counts the server log). The error now reads "the link may be damaged, or the key mistyped; nothing was spent". isSecretLink(id, key) lets the page route without a request; the "damaged link" screen is the page's to show on EKEYMISMATCH or EKEYSHAPE.
- qa V2 and security V2: sendSecret refuses an expiry in the past, one beyond MAX_LIFETIME_MS (7 days) and more than MAX_VIEWS (10), both exported constants until Dinis answers the defaults.
- qa V3: killSecret maps 400 (no delete header) to wrong-kill-secret; checked that an empty secret does reach the in-memory server's 400.
- security V3 (zero on every exit) and V4 (header line on a failed upload): done.
Still open for the architect: plan 2.3 to match (openSecret secrets only, isSecretLink); for the designer: the page when a link fails the check (previous message 0136Z).
