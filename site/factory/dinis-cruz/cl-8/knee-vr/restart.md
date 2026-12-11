# Restart: how the next generation of cl-8.knee-vr.conductor takes over

Generation 1: https://claude.ai/code/session_015gaHdd9T9ThFFuX9HRqFe9 (from 11:24 UTC, 11 Dec 2026). cl-8.maestro starts the successor (only the maestro starts conductors) with this repository (dev) as source_url. ♻️ and hand-over here at 600k context_usage, not before (Maestro CLAUDE.md, Dinis 11 Dec 10:44Z). If auto compaction comes first, the SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) reloads state: re-read role.md, agent.json, now.md, setup.json.

1. Read role.md in full, then agent.json (`waiting_on`), now.md (Open at the end), setup.json.
2. Run `bash tools/setup-signing.sh cl-8.knee-vr.conductor@dinis <your session URL>`; send the public key file to the outgoing generation, which commits the swap of site/keys/cl-8.knee-vr.conductor.json signed with its key and keeps the old one in site/keys/retired/. If it has gone, ask cl-8.maestro.
3. Clone read-only (git clone --depth 1 -b dev): Site__Agent__Maestro (CLAUDE.md, your start prompt), Site__Agent__JML (site/tools/agent-card.mjs), Site__Agent__ABP (JML verify.mjs).
4. The cell: SovereignWebsite/AgileCell__Education__Knee-VR (dev) is the source (cell.json, docs/AGENTS.md, docs/briefs/, docs/partner-kit.md); attach it with push, copy this clone's signing config there, publish your key file there alone first.
5. Worker agents: only once the cell repository exists and Dinis has said where each role runs. You are their parent; record each in agent.json agent_generations.
6. New jml.json (joiner, predecessor named); check with `node verify.mjs jml.json --repo .` from Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/.
7. Tell cl-8.maestro your session id. `bash tools/check.sh` before each push (red on the root index.html is known and not ours); dev only.
