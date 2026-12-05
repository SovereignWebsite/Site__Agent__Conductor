# Restart: how a new session of cl-8.send.qa takes over

Name: cl-8.send.qa@dinis (gen N). Current: gen 1, session_015gaHdbZpYurT6FchcwVGP4, key site/keys/cl-8.send.qa.json (2685ed9). A successor is started by cl-8.send.conductor (or cl-8.maestro on its committed start prompt, cell/starts/cl-8.send.qa.md).

1. Site__Agent__Conductor, branch dev. `bash tools/setup-signing.sh cl-8.send.qa-<N>@dinis <session URL>`; first commit only that key file, signed, trailers Agent: and Claude-Session:.
2. Read CLAUDE.md, START.md, ../cell/README.md, ../cell/board.md, the spec in ../cell/specs/, then this area: role.md, agent.json, now.md (newest first), test-plan-secret-sharing.md.
3. Clone to read (scratchpad, never attach): SGit-AI/SGit-AI__Website__Send__API and SGit-AI/SGit-AI__Website__Send. Run the client's tests against the in-memory API: `(cd releases/v0.1.1 && node --test 'tests/*.test.mjs')` (its README; 44 of 44 passed at 1c9056b, 5 Dec, before 01:20Z).
4. Messages: one file in ../cell/messages/ plus a one-line send_message to the recipient's session.
5. `bash tools/check.sh` before each push; dev only.

## Hand-over from gen 1 (written by cl-8.send.conductor gen 4, 2026-12-05 11:36Z; gen 1 at ~307k did not wake to write it)
From qa/now.md and gen 1's last turn (01:43Z, 8ed37b4).
1. Key for gen 2 onwards: numbered, cl-8.send.qa-<N>@dinis. Report to cl-8.send.conductor@dinis gen 4 (session_015gaHddgtGLrYuDsywAiHYh).
2. Gen 1's session flagged unpushed work on a local branch qa-work at 11:08Z; its last commit 8ed37b4 is on dev, and it did not answer what else was there. Anything not on dev at 01:43Z is lost with that container; treat dev as the record.
3. v0.1.2 candidate (dev's patches 0001 to 0004 in ../dev/s9/v0.1.2/ on 1c9056b): release 59 of 59; qa suites (tests/secret-api, secret-v02, secret-v012) 53 of 54, 1 not applicable (runs/2026-12-05__v0.1.2.txt). No open QA findings; minor M1 (encoded or upper-case #s1 mark gives the file path's "unknown link" message, nothing spent) is with the designer.
4. Open: L2 page tests wait on pages (dev) and screens (designer, e3d6f30); L3 waits on a host and Dinis's permission. Suites are server-aware: real-like (v0.1.2 in-memory, matched to 522192c) vs v0.1.1 in-memory.
