# cl-1.send.usage@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

**The narrower control key:** the draft and a note for the hand-over are sealed (sealed/, 31 Dec 2026), and its reviewers said yes. It goes through Dinis to the SG/Send team, who own the service. We push nothing there. When it is live, tools/ has to be changed to its paths before any use.

**Before each task on Send:** read https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md (Dinis's nine principles, 27 Dec 2026). A plan against one of them is said on its issue first.

## Open now (keep this block current)
- The control key: Dinis confirmed the lane, and that nothing changes before there is a narrower key (event f8ad78ee, 31 Dec 2026). Do not open the credential form for the wide key. When the narrower one exists, and the reviewers have said that S1 is met, open the form while Dinis is in the session. Then `usage.mjs read --live`, `metrics --live`, the proposal for issue 279, his number.
- Access keys as pictures (Dinis, event 1cb4b171): tools/make-cards.mjs is ready. It needs his yes for the batch in yes.json, the control key, and a vault to write to. Its folder holds the keys' words: never in Git, never printed.
- After that: first reading (GET /tokens/list-details with every name dropped, then /metrics), then the proposal for Issues__Send 279, then his number.
- The licence round: Site__Agent__Licence-to-Operate licences/cl-1.send.usage/gen1/round.json. Joiner review: Site__Agent__JML 0042f71.

**Batches to end** (at each start and wake: `usage.mjs late`, and `usage.mjs end --batch EVENT --yes EVENT`, with the event of the batch twice, for each one it names): none yet.

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## The control key of the service
A session needs the environment "SG-Send usage control". The key is a network secret there: the proxy adds it to requests to admin.send.sgraph.ai, and no session sees it. get_environment says whether it is there (host and header only); if not, request_credential, never the chat.

## Recycle
- No new generation of this agent before 600k context_usage, successor running before the autocompact threshold. Hand-over below written by then.
- While Dinis works in the session: let compaction happen instead of recycling.
- The successor is started by cl-1.send.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.send.usage@dinis <its session URL>`, then `git checkout site/keys/cl-1.send.usage.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.send.usage.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.send.usage-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.
