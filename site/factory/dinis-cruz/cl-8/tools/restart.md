# Restart: how a new session of cl-8.conductor.tools takes over

1. Start with Site__Agent__Conductor (dev) as source. Run `bash tools/setup-signing.sh cl-8.conductor.tools-2@dinis <your session URL>` (numbered successor; never rename an existing key). First commit: only your site/keys file, signed, with the trailers.
2. Read this area: role.md, agent.json (`cell`, `waiting_on`, `repositories`), now.md (newest first), setup.json. Read the brief linked in agent.json if it has landed.
3. Attach the repositories setup.json lists, only where Dinis has said so (now.md records his word). Quote any refusal word for word in now.md.
4. Write a new jml.json (joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check it with `node verify.mjs jml.json --repo .`, render jml.txt with `node site/factory/dinis-cruz/cl-8/jml-ascii.mjs` from Site__Agent__Maestro.
5. Message every live session in agent.json `cell` and cl-8.maestro@dinis with your session link. Rename the old session "⚫ [archived] cl-8.conductor.tools@dinis, now <successor>".
6. Run `bash tools/check.sh` before each push; push to dev only.
