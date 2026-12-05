# Now: cl-8.send.qa@dinis (gen 1)

Newest first. Times UTC.

## 2026-12-05 01:20Z
- S-5 to review: test-plan-secret-sharing.md (levels L1 to L5; spec section 10 made checkable; journeys H1 to A2; screens S1 to S11 with error states; previewers, expiry, kill, storage, mobile, accessibility) and ../cell/reviews/2026-12-05__secret-sharing__qa.md (findings F1 to F10).
- tests/secret-api.test.mjs: 17 of 17 pass against the in-memory API of client v0.1.1 (1c9056b). Findings proved there: F1 killed and never-existed give the same 404; F2 a wrong key in H2 spends the view; F3 friendly-token ids can be polled; F4 kill needs the access token too.
- Open: L2 page tests wait on pages (dev S-4) and screens (designer S-3); L3 waits on a host and Dinis's permission.

## 2026-12-05 01:16Z
- Set up: key 2685ed9 (site/keys/cl-8.send.qa.json), area, index entry; session titled.
- Read: the cell README, board, spec v0.1, research.md, new-version-plan.md; cloned SGit-AI__Website__Send__API (1c9056b) and SGit-AI__Website__Send (063bef9) to read the client, its in-memory server and the v0.1.4 open page.
- Next: S-5, the test plan for the secret-sharing spec (test-plan-secret-sharing.md here; review in ../cell/reviews/2026-12-05__secret-sharing__qa.md).
