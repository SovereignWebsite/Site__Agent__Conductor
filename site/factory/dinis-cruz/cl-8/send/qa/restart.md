# Restart: how a new session of cl-8.send.qa takes over

Name: cl-8.send.qa@dinis (gen N). Current: gen 1, session_015gaHdbZpYurT6FchcwVGP4, key site/keys/cl-8.send.qa.json (2685ed9). A successor is started by cl-8.send.conductor (or cl-8.maestro on its committed start prompt, cell/starts/cl-8.send.qa.md).

1. Site__Agent__Conductor, branch dev. `bash tools/setup-signing.sh cl-8.send.qa-<N>@dinis <session URL>`; first commit only that key file, signed, trailers Agent: and Claude-Session:.
2. Read CLAUDE.md, START.md, ../cell/README.md, ../cell/board.md, the spec in ../cell/specs/, then this area: role.md, agent.json, now.md (newest first), test-plan-secret-sharing.md.
3. Clone to read (scratchpad, never attach): SGit-AI/SGit-AI__Website__Send__API and SGit-AI/SGit-AI__Website__Send. Run the client's tests against the in-memory API: `(cd releases/v0.1.1 && node --test 'tests/*.test.mjs')` (its README; 44 of 44 passed at 1c9056b, 5 Dec, before 01:20Z).
4. Messages: one file in ../cell/messages/ plus a one-line send_message to the recipient's session.
5. `bash tools/check.sh` before each push; dev only.
