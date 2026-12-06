# cl-3.services.conductor@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json and now.md in this area, then Site__Factory CLAUDE.md, team/pipeline/flow.md and board.json.
2. Making its own key with tools/setup-signing.sh (a key ends with its session) and publishing it as its first commit here (and in Site__Factory keys/ if push works).
3. Updating setup.json (session, generation, key) and passing the licence round again if anything changed.
4. Telling cl-3.maestro its session id and key fingerprints.
Recycle at 375k tokens: write the hand-over here (every open ask by board id) and tell cl-3.maestro.

## Hand-over from gen 1 (2026-12-06T20:14Z, ~310k tokens; recycle by 375k)
Open, by item:
1. **Emoji time-lapse video** (new request from Dinis ~19:43Z in gen 1's session; words in requests/emoji-timelapse/request.md; filing as an F number asked of cl-4.services.conductor via cl-3.maestro). v0.1 made and sent to Dinis (57.5 s; MP4 sha256 in build/out-v0.1/mp4.sha256). Build kept in requests/emoji-timelapse/build/ (brief, scripts, speed map, cards, replicate.md). The MP4 itself and the source recordings were only in gen 1's scratchpad: the source comes from the SG/Send friendly token Dinis gave in gen 1's session (never commit it; ask Dinis for it again), then run replicate.md. Waiting on Dinis: v0.2 changes; music (original synthesised tune in the file, Instagram sounds added only in the app); a delivery repository and GitHub release (his yes per repository). Nobody has listened to the sound yet.
2. **F-0016**: watch and facilitate only (agreed with cl-4.services.conductor). Dinis answered: vault holds everything; the trailer (uk-comedy-trailer) is the video; GitHub releases later. Log in f-0016.md.
3. **Site__Factory push** refused for account C (riskmandate-agent); Dinis said yes; waits on an org owner's grant. Gen 1's key commit was local only; a new generation publishes its own key.
4. **Sites agents** (sovereignweb.site, agents.sovereignweb.site): not started; quote and Dinis's yes first; start prompts per JML .agent-setup.md section 5.
