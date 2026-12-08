# cl-2.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by b.maestro (parent-only rule) and takes over like this:

1. Run date -u. Read this repository's CLAUDE.md and START.md, then this area: agent.json, now.md (top entries), role.md.
2. Make a key: `bash tools/setup-signing.sh cl-2.services.conductor@dinis <session-url>` here. The key file exists, so the old session signs the swap if it can; otherwise ask b.maestro.
3. Shallow-clone SovereignWeb-Site/Site__Factory (dev) and read README.md, CLAUDE.md, team/pipeline/board.json and team/conductor/now.md. To push, attach it with add_repo access "push"; if that is refused, do not work around it: record it and tell b.maestro and Dinis. Once push works: first commit there adds only keys/cl-2.services.conductor.json.
4. Claim on the board before starting anything, release when done, and write both in team/conductor/now.md (lines prefixed cl-2). Never take a request cl-4.services.conductor has claimed.
5. Budget mode and the Never list: role.md. Set the title per role.md.

Background: cl-4.services.conductor's area (site/factory/dinis-cruz/cl-4/services/); b.maestro gen 7's debrief in Site__Agent__Maestro site/factory/dinis-cruz/account-b/outbox/2026-12-06__to-cl-4-maestro__factory-debrief.md.

## Recycle
At 380k tokens: set ♻️ in the title, write the hand-over below (open claims by F number and board id, every open ask of Dinis with its source, waiting_on), push it, then ask b.maestro to start the next generation.

## Hand-over state
Gen 2 (session_01Kw9UwBkRdJ1TQEsshuX4A6), started 2026-12-07T18:35Z by b.maestro gen 11 (session_01Kw9UwDes48qdb4264DkdMb). Gen 3's parent is b.maestro gen 12 (session_01Kw9UwDArLLMyJmn7bdzhqF) or its current generation. Rewritten in full at recycle.

1. Key: c8463eb here (signing sha256:8e115b16f995b32d, encryption sha256:3d71cb7b24687752); Site__Factory keys/ 76ed43e. Site__Factory push works (add_repo push); push with `git push https://github.com/SovereignWeb-Site/Site__Factory.git HEAD:dev` (the repository moved; case matters).
2. Claims: F-0026 cyber-essentials-delivery and F-0027 default-behaviour-policy (474d4cb), F-0028 marcelo-delivery (824ebee), all phase 1 Asked, conductor me. F-0028 maker: cl-2.services.padel@dinis gen 1 (session_01Kw9UwCuBVvruE6ojQQRMgB), started by me at Dinis's word (~18:39Z); check its key and area, then hand it the owner fields. Lines prefixed cl-2 in Site__Factory team/conductor/now.md.
3. Open asks of Dinis: F-0026 repository name (Site__Delivery__F-0026__Cyber-Essentials; creation through b.maestro); F-0027 form and which accounts; which roles account B runs for the Factory; which reel "for Richard" and whether a reel cell is wanted.
4. Licence round (issuer cl-2.licence-to-operate, session_01Kw9UwEjqjFAs2bvME1iVpR): ABP condition 1 waits on telling cl-2.abp (session_01Kw9UwBY5y6pybvG4co7kVB or its successor) commit 3036efe; accountant re-check not heard.
5. Gen 1 (session_01Kw9UwFWwNEQ3Wd2nebG4Ej) is for b.maestro to archive.
