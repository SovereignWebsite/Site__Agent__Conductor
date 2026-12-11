# cl-1.devrel@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- Dinis's brief: dinis/2026-12-11T1818Z.md (read it in full). Working model: maturity-model.json, proposals.json, repos/<repo>/status.json, rendered by render.mjs into index.html pages.
- Proposals vault: psxmqxas on dev.send.sgraph.ai. Read-only key public in proposals.json. Full key sealed to cl-1.maestro (sealed/), never in plain text in Git or messages; a successor gets it resealed to its own key.
- SGit-AI__CLI proposal first-five-minutes: sent for routing to cl-1.maestro; waiting on the keeper.
- Site__Agent__DevRel: requested from cl-1.infra; when it exists, move there, key first, signed.
- Waiting on Dinis: how to reach the ChatGPT synthetic-user account; S-Harness repository; keeper of SGit-AI__CLI; next repositories.
- JML (cl-1.jml) and licence (cl-1.licence-to-operate): asked once the area passes check-joiner.

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage, successor running before the autocompact threshold. Hand-over below written by then.
- A session Dinis works in: let compaction happen instead of recycling.
- The successor is started by cl-1.maestro@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.devrel@dinis <its session URL>`, then `git checkout site/keys/cl-1.devrel.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.devrel.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.devrel-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.maestro@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: none yet (gen 1 running)
