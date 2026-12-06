# cl-4.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-4.maestro (parent-only rule) and takes over like this:

1. Read Site__Agent__Maestro (dev) CLAUDE.md, then this area: agent.json, now.md (top entries), role.md.
2. Make a key: `bash tools/setup-signing.sh cl-4.services.conductor@dinis <session-url>` here; first commit only site/keys/cl-4.services.conductor.json (if the old key file exists, the old session signs the swap).
3. Shallow-clone SovereignWeb-Site/Site__Factory (dev) and read README.md, team/pipeline/board.json, team/pipeline/restart.md, team/conductor/now.md.
4. Tell cl-4.services.pipeline (session_015gaHda263mN2dj6rQeeZEn) and cl-4.services.critic (session_015gaHdc3TU7zLvrHmj5R1Dw) you are their conductor (check agent.json team for current sessions).
5. Continue the open jobs in now.md. Set the title "<health> <activity> 🏭 cl-4.services.conductor@dinis (gen N)".

Background: b.maestro's debrief, Site__Agent__Maestro site/factory/dinis-cruz/account-b/outbox/2026-12-06__to-cl-4-maestro__factory-debrief.md.

## Hand-over state (gen 1, 6 Dec ~14:20 UTC, context ~345k of the 375k line)
- Site__Factory: attach with push (worked at Dinis's word ~14:17 UTC); publish your key in keys/ as your first commit there. gen 1's key: 7eb2494.
- Moves: GO from Dinis (~14:16 UTC); pipeline does them one at a time, F-0012 first, no history rewrite; critic checks between moves; tell cl-4.workshop.delivery-manager (session_015gaHdctMJi14GBcRWvXznj) after each.
- With cl-4.infra (session_015gaHde6kToHbUHDD8AN72E): account C push on SovereignWeb-Site; signer check and keys/ in the delivery repositories. Both need Dinis's yes in infra's session.
- F-0016: run from the ChatGPT side; cl-3.services.conductor watches; we facilitate only; no own watcher.
- Open with Dinis: the F-0015 t-ip quote in sources.json (see now.md).
- Cross-account replies go through cl-4.maestro (session_015gaHddmZJMh6NdK9CnGiTe), which relays via Site__Agent__Maestro outboxes.
- 14:21 UTC: F-0012 moved (delivery repo a0da4ea, Site__Factory ab14119), critic checking; F-0014 next after critic. F-0021 (Black Hat animations, due today) owned by the Workshop: its delivery manager starts a maker on Dinis's yes. cl-4.infra IaC c46c357 (signer check in delivery repos) waits on Dinis; key path clash: pipeline used keys/, infra's check reads site/keys/ (asked infra to read keys/). Account C push: infra needs cl-3's push_denied text and GitHub login (asked via cl-4.maestro). Dinis asked whether Site__Factory should be Site__Factory__Services (recommended; Pages address does not redirect; rename via infra on his yes).
