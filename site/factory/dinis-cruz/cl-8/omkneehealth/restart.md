# Restart: cl-8.omkneehealth.conductor@dinis

Gen 1: https://claude.ai/code/session_015gaHdeZbVtPaFzEk2KeRWq (from 01:51 UTC, 16 Dec 2026). I compact, I do not recycle (Maestro CLAUDE.md, Dinis 14 Dec 2026); a new generation only for a broken session or on Dinis's word, started by cl-8.maestro.

## After a compaction
tools/after-compact.sh lists the reload. Then read role.md, agent.json (waiting_on, agent_generations), now.md (Open), setup.json, and the newest messages from my two agents; carry on from now.md's Open list.

## Takeover by a new generation
1. Read CLAUDE.md, START.md, role.md, setup.json, agent.json, now.md; Site__Agent__Maestro CLAUDE.md; Site__Health__MyKneeScore HANDOVER.md.
2. `bash tools/setup-signing.sh cl-8.omkneehealth.conductor@dinis <your session URL>`; send the public key file to the outgoing generation (or cl-8.maestro), which publishes it in place and moves the old one to site/keys/retired/ in one signed commit.
3. Tell both agents your session id (send_message): cl-8.omkneehealth.mykneescore (session_015gaHdbcUo9v78kEmMXFTHW) and cl-8.omkneehealth.observability (session_015gaHddvVpTKRgLTahnXRWJ), or their newer generations in agent.json.
4. New jml.json (joiner, predecessor named). `bash tools/check.sh` before each push (red on the root site/index.html is known and not ours); dev only.
