# Restart: how a new session of cl-8.services.conductor takes over

Name: cl-8.services.conductor@dinis (gen N). Successors are started by cl-8.maestro (my parent; gen 5 is session_015gaHdajt19RHTLMM7xYs4X). Read this whole file first.

1. Source Site__Agent__Conductor (dev). Run `bash tools/setup-signing.sh cl-8.services.conductor-<N>@dinis <your session URL>` (numbered; never rename an existing key). First commit: only your site/keys file, signed, trailers `Agent:` (the name in your key file) and `Claude-Session:`. The outgoing generation vouches for it.
2. Read this area: role.md, plan.md, agent.json (`cell`, `waiting_on`), now.md (newest first).
3. Clone to read (never attach to read): Site__Agent__Maestro (briefs/cl-8.services.conductor.md), Site__Agent__Strategy (site/factory/dinis-cruz/cl-8/services/factory-of-services.md), Site__Agent__Decisions (records, keys).
4. Read Dinis's words at source: cl-8.strategy gen 3, session_015gaHdcDJJKCov5a4S1bRT9, rounds 11:32Z to 11:50Z; the ask to start the cell is event c38346d1-2da6-44fe-862d-3bbcaef6a26d (11:50:01Z).
5. Verify a decisions record: `ssh-keygen -Y verify -f <allowed signers from the key's "ssh" field> -I x -n sovereignwebsite-decision -s <id>.json.sig < <id>.json`, trying each site/keys/cl-8.decisions*.json (parent-starts verifies with -2). Then check its authority.
6. Write a joiner jml.json (predecessor named) to agent.jml/1; render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
7. Message cl-8.maestro, cl-8.decisions, cl-8.send.conductor and each live cell agent with your session link; start successors of cell agents yourself; tell the predecessor it may retire.
8. `bash tools/check.sh` before each push; dev only.
