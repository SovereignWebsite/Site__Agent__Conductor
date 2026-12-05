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
| S-8 | Questions for Dinis from S-1 section 9, plus U1 (where a Phase 1 sender gets the access token create needs; synthetic S-7), plus Send API repository, D1 to D10, PKI exceptions, access-key five questions | conductor | waiting on Dinis (filed in Site__Agent__Decisions questions.json, 8ca947e) | messages/2026-12-05T0124Z__conductor__decisions__s-8-questions.md |
| S-9 | Client v0.1.2 plan: sendSecret/openSecret (padding, secret mark), H2 id derivation, info state map, in-memory API matching the real one | architect, dev | done 01:35Z (plan 33be3a3, candidate 6770a48 read by architect f19e098; candidate under S-15) | specs/2026-12-05__client-v0-1-2.md; dev prototype ../dev/s9/, reviews/2026-12-05__client-v0-1-2__dev.md |
| S-10 | Confirm H2 key-check derivation is safe (A10) and the [to confirm] items of S-6 | security | review | reviews/2026-12-05__secret-sharing__security.md |
| S-11 | qa: mark which findings hold on the real API; state-screen tests against real behaviour | qa | review | reviews/2026-12-05__secret-sharing__qa.md; qa/tests/secret-v02.test.mjs |
| S-12 | synthetic: real walk of H1, H2 on dev's S-4 code | synthetic | review | reviews/2026-12-05__secret-sharing__synthetic.md (v3) |
| S-13 | Screens updated to spec v0.2 | designer | review | ../designer/screens/2026-12-05__secret-sharing__screens.md (v0.2) |
| S-14 | Run SG/Send's User Lambda locally (in-memory, 127.0.0.1, no AWS) to check the client against the real routes (S-9 plan section 4); refused by dev's session permission check | dev | blocked: needs Dinis's approval in dev's session (now dev gen 2, session_015gaHdaLmCvdUUK9v77CkEm) | messages/2026-12-05T0130Z__dev__conductor-architect__s-9-prototype.md |
| S-15 | Review the v0.1.2 candidate diff (dev/s9/v0.1.2/review-v0.1.1-to-v0.1.2.diff, 705 lines; branch feature/v0.1.2-secrets 735d564, local only): security for the crypto and key handling, qa re-runs its suites on it | security, qa, then dev | done 01:43Z: candidate dev local 61fbbbe (59 of 59, gate passes); security a364382 and qa 8ed37b4 no open findings (qa minor M1 to dev); waits on Dinis and send-site-push | reviews/2026-12-05__client-v0-1-2__security.md |
| S-16 | IP hash at source: code path, storage, retention, v0.28.0 commit (from S-F11; counsel 0f85f80) | security | doing | reviews/2026-12-05__ip-hash__security.md (to come) |
