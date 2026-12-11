# cl-4.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-4.maestro (parent-only rule) and takes over like this:

1. Read Site__Agent__Maestro (dev) CLAUDE.md, then this area: agent.json, now.md (top entries), role.md.
2. Make a key: `bash tools/setup-signing.sh cl-4.services.conductor@dinis <session-url>` here; first commit only site/keys/cl-4.services.conductor.json (if the old key file exists, the old session signs the swap).
3. Shallow-clone SovereignWeb-Site/Site__Factory (dev) and read README.md, team/pipeline/board.json, team/pipeline/restart.md, team/conductor/now.md.
4. Tell cl-4.services.pipeline (session_015gaHda263mN2dj6rQeeZEn) and cl-4.services.critic (session_015gaHdc3TU7zLvrHmj5R1Dw) you are their conductor (check agent.json team for current sessions).
5. Continue the open jobs in now.md. Set the title "<health> <activity> 🏭 cl-4.services.conductor@dinis (gen N)".

Background: b.maestro's debrief, Site__Agent__Maestro site/factory/dinis-cruz/account-b/outbox/2026-12-06__to-cl-4-maestro__factory-debrief.md.

## Standing rules added in gen 3

- Answer lane: inbox vault cwbxtmdh on dev.send.sgraph.ai; lane file (append_token, enum_key) and the vault clone live only in this container (secret dir inbox-lane.json, scratchpad inbox-cl4). A successor that lost them creates a new inbox vault and lane, configures it, and puts the new token in watch.js. The parts vault uqqj10qm is public (read key on the page).
- No agent attaches maestro home repos (Site__Agent__Maestro__Claude__<n>, Site__Agent__Maestro). Policy from Dinis, relayed by cl-4.maestro gen 5 at ~23:56Z 10 Dec.
- gen/board.py on Site__Factory is on hold (F-0031 fields would be blanked); hand edits only until the board keeper is settled.

## Hand-over state (gen 2, 6 Dec ~23:50 UTC, context ~240k)
- Key: gen 2 signing sha256:69663f70d4a4929c (Site__Agent__Conductor 022c959; Site__Factory keys/ 39da42d). add_repo with push for Site__Factory and gh api on SovereignWeb-Site repositories are refused in gen 2's session; pipeline commits and checks there.
- Moves: all four done and passed (F-0012 0f0e9c4 with SIGNING.md 6a6b7c4; F-0014 a252b29; F-0015 66dd9da; F-0013 8bb7c5b). F-0013 and F-0015 READMEs say base_url is not live.
- New deliveries, owner the Workshop (cl-4.workshop.delivery-manager session_015gaHdctMJi14GBcRWvXznj), after F-0021: F-0022 composer promo (Site__Factory 3c54825; name and relation withheld in request.json; Dinis's full words in now.md) and F-0023 padel stream ad plus padel data feed research (4643225). Each waits on Dinis's answers (listed in now.md) and his word in the delivery manager's session to start a maker.
- Calling card (Dinis ~17:45 and ~18:00 UTC): plan calling-card.md; tries start-here-tries.md. Drafts on Site__Factory branch draft/calling-card head a94e130, critic ready (428fa9d), put to Dinis: yes to showing approved posts (F-0017 to F-0020, not signed-off deliveries), yes to merge that exact version, yes to apply the README template. No price. Posting via Buffer.
- Reviewers (two summit participants' accounts, Dinis's ChatGPT and Mistral): brief Site__Agent__Maestro 98766f6; only cl-5 reachable (maestro not started); Dinis pastes into ChatGPT and Mistral; second participant's account not in accounts.json. cl-4.maestro gen 5 collects reports.
- Suno: questions relayed (Site__Agent__Maestro 777c32c), no answers yet; shared queue Site__Agent__Suno site/queue/ (a2d7e6d).
- Open with Dinis: F-0015 t-ip quote (two public repositories); media over 500 KB in git; Site__Factory history 155f73e to 4439414 (Send cell's findings); Site__Factory__Services rename; infra c46c357, 7fcd5ea, 68f1a29 (his yes in infra's session); F-0021 maker; F-0001 re-put after 937ca91; F-0014 v1 sign-off items; Instagram owner (instagram.b or instagram.c or new; posting via Buffer).
- F-0021 is the Factory's TOP priority (Dinis ~03:57 UTC 7 Dec via cl-4.maestro). Hourly wake into the conductor's session asked via the maestro; held for Dinis's word in this session. F-0012 signer check red: owner override wording put to Dinis.
- F-0016: run from the ChatGPT side; cl-3.services.conductor watches. Cross-account replies through cl-4.maestro (session_015gaHddmZJMh6NdK9CnGiTe, or its gen 5).
