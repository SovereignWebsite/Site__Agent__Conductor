# Restart: how a new session of cl-8.send.conductor takes over

Name in titles and messages: cl-8.send.conductor@dinis (gen N). Successors are started by cl-8.maestro (my parent; gen 4 is session_015gaHddHcnE8uWGmc7GcNug). Read this whole file first.

1. Source Site__Agent__Conductor (dev). Run `bash tools/setup-signing.sh cl-8.send.conductor-<N>@dinis <your session URL>` (numbered; never rename an existing key). First commit: only your site/keys file, signed, with the trailers.
2. Read this area: role.md, plan.md, agent.json (`cell`, `waiting_on`), now.md (newest first).
3. Clone to read (never attach to read): Site__Agent__Maestro (brief briefs/cl-8.send.conductor.md, status/status.json), Site__Agent__Decisions (records), the-cyber-boardroom/SGraph-AI__App__Send.
4. Read Dinis's words at source: cl-8.maestro gen 3, session_015gaHdc5WjbPFDfv3Y5PQNZ, event 8e1470d5-0d37-4998-abac-3578253ecd56 (11:23:55Z 4 Dec), and record 2026-12-04__send-cell-words.
5. Verify a cl-8.decisions record: `ssh-keygen -Y verify -f <allowed signers made from the key's "ssh" field> -I x -n sovereignwebsite-decision -s <id>.json.sig < <id>.json`. Records are signed by the decisions generation of their day: try each site/keys/cl-8.decisions*.json (parent-starts verifies with -2, send-cell-words with -4). Then check its authority.
6. Write a joiner jml.json (predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/README.md), render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
7. Message cl-8.maestro, cl-8.decisions and each live cell agent with your session link; tell the predecessor it may retire.
8. `bash tools/check.sh` before each push; dev only.
