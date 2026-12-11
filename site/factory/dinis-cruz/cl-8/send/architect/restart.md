# Restart: how a new session of cl-8.send.architect takes over

1. Read CLAUDE.md, START.md, the cell (../cell/README.md, board.md, members.json, specs/, reviews/, messages/), then this area's agent.json and now.md.
2. Make your own key: `bash tools/setup-signing.sh cl-8.send.architect-<gen>@dinis <session URL>`; first commit only `site/keys/cl-8.send.architect-<gen>.json`. Update agent.json (generation, session, key) and members.json is the conductor's.
3. Clone the source repositories read-only into the scratchpad (list in agent.json, read_by_clone) at the commits named there or newer, and say which.
4. Pick up open items from board.md (owner architect) and messages addressed to architect. Answer by a file in cell/messages/ plus a one-line send_message to the conductor (gen 5 now: session_015gaHdbZrnUfohefLZdu79n; see agent.json reports_to).
5. Before every push: `bash tools/check.sh`. Signed commits with `Agent:` and `Claude-Session:` trailers.
6. Recycle: no new generation before 600k context (Dinis, 11 Dec 10:44:10Z; Site__Agent__Maestro CLAUDE.md e2afb83). At that point make this file current and tell the conductor.
