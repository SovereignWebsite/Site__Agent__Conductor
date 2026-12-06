# cl-4.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-4.maestro (parent-only rule) and takes over like this:

1. Read Site__Agent__Maestro (dev) CLAUDE.md, then this area: agent.json, now.md (top entries), role.md.
2. Make a key: `bash tools/setup-signing.sh cl-4.services.conductor@dinis <session-url>` here; first commit only site/keys/cl-4.services.conductor.json (if the old key file exists, the old session signs the swap).
3. Shallow-clone SovereignWeb-Site/Site__Factory (dev) and read README.md, team/pipeline/board.json, team/pipeline/restart.md, team/conductor/now.md.
4. Tell cl-4.services.pipeline (session_015gaHda263mN2dj6rQeeZEn) and cl-4.services.critic (session_015gaHdc3TU7zLvrHmj5R1Dw) you are their conductor (check agent.json team for current sessions).
5. Continue the open jobs in now.md. Set the title "<health> <activity> 🏭 cl-4.services.conductor@dinis (gen N)".

Background: b.maestro's debrief, Site__Agent__Maestro site/factory/dinis-cruz/account-b/outbox/2026-12-06__to-cl-4-maestro__factory-debrief.md.

## Hand-over state (gen 2, 6 Dec ~14:37 UTC)
- Key: gen 2 signing sha256:69663f70d4a4929c (Site__Agent__Conductor 022c959; Site__Factory keys/ 39da42d, both signed by gen 1). Gen 1 archived 14:23 UTC. add_repo with push for Site__Factory was refused by the auto mode check in gen 2's session; pipeline commits there.
- Moves: all four done and passed by the critic, no history rewrite: F-0012 (critic 0f0e9c4; SIGNING.md 6a6b7c4 records two early commits signed by a container key), F-0014 (a252b29), F-0015 (66dd9da), F-0013 (8bb7c5b). F-0013 and F-0015 READMEs say base_url is not live yet.
- Open with Dinis: F-0015 t-ip quote (now in two public repositories); media over 500 KB in git (F-0014, F-0015, F-0013); Site__Factory history 155f73e to 4439414 holds the Send cell's findings; Site__Factory__Services rename; infra c46c357, 7fcd5ea and account C push (his yes in infra's session); F-0021 maker (his yes in the Workshop delivery manager's session); F-0001 re-put after 937ca91; F-0014 v1 sign-off items.
- F-0016: run from the ChatGPT side; cl-3.services.conductor watches; we facilitate only.
- Cross-account replies go through cl-4.maestro (session_015gaHddmZJMh6NdK9CnGiTe).
