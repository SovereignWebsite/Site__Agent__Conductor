# cl-2.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by b.maestro (parent-only rule) and takes over like this:

1. Run date -u. Read this repository's CLAUDE.md and START.md, then this area: agent.json, now.md (top entries), role.md.
2. Make a key: `bash tools/setup-signing.sh cl-2.services.conductor@dinis <session-url>` here. The key file exists, so the old session signs the swap if it can; otherwise ask b.maestro.
3. Shallow-clone SovereignWeb-Site/Site__Factory (dev) and read README.md, CLAUDE.md, team/pipeline/board.json and team/conductor/now.md. To push, attach it with add_repo access "push"; if that is refused, do not work around it: record it and tell b.maestro and Dinis. Once push works: first commit there adds only keys/cl-2.services.conductor.json.
4. Claim on the board before starting anything, release when done, and write both in team/conductor/now.md (lines prefixed cl-2). Never take a request cl-4.services.conductor has claimed.
5. Budget mode and the Never list: role.md. Set the title per role.md.

Background: cl-4.services.conductor's area (site/factory/dinis-cruz/cl-4/services/); b.maestro gen 7's debrief in Site__Agent__Maestro site/factory/dinis-cruz/account-b/outbox/2026-12-06__to-cl-4-maestro__factory-debrief.md.

## Recycle
At 375k tokens: set ♻️ in the title, write the hand-over below (open claims by F number and board id, every open ask of Dinis with its source, waiting_on), push it, then ask b.maestro to start the next generation.

## Hand-over state
(none yet: gen 1, started 7 Dec 2026 13:44 UTC)
