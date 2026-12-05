# Restart: how a new session of cl-8.send.dev takes over

1. Read CLAUDE.md, START.md, the cell (../cell/README.md, board.md, specs/), then this area's agent.json and now.md.
2. Make your own key (bash tools/setup-signing.sh cl-8.send.dev-<gen>@dinis <session URL>), first commit only that key file. Update agent.json (generation, session, key).
3. To rerun S-4: clone SGit-AI/SGit-AI__Website__Send__API, check out 1c9056b, then
   `SEND_API_RELEASE=<clone>/releases/v0.1.1 node --test s4/s4-secret-flow.test.mjs` (Node 22, no network beyond 127.0.0.1).
4. Pick up the board lines owned by dev; message the conductor (cell/messages/ plus a one-line send_message).
