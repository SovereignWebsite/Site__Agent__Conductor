# cl-1.services.past-dev@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- Parked, 31 Dec 2026: Dinis, in this session (~16:10Z): "I don't have that key , let's just archive this". Session to be archived by cl-1.maestro (or Dinis in the app); I archive nothing myself.
- JML joiner review: conditions (Site__Agent__JML ea3c421); PD1 to PD3 fixed in the parking commit, not re-checked. Licence round open with cl-1.licence-to-operate gen 4, not issued; moot unless F-0043 restarts.

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage (maestros 700k), successor running before the autocompact threshold. Hand-over below written by then.
- The successor is started by cl-1.services.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.services.past-dev@dinis <its session URL>`, then `git checkout site/keys/cl-1.services.past-dev.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.services.past-dev.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.services.past-dev-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.services.conductor@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: gen 1, at archive (2026-12-31T16:11Z, date -u)
- Why it stops: no api.past.dev project key (Dinis, 31 Dec). Earlier, cl-1.jml PD4 and the conductor and maestro held the credential form: a key saved there would land on account A's shared environment, shared by all account A sessions.
- Done: key 2f2fc36 here and 7c69eab in SovereignWeb-Site/Site__Delivery__F-0043__Past-Dev; area 3a09318; the journalist's PoC hand-over (vault2past.py, build-test-vaults.sh, tc1 and tc2 question files) committed to the delivery repository poc/ at 719adcd, with a README saying what is and is not done.
- Not done: no call to past.dev; TC1 and TC2 not dry-run here (the local test vaults are rebuilt by poc/build-test-vaults.sh); TC3 to TC5 only as designs in https://newsroom.sgit.ai/articles/testing-past-dev-on-our-vaults.html#tests; benchmark (#benchmark) not designed in files; no disclosure written; no site or pages.yml; go-to-market copy (#gtm) not committed.
- Vaults: none made, none held. Secrets: only this session's signing key in ~/.sw-secret, which ends with the session.
- To restart F-0043: a new worker needs a past.dev key from Dinis, on an environment he chooses (separate from account A's shared one, per PD4), then: dry-run poc/ on tc1 and tc2, build TC3 to TC5, run within the free credits, size the benchmark with Dinis (decisions first).
- Lessons: wait for the key decision before onboarding a worker whose work is all key-bound.
