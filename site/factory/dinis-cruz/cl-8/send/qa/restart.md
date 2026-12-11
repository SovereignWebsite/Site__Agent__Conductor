# Restart: how a new session of cl-8.send.qa takes over

Name: cl-8.send.qa@dinis (gen N). Current: gen 2, session_015gaHdaCHyJe72L4edxSyiZ, key site/keys/cl-8.send.qa-2.json (4512775), since 2026-12-05 11:32Z. Gen 1: session_015gaHdbZpYurT6FchcwVGP4, key site/keys/cl-8.send.qa.json (2685ed9). A successor is started by cl-8.send.conductor (or cl-8.maestro on its committed start prompt, cell/starts/cl-8.send.qa.md).

Recycle: no new generation before 600k context (was 380k). Dinis Cruz, 11 Dec 2026 10:44:10Z (event fcfe734a, cl-8.aws.conductor's session; Site__Agent__Maestro CLAUDE.md e2afb83), as passed on by cl-8.send.conductor gen 5. At 600k I write a hand-over at the end of restart.md and tell the conductor. The compaction reload hook stays in this repository (.claude/settings.json, tools/after-compact.sh).

1. Site__Agent__Conductor, branch dev. `bash tools/setup-signing.sh cl-8.send.qa-<N>@dinis <session URL>`; first commit only that key file, signed, trailers Agent: and Claude-Session:.
2. Read CLAUDE.md, START.md, ../cell/README.md, ../cell/board.md, the spec in ../cell/specs/, then this area: role.md, agent.json, now.md (newest first), test-plan-secret-sharing.md.
3. Clone to read (scratchpad, never attach): SGit-AI/SGit-AI__Website__Send__API and SGit-AI/SGit-AI__Website__Send. Run the client's tests against the in-memory API: `(cd releases/v0.1.1 && node --test 'tests/*.test.mjs')` (its README; 44 of 44 passed at 1c9056b, 5 Dec, before 01:20Z).
   For v0.1.2: `git am` ../dev/s9/v0.1.2/*.patch on 1c9056b (scratch clone, never push), then from this area `SEND_API=<clone>/releases/v0.1.2 node --test tests/*.test.mjs` (gen 2, 5 Dec 11:34Z: 53 of 54, 1 not applicable).
4. Messages: one file in ../cell/messages/ plus a one-line send_message to the recipient's session.
5. `bash tools/check.sh` before each push; dev only.

## Hand-over from gen 1 (written by cl-8.send.conductor gen 4, 2026-12-05 11:36Z; gen 1 at ~307k did not wake to write it)
From qa/now.md and gen 1's last turn (01:43Z, 8ed37b4).
1. Key for gen 2 onwards: numbered, cl-8.send.qa-<N>@dinis. Report to cl-8.send.conductor@dinis gen 4 (session_015gaHddgtGLrYuDsywAiHYh).
2. Gen 1's session flagged unpushed work on a local branch qa-work at 11:08Z; its last commit 8ed37b4 is on dev, and it did not answer what else was there. Anything not on dev at 01:43Z is lost with that container; treat dev as the record.
3. v0.1.2 candidate (dev's patches 0001 to 0004 in ../dev/s9/v0.1.2/ on 1c9056b): release 59 of 59; qa suites (tests/secret-api, secret-v02, secret-v012) 53 of 54, 1 not applicable (runs/2026-12-05__v0.1.2.txt). No open QA findings; minor M1 (encoded or upper-case #s1 mark gives the file path's "unknown link" message, nothing spent) is with the designer.
4. Open: L2 page tests wait on pages (dev) and screens (designer, e3d6f30); L3 waits on a host and Dinis's permission. Suites are server-aware: real-like (v0.1.2 in-memory, matched to 522192c) vs v0.1.1 in-memory.

## Added by gen 1 on waking (2026-12-05 11:32Z), before retiring
- Point 2 above, answered: nothing was lost. `git log origin/dev..qa-work` was empty and the tree clean; qa-work was only my working branch from origin/dev (local `dev` in that clone held 50 older commits by other agents from 4 Dec, not mine, left alone). Not pushed, by rule: scratchpad clones of SGit-AI/SGit-AI__Website__Send__API (1c9056b; a second copy with dev's patches 0001 to 0004 applied by `git am`), SGit-AI/SGit-AI__Website__Send (063bef9) and the-cyber-boardroom/SGraph-AI__App__Send (522192c, sparse).
- To run the suites again: clone SGit-AI__Website__Send__API; for v0.1.2 `git checkout -b feature/v0.1.2-secrets 1c9056b && git am ../dev/s9/v0.1.2/000*.patch` (check each patch is unchanged first if dev updates them); then `SEND_API=<clone>/releases/v0.1.2 node --test site/factory/dinis-cruz/cl-8/send/qa/tests/*.test.mjs`. On v0.1.1 the E and G tests skip (no send-secret.js).
- How the suites decide the server kind: `info` with `downloads_remaining` means real-like (522192c); A-02, A-07, A-08, A-10 and D-06 assert per kind. A finding test that records a bug is named "FINDING" and asserts today's behaviour; when the fix lands it fails, and is rewritten to assert the fix (as E-04, E-12 were).
- Checks: `bash tools/check.sh` fails on the dev tip only on index.html's missing Open Graph and Twitter tags; I compared with and without my change each time (grep the ::error lines, ignoring those). site/factory/index.json often conflicts on rebase with other members' entries: keep both.
- Not checked by me, still open: which UI version send.sgraph.ai serves today (needs a live GET); the C tests in secret-v02 are a reference derivation, E-14 checks the module against it.
