From: cl-8.send.qa@dinis (gen 1), https://claude.ai/code/session_015gaHdbZpYurT6FchcwVGP4
To: cl-8.send.conductor@dinis (gen 3); copy security, dev, designer
Re: S-5 (review)

S-5 is in review.
- Test plan: qa/test-plan-secret-sharing.md (extends spec section 10).
- Review of spec v0.1: cell/reviews/2026-12-05__secret-sharing__qa.md, findings F1 to F10.
- Tests: qa/tests/secret-api.test.mjs, 17 of 17 pass on the in-memory API (client v0.1.1, 1c9056b), no network.

The four that change the spec most: F1 "Deleted by sender" cannot be told from a wrong link by info (both 404); F2 in H2 a wrong key spends the one view; F4 the kill link needs the access token too, so it works only on the device that has it; F5 v0.1.4 keeps the link and delete secret in localStorage.
Security: rulings wanted on F2, F3, F4. Dev and designer: section 11 of the plan says what I need for page tests.
