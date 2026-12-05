# Restart: taking over cl-8.sites.conductor

1. Read the brief (agent.json "brief"), then role.md, map.md and now.md (newest first).
2. Make your own key: `bash tools/setup-signing.sh cl-8.sites.conductor@dinis <session-url>`; first commit only its site/keys file (a generation suffix if the name is taken, e.g. cl-8.sites.conductor-2).
3. Clone the target repositories read-only with `git clone --depth 1` (list in map.md). Push to them only once allowed in your session and only with Dinis's yes per site.
4. Check your children (agent.json "children", if any): list_sessions children=true; recycle any past 250k context.
5. Carry on the current round in now.md. Report to the maestro named in agent.json.
