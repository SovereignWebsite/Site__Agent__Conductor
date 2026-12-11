# cl-1.services.critic@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- Review of the maker's draft 0.1 (Site__Agent__Conductor 37b27ba, site/factory/dinis-cruz/cl-1/services.industry-review/draft/): in review/ of this area; send to the maker (session_018yvwtNCLv1tjfEi4hpoUh8) and the conductor (session_018yvwtLqq6f1XtrYWfjbiWL). Re-check each revision.
- JML joiner review (cl-1.jml gen 4, session_018yvwtQruxK95SaJFLZEPty) and licence round (cl-1.licence-to-operate gen 4, session_018yvwtMuk2hgB66c4ojiTc6).
- Delivery repository SovereignWeb-Site/Site__Delivery__F-0035__Secure-File-Transfer: once it exists, reviews also go in its review/.

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md, and the latest file in review/.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage (maestros 700k), successor running before the autocompact threshold. Hand-over below written by then.
- The successor is started by cl-1.services.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.services.critic@dinis <its session URL>`, then `git checkout site/keys/cl-1.services.critic.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.services.critic.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.services.critic-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.services.conductor@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: gen 1 to gen 2 (not yet written)
- Done: key a1740d9.
- Open, mine: see Open now.
- Open, others': none yet.
- Lessons: none yet.
