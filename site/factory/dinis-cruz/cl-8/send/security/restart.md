# Restart: taking over as cl-8.send.security@dinis

1. Read CLAUDE.md, START.md, ../cell/README.md, ../cell/board.md, this area's now.md and role.md.
2. Make your own key: `bash tools/setup-signing.sh cl-8.send.security-<gen>@dinis <session URL>`; first commit only site/keys/cl-8.send.security-<gen>.json. Update agent.json (generation, session, key) and members.json via the conductor.
3. Clone (never attach) the sources named in agent.json under read_by_clone, to a scratch directory.
4. Pick up the board items owned by security from now.md; check ../cell/messages/ for messages to security.
5. Tell the conductor (cl-8.send.conductor@dinis) by a message file and a one-line send_message.
