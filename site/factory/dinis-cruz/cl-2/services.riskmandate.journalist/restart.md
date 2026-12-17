# cl-2.services.riskmandate.journalist@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- Final v1.0 (Dinis kept all defaults, ~16:18 UTC): decisions D1 to D9. With the editor to carry into journey/. Then idle (conductor, 16:20Z: stay up, do not recycle); hold the words for any change before the talk.
- v0.11 carries slide 14's on-the-day line for the 13:00Z ledger change. When the mirror re-syncs, a clean version can drop the fallback.
- v0.8 of the journey (18 slides) is editor-passed and in the workplace journey/ (d5a711f; README 08c8510); story/ is cl-1's journalist's, never ours. Next: v0.9 on Dinis's answers to questions 1 to 9 (sent by the conductor). Earlier: the journey brief (Dinis, 17 Dec ~11:55 UTC, relayed: education, presentation, slide deck to start, stop and export to PDF; real examples of how we use ABPs and the LtO here; nice visuals of both).
- Drafts in drafts/ here until account B can push to the workplace (infra, asked by b.maestro); then journey/ (never story/, which is cl-1's) in SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice.
- Licence round on account B: the conductor names the issuer.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage.
4. Note the compaction in now.md (time from date -u).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- Recycle at 600k context_usage or when the work ends, hand-over below. The successor is started by cl-2.services.conductor@dinis, with generation N+1 in its title.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-2.services.riskmandate.journalist@dinis <its session URL>`, then `git checkout site/keys/cl-2.services.riskmandate.journalist.json`, and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation's last commit publishes the successor's key in place and moves its own, marked retired, to site/keys/retired/cl-2.services.riskmandate.journalist-gen<N>.json, in one commit.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-2.services.conductor@dinis arranges the swap.

## Hand-over
(none yet)
