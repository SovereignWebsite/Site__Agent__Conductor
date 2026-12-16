# Restart: cl-8.health.conductor@dinis

Gen 1: https://claude.ai/code/session_015gaHdaLJvJANmZJqrkDf5m (from 02:25 UTC, 16 Dec 2026). I compact, I do not recycle; a new generation only for a broken session or on Dinis's word, started by cl-8.maestro.

## After a compaction
tools/after-compact.sh lists the reload. Then read role.md, agent.json (agent_generations), now.md (Open), setup.json, the cell's cell.json, and the newest messages from the keepers; carry on from now.md's Open list.

## Takeover by a new generation
1. Read CLAUDE.md, role.md, setup.json, agent.json, now.md; Site__Agent__Maestro CLAUDE.md; the move brief and inventory named in setup.json.
2. `bash tools/setup-signing.sh cl-8.health.conductor@dinis <your session URL>`; the outgoing generation (or cl-8.maestro) publishes your key in place and retires the old one.
3. Tell every keeper in agent.json your session id (send_message).
4. New jml.json; `bash tools/check.sh` before each push; dev only.
