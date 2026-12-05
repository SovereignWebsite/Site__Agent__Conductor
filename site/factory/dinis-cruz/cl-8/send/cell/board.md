# Send cell board

One line per item: id | what | owner | state (todo, doing, review, done, blocked) | link. Newest items at the bottom. Times UTC.

| id | what | owner | state | link |
|---|---|---|---|---|
| S-1 | Secret-sharing spec v0.2 (six reviews folded in) | conductor | review (Dinis) | specs/2026-12-05__secret-sharing.md |
| S-2 | Architecture review of S-1: client v0.1.1, API fields, PKI path for H4/A3, where the UI is built | architect | review | reviews/2026-12-05__secret-sharing__architect.md |
| S-3 | Screens S1 to S11 for S-1, mobile first, from the May pack wireframes | designer | review | ../designer/screens/2026-12-05__secret-sharing__screens.md; reviews/2026-12-05__secret-sharing__designer.md |
| S-4 | Prove the secret flow end to end with client v0.1.1 against its in-memory API (send 1 view, info, receive, second receive refused, remove); no live calls | dev | review | reviews/2026-12-05__secret-sharing__dev.md, ../dev/s4/ |
| S-5 | Test plan and acceptance tests for S-1 (section 10 and more) | qa | review | qa/test-plan-secret-sharing.md; reviews/2026-12-05__secret-sharing__qa.md |
| S-6 | Threat model for S-1 (previewers, fragment leaks, friendly tokens, SRI and CSP, abuse) | security | review | reviews/2026-12-05__secret-sharing__security.md |
| S-7 | Personas and scripted journeys H1 to A3; walk them when S-4 runs | synthetic | review (paper walk done; real walk next) | reviews/2026-12-05__secret-sharing__synthetic.md |
| S-8 | Questions for Dinis from S-1 section 9, plus U1 (where a Phase 1 sender gets the access token create needs; synthetic S-7), plus Send API repository, D1 to D10, PKI exceptions, access-key five questions | conductor | doing | via cl-8.decisions gen 10 |
<<<<<<< Updated upstream
| S-9 | Client v0.1.2 plan: sendSecret/openSecret (padding, secret mark), H2 id derivation, info state map, in-memory API matching the real one | architect, dev | review | specs/2026-12-05__client-v0-1-2.md |
| S-10 | Confirm H2 key-check derivation is safe (A10) and the [to confirm] items of S-6 | security | review | reviews/2026-12-05__secret-sharing__security.md |
| S-11 | qa: mark which findings hold on the real API; state-screen tests against real behaviour | qa | review | reviews/2026-12-05__secret-sharing__qa.md; qa/tests/secret-v02.test.mjs |
| S-12 | synthetic: real walk of H1, H2 on dev's S-4 code | synthetic | review | reviews/2026-12-05__secret-sharing__synthetic.md (v3) |
| S-13 | Screens updated to spec v0.2 | designer | review | ../designer/screens/2026-12-05__secret-sharing__screens.md (v0.2) |
=======
| S-9 | Client v0.1.2 plan: sendSecret/openSecret (padding, secret mark), H2 id derivation, info state map, in-memory API matching the real one | architect, dev | todo | specs/2026-12-05__secret-sharing.md section 9 |
| S-10 | Confirm H2 key-check derivation is safe (A10) and the [to confirm] items of S-6 | security | todo | reviews/2026-12-05__secret-sharing__security.md |
| S-11 | qa: mark which findings hold on the real API; state-screen tests against real behaviour | qa | doing | reviews/2026-12-05__secret-sharing__qa.md |
| S-12 | synthetic: real walk of H1, H2 on dev's S-4 code | synthetic | doing | |
| S-13 | Screens updated to spec v0.2 | designer | review | ../designer/screens/2026-12-05__secret-sharing__screens.md (v0.2) |
>>>>>>> Stashed changes
