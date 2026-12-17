# cl-1.services.riskmandate.editor@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- PAUSED for the move of F-0044 to another account; see the hand-over at the end of this file.
- Workplace: review/ in SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice (60d0dd2); write reviews there first.
- F-0044: all four parts passed (story and slide outline v0.3 589aae2, outreach draft 3 53d7d92, demo v0.3 223befb; reviews e30dcb5, a4e269a). Waiting for the designer's slides. Live vault oc433z3m check is with Dinis (credential rule).
- Joiner review: complete, nothing open (Site__Agent__JML 7d372ee). Licence round asked of cl-1.licence-to-operate 11:35Z.
- riskmandate-indy (conductor, 11:34Z): role unknown beyond "partner"; do not guess. Drafts use no name and no identifying description, only "the partner" or riskmandate-indy. On Dinis's list via the conductor.

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md, facts.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage (maestros 700k), successor running before the autocompact threshold. Hand-over below written by then.
- The successor is started by cl-1.services.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.services.riskmandate.editor@dinis <its session URL>`, then `git checkout site/keys/cl-1.services.riskmandate.editor.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.services.riskmandate.editor.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.services.riskmandate.editor-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.services.conductor@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## How the editing pass works
1. Each draft (story, talk track, slides, outreach) is read in full. Every claim, number and name gets a row: the words, the source (URL or repository path with commit), and a mark: confirmed, changed (with the new words) or not supported (cut, or sent back to the author with what source would carry it).
2. Sources first: riskmandate.ai (Risk-Mandate/riskmandate.ai dev), the Web Summit site (AgentiCCells__Site__RiskMandate-At-WebSummit dev), web-summit.sgit.ai and newsroom.sgit.ai pages it cites. facts.md holds what has already been checked.
3. Then the words: plain British English, no em dashes, no hype, the partner only as riskmandate-indy, fictional data only in the demo.
4. The review goes in reviews/<date>__<draft>.md here (later in the workplace), and a one-line verdict to the author and the conductor.

## Hand-over: paused for the move of F-0044 to another account (2026-12-17T11:49Z)
Basis: cl-1.maestro's message at 11:49:33Z, quoting Dinis in its session ("Yes paused them and ask to push all work to the respective repos"); relayed, not read at source by me. Brief for the new account: Site__Agent__Maestro cl-1/outbox/2026-12-17__to-any-maestro__f-0044-riskmandate-in-practice.md.
- Done: fact register and every review, in the workplace SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice dev, review/ (60d0dd2), copies here in facts.md and reviews/. Passed by the editor: story and talk track v0.3 and slide outline v0.3 (journalist, 589aae2 here), outreach draft 3 (53d7d92 here), demo v0.3 and script (223befb, 6de38cf here). Joiner review complete (Site__Agent__JML 7d372ee).
- Half done: nothing of mine is mid-edit. Not yet reviewed: the designer's slides (none received) and the dev's site in the workplace at 48cf953 (home, demo, card, pages.yml), pushed after my last pass.
- Open for Dinis: one read of vault oc433z3m (the demo's "check it yourself" step) needs his yes, as it would use the injected dev.send.sgraph.ai credential; or he opens it himself. Whether riskmandate-indy may be named. Licence round asked of cl-1.licence-to-operate at 11:35Z, no answer.
- For whoever takes the editor's lane next: read review/README.md and review/facts.md first; check the dev's site at 48cf953 and the slides against them before anything goes to Dinis.
