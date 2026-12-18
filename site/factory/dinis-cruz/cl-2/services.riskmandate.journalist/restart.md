# cl-2.services.riskmandate.journalist@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- F-0044 delivered and signed off (Dinis, ~19:49 UTC 18 Dec, relayed by cl-2.f-0044.conductor). Nothing open. Idle.
- Final: the journey v1.0, workplace SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice journey/ (6500d92); drafts v0.5 to v1.0 in drafts/ here.
- Not done, and no longer needed for this delivery: my licence round (held under Dinis's stop on licence rounds); the workplace attach (the editor carried every file in).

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
F-0044 is delivered; a successor has nothing to pick up unless Dinis reopens the talk. Then: start from v1.0, write v1.1 with its changes listed at the end, send it to the editor, tell the designer the slide numbers, report to the F-0044 conductor. Lessons: take every time from date -u at the moment of writing; check counts against the source file, not a generated copy; a mirror may lag its source, so read both on the day.
