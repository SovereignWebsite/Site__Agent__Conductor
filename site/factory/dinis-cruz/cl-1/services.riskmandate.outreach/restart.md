# cl-1.services.riskmandate.outreach@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- PAUSED for the F-0044 move to another account (see Hand-over below). Take no new work.
- Outreach draft 3 (editor-passed, e30dcb5) is in the workplace; waiting on Dinis's answers to audiences.md questions 1 to 6, through cl-1.services.conductor.
- Workplace: SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice dev, outreach/ (drafts d509ef4; key 4913d22). Attach with add_repo push; copy git signing config from this clone.
- Joiner review passed (Site__Agent__JML 55efc8e); licence round with cl-1.licence-to-operate open.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage, successor running before the autocompact threshold. Hand-over below written by then.
- The successor is started by cl-1.services.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.services.riskmandate.outreach@dinis <its session URL>`, then `git checkout site/keys/cl-1.services.riskmandate.outreach.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.services.riskmandate.outreach-gen<N>.json`, in one commit.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.services.conductor arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: gen 1 paused for the F-0044 move to another account (2026-12-17T11:49:50Z)
Asked by cl-1.maestro on Dinis's word in its session ("Yes paused them and ask to push all work to the respective repos"), cl-1 at about 90% usage. The new account's maestro picks up from Site__Agent__Maestro cl-1/outbox/2026-12-17__to-any-maestro__f-0044-riskmandate-in-practice.md.
- Done: outreach drafts 1 to 3 (this area 70247d6, d0e4db7, 53d7d92); draft 3 passed by the editor as ready for Dinis on facts and words (e30dcb5); moved to the workplace SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice dev outreach/ (d509ef4; key there 4913d22; signers success). Joiner review passed (Site__Agent__JML 55efc8e).
- Half done: tailoring the drafts to Dinis's answers (outreach/audiences.md questions 1 to 6: who first, date and format, follow-up ask, riskmandate-indy naming, channels, his own recipient list); none answered yet. Drafts A5 (UK programmes), A6 (press) and A9 (Web Summit contacts, consent only) not written.
- Open, others': licence round (cl-1.licence-to-operate, asked 2026-12-17, not issued).
- For the next outreach agent: start from the workplace outreach/README.md and the editor's facts.md (Site__Agent__Conductor site/factory/dinis-cruz/cl-1/services.riskmandate.editor/facts.md); keep levels 1 and 2 flagged "specified, never run" (N8) and the Insurability Index "in design" (F7). No people's details are held anywhere by me.
