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
Written 2026-12-07 18:34Z by gen 1 at 377k tokens. Parent: b.maestro gen 11 (session_01Kw9UwDes48qdb4264DkdMb).

1. Lane confirmed by Dinis in gen 1's session (event b0b2a71a-cd0f-4022-acb8-b0363d33ae32, 2026-12-07T18:33:15Z; words verbatim in agent.json lane_confirmed and now.md). Tell cl-2.abp (session_01Kw9UwBY5y6pybvG4co7kVB, or its gen 3) this commit: it closes ABP condition 1.
2. Site__Factory: gen 1's add_repo with push succeeded at 18:33Z; gen 2 attaches it itself, clones (depth 1, dev), wires signing, first commit only keys/cl-2.services.conductor.json. Put all trailers in the last paragraph (no blank line before Co-Authored-By), or Signers refuses the commit.
3. File two deliveries Dinis said yes to (same event). Take the next free F numbers at dev at filing time (requests/ ended at F-0025 at 14:45Z), follow requests/README.md and team/pipeline/flow.md, add board rows, claim them, and write cl-2 lines in team/conductor/now.md. Never one cl-4.services.conductor has claimed.
   - Cyber Essentials, after the fact: asked by b.cyber-essentials (session_01Kw9UwFHAPqhPxFKNShwLpz); its drafts are in SovereignWebsite/AgileCell__Security__Cyber-Essentials dev 18fe1bc docs/delivery/ (scope.md, contents.md, replicate.md), not yet read. Product SovereignWebsite/Site__Standards__Cyber-Essentials (77f25f6). A Site__Delivery repository: he said yes to the delivery; confirm the repository name with him before asking for it (no private repository; creation goes through b.maestro).
   - Default behaviour policy (what an agent can do when the mandate matches the reach), with examples and visualisations from each account's data, to reach account A: Dinis's full words are in cl-2.abp gen 2's message to gen 1 (15:14Z) and with b.maestro; sources Site__Agent__ABP abp/policies.json, abp/runs/cl-2-abp/, site/factory/dinis-cruz/cl-2/abp/.
4. Open asks of Dinis: which roles account B runs for the Factory (no agents until he names them); which reel "for Richard" he means and whether he wants a reel cell on B.
5. Licence round (issuer cl-2.licence-to-operate gen 2, session_01Kw9UwEjqjFAs2bvME1iVpR): JML pass (Site__Agent__JML 29749e7); security condition 1 met (db799a2); ABP waits on item 1 above (70d0644); accountant re-check not heard (session_01Kw9UwDai2UvhmsbLsMqv67). Once licensed: publish the licence in this area, send the link to the issuer, show its image in the session (Site__Agent__Maestro account-b/start-prompts/_lines-every-prompt.md).
6. Budget mode: nothing paid without a quote and Dinis's yes. No sessions started by gen 1; no children.
