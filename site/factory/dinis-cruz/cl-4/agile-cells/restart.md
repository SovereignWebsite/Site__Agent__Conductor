# cl-4.agile-cells.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-4.maestro (parent-only rule) and takes over like this:

1. Read Site__Agent__Maestro (dev) CLAUDE.md (signing, titles, parent-only starts, wrong-session rule, conductors recycle at 375k: read get_session context_usage each turn).
2. Make a key here: `bash tools/setup-signing.sh cl-4.agile-cells.conductor@dinis <session-url>`; first commit only site/keys/cl-4.agile-cells.conductor.json (the old session signs the swap if it is still alive).
3. Read this area: agent.json, now.md (top), role.md, cells.md.
4. Shallow-clone each cell repository listed in cells.md (dev) and read cell.json, now.md, site/keys/, site/data/agents.json; list_sessions (mine, limit 100) for session state.
5. Refresh cells.md, send cl-4.maestro what changed. Title: "<health> <activity> 🧬 cl-4.agile-cells.conductor@dinis (gen N)".
