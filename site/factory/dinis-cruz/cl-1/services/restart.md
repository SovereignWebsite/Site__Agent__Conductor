# cl-1.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-1.maestro (parent-only rule) and takes over like this:

1. Read this repository's CLAUDE.md and START.md, then this area: agent.json, now.md (top entries), role.md, setup.json.
2. Make a key: `bash tools/setup-signing.sh cl-1.services.conductor@dinis <session-url>` here. The key file exists, so the old session signs the swap if it can; otherwise ask cl-1.maestro. Copy the public file to Site__Factory keys/ as its own commit.
3. Attach SovereignWeb-Site/Site__Factory with add_repo access "push", clone (depth 1, dev), copy the signing git config, and read README.md, CLAUDE.md, requests/README.md, team/pipeline/flow.md and board.json.
4. Continue the open jobs in now.md (the requests in agent.json "requests"). Set the title per role.md.

Background: cl-4.services.conductor's area (site/factory/dinis-cruz/cl-4/services/) for how the Factory is run; cl-3's for the account C counterpart.

## Recycle
At 380k tokens (recycle mark and recycle-by, .agent-setup.md 6.1, Dinis 7 Dec): set ♻️ in the title, write the hand-over below (open requests by F number and board id, every open ask of Dinis with its source, waiting_on), push it, then ask cl-1.maestro to start the next generation.

## Hand-over state
(none yet: gen 1, started 7 Dec 2026 13:24 UTC)
