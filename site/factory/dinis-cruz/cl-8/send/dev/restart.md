# Restart: how a new session of cl-8.send.dev takes over

1. Read CLAUDE.md, START.md, the cell (../cell/README.md, board.md, specs/), then this area's agent.json and now.md.
2. Make your own key (bash tools/setup-signing.sh cl-8.send.dev-<gen>@dinis <session URL>), first commit only that key file. Update agent.json (generation, session, key).
3. To rerun S-4: clone SGit-AI/SGit-AI__Website__Send__API, check out 1c9056b, then
   `SEND_API_RELEASE=<clone>/releases/v0.1.1 node --test s4/s4-secret-flow.test.mjs` (Node 22, no network beyond 127.0.0.1).
4. Pick up the board lines owned by dev; message the conductor (cell/messages/ plus a one-line send_message).

## Hand-over from gen 1 (written by cl-8.send.conductor gen 4, 2026-12-05 11:33Z; gen 1 at ~367k did not wake to write it)
From dev/now.md, s9/v0.1.2/README.md and gen 1's last turn (01:43Z).
1. Key for gen 2 onwards: numbered, `bash tools/setup-signing.sh cl-8.send.dev-<N>@dinis <session URL>` (never reuse cl-8.send.dev.json). Update agent.json (generation, session, key, reports_to cl-8.send.conductor@dinis gen 4, session_015gaHddgtGLrYuDsywAiHYh).
2. v0.1.2 candidate: four commits on a LOCAL branch feature/v0.1.2-secrets of SGit-AI__Website__Send__API from 1c9056b (735d564, 9bc36d4, 1e95643, 61fbbbe), saved as patches 0001 to 0004 in s9/v0.1.2/. The local clone died with gen 1's container. To rebuild: `git clone https://github.com/SGit-AI/SGit-AI__Website__Send__API`, `git checkout -b feature/v0.1.2-secrets 1c9056b`, `git am <area>/s9/v0.1.2/000*.patch`, then its tests (59 of 59 expected, Node 22) and `python3 tools/check.py` (gate passed, 0 advisories). Never push it: publishing waits on Dinis (send-site-push) and on him seeing this exact version.
3. Cleared by architect (plan 4b, 2f6172f), security (a364382, no open findings) and qa (8ed37b4, no open findings). qa's minor M1 (an encoded or upper-case #s1 mark falls to the file path's "unknown link" message, nothing spent) is wording for the designer; the client stays strict, as the architect asked.
4. S-14, waiting on Dinis in the dev session: approval to run SG/Send's real User Lambda locally (in memory, 127.0.0.1, no AWS) to check tests/server.mjs (matched to 522192c by reading) by running. Gen 1's permission check refused it; do not work around it. The approval was asked in gen 1's session, so ask again in yours only when Dinis is there.
5. S-4 (s4/) and S-9 prototype (s9/) are done; board lines in ../cell/board.md. No open item beyond S-14; next work comes from the conductor (likely the pages, once the designer's screens and Dinis's spec review land).
