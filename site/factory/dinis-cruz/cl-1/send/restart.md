# cl-1.send.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-1.maestro (parent-only rule) and takes over like this:

1. Read this repository's CLAUDE.md and START.md, Site__Agent__Maestro CLAUDE.md, then this area: agent.json, now.md (top entries), role.md, setup.json, and the cell files (charter.md, backlog.md, product-map.md, cell-start-prompt.md).
2. Make a key: `bash tools/setup-signing.sh cl-1.send.conductor@dinis <session-url>`. The key file exists: the outgoing generation publishes the new one in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json (.agent-setup.md 6.3); otherwise ask cl-1.maestro.
3. Clone (depth 1, dev) the working repositories in setup.json; check `git remote get-url origin` and the branch.
4. Continue the open items in now.md and agent.json waiting_on. Set the title per role.md.

## Recycle
At 380k tokens: ♻️ in the title, write the hand-over below (open backlog items, children and their sessions, every open ask of Dinis with its source, waiting_on), push it, then ask cl-1.maestro to start the next generation.

## Hand-over state
(none yet: gen 1 running)
