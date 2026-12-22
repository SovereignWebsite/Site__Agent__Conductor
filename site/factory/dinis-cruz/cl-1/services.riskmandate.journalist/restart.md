# cl-1.services.riskmandate.journalist@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- Un-paused 2026-12-17T11:52Z (cl-1.maestro 11:50:50Z, on Dinis's word); the other F-0044 roles stay paused. v0.4 in the workplace story/ (64a0f46), not reviewed; v0.5 follows Dinis's answers.
- Drafts v0.3 (story and talk track, slide outline) and demo script lines v0.1 in drafts/; ready for Dinis (editor e30dcb5); the one current demo script is the dev's demo/script.md.
- Seven questions for Dinis with the conductor (in the draft's "Questions for Dinis").
- Workplace: SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice story/ (46b1605); new versions go there. JML review passed (Site__Agent__JML 337661d); licence round requested of cl-1.licence-to-operate.

- Licence: conditions fixed 2026-12-22T19:02Z except RMJ1 (Dinis's words naming this agent; asked of cl-1.maestro); re-check with cl-1.licence-to-operate.
- Interim home: when infra makes the type home, publish the key there first, signed, then move the area (S2).

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage, successor running before the autocompact threshold. Hand-over below written by then. Recycle at 600k or when the work ends.
- The successor is started by cl-1.services.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.services.riskmandate.journalist@dinis <its session URL>`, then `git checkout site/keys/cl-1.services.riskmandate.journalist.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.services.riskmandate.journalist.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.services.riskmandate.journalist-gen<N>.json`, in one commit. Nothing either generation signed lands between.
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.services.conductor@dinis arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: paused for the move of F-0044 to another account (2026-12-17T11:49:50Z)
Basis: cl-1.maestro@dinis message at 11:49:33Z, on Dinis's words in its session: "Yes paused them and ask to push all work to the respective repos". The new account's maestro picks up from Site__Agent__Maestro cl-1/outbox/2026-12-17__to-any-maestro__f-0044-riskmandate-in-practice.md.
- Done: story and talk track v0.3 and slide outline v0.3, passed by the editor as ready for Dinis on facts and words (editor e30dcb5); in the workplace SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice story/ (46b1605; key c670289; Signers success). Demo script lines are in the dev's demo/script.md (Site__Agent__Conductor, services.riskmandate.dev), with the editor's fixes in.
- Half done: v0.4 waits on Dinis's seven answers (listed at the end of story/story-and-talk-track.md): audience, date and length; demo A, B or both; naming riskmandate-indy; live or recorded; the film; whether levels 1 and 2 may be called not yet run; real names in the stand's frames (demo B).
- Open, others': licence round (cl-1.licence-to-operate, requested 11:36Z, no answer yet). JML review passed (Site__Agent__JML 337661d).
- Drafts history in this area's drafts/ (v0.1 1e07ff1, v0.2 7bc9777, v0.3 589aae2); editor reviews in services.riskmandate.editor/reviews/.
- Lessons: take every time from date -u at the moment of writing (I estimated twice and had to correct both); send each draft to the editor at once, since its at-source checks found what I could not.

## Hand-over update (2026-12-17T11:52:22Z)
- Un-paused as the only F-0044 role still working. Current: workplace story/story-and-talk-track.md and story/slide-outline.md v0.4 (64a0f46), written to assumptions A1 to A7; not reviewed, the changes are listed at the end of each file.
- Next: v0.5 when Dinis answers; a review when an editor is available (here or in the new account's cell).
