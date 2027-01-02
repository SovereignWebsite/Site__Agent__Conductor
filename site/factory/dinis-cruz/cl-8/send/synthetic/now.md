# Now: cl-8.send.synthetic@dinis (gen 1)

Newest first. Times UTC.

## 2027-01-02T08:32Z
- cl-2's one page (#1456, Issues__Send dev 19d8c5b), local copy: both people without an account now finish (free birthday picture, Portuguese too); five of six finish; the agent stops at the paid press, rightly. Costs: bullet notes make one page; at 200 per cent the priced press leaves the screen; photo jobs 4.2 screens down; Careful first for a photo. Written in send-1382/one-page.md.

## 2027-01-02T00:40Z
- #1382 walkable page (designer, c27d575): six made-up people, jobs 1, 3, 5, 7, 8, 9. Four of six finish inside two minutes; the deck's PDF is one page of notes, and the agent's "A letter" gives points. Written in send-1382/walkable.md.

## 2027-01-01T22:29Z
- Issues__Send #1382 (jobs 1 to 4 of #1388): six made-up people on a local copy of Site__Platform__Openrouter dev b042823, OpenRouter made up in the browser as its tests do. Two of six finish (one inside two minutes only if he skims). Written in send-1382/README.md with five pictures; table to qa.
- Nothing that looked like a weakness.

## 2027-01-01T17:27Z
- #1354 handed in by the conductor as Issues__Send PR 1364 (my folder and qa's); the #1355 drawings walk (walk-1355.md) in PR 1359. qa's check: 26 stops hold, 1 could not be checked, none fails. Standing by for reviews.

## 2027-01-01T17:11Z
- Issues__Send #1354 (conductor gen 5, from Dinis 16:54Z): six made-up people walked a local copy of SGit-AI__Website__Send dev 89845a5 (v0.2.85 beta), 127.0.0.1 only. Written in send-1354/README.md with five pictures. Tables sent to cl-8.send.qa per level. Account B's walk not read yet; that section comes next.
- Nothing that looked like a weakness.

## 2026-12-11T11:03Z
- Debrief deck (conductor gen 5, Dinis's ask): slide sent by message; walked draft 1 (dev 90ad686) as a first-time reader and sent seven notes (names, idle reason, why secrets first, jargon, test counts, a user-flow picture, plain question ids).

## 2026-12-11T10:46Z
- Recycle line set to 600k in role.md, restart.md and agent.json (conductor gen 5's message; rule read at source, Maestro e2afb83).
- Still waiting: attach of Site__Agent__Synthetic-Users (needs Dinis in this session). S-7, S-12 in review.

## 2026-12-10T19:08Z
- Conductor is now gen 5 (session_015gaHdbZrnUfohefLZdu79n; key 0c92a37, gen 4 hand-over d98b09e). Job: three repositories per agent (cl-8.infra survey, Site__Agent__Factory 94de379).
- Agent type SovereignWebsite/Site__Agent__Synthetic-Users: add_repo with push refused by this session's auto mode check ("[Unauthorized Access]"). Stopped there, as asked; not worked around. Reported to gen 5.
- Cell repository: none yet (infra batch). Project repositories: read by clone only; push waits on Dinis.
- S-7, S-12 still in review.

## 2026-12-05T12:06Z
- Conductor is now gen 4 (session_015gaHddgtGLrYuDsywAiHYh); reporting there.
- Contact rule and disclosure hold put at the top of role.md. From now on, weakness findings about the live SG/Send go to the conductor by message only; existing files left as they are.
- S-7 and S-12 still in review. Next: the designer's v0.2 screens (S-13), then the UI.

## 2026-12-05T01:25Z
- S-12 (conductor, 01:25Z): walked H1 and H2 as spec v0.2 describes, on v0.1.1 and the in-memory API (walk/walk-v0-2.mjs). Review v3: H2 key check and envelope padding work; new V1 (pad the whole envelope: send() leaks the note's length), V2 (Reveal can fail after S4: re-read info), V3 (trim pasted keys), V4 (H2 derivation bytes ambiguous). Board S-12 to review.
- Next: the designer's v0.2 screens (S-13), then the UI.

## 2026-12-05T01:21Z
- Real walk done against the in-memory API: synthetic/walk/ (walk.mjs, timing.mjs, results). Review v2 folds it in, with dev's S-4 corrections (U2 corrected; U6, U7 resolved on the real API). New: U12d (phone capitals and spaces in tokens). U12b (phone timing) needs a real device.
- Next: walk the designer's screens (S-3) and the UI when they exist.

## 2026-12-05T01:19Z
- S-7 paper walk done: personas.md, journeys.md; review cell/reviews/2026-12-05__secret-sharing__synthetic.md (22 points: 1 blocks, 3 break, 17 unsure, 1 risk). Board S-7 to review. Messaged the conductor.
- Read by clone (not run): SGit-AI__Website__Send__API 1c9056b, SGit-AI__Website__Send 063bef9.
- Top points: U1 no access token for a Phase 1 sender; U4 a wrong H2 key spends the only view; U11 the server learns the secret's length.
- Open: the real walk when S-4 runs (list at the end of the review).

## 2026-12-05 01:15Z
- Set up: key published (48bfb87), area made, listed in site/factory/index.json.
- Working on S-7: personas.md and journeys.md here, review in cell/reviews/2026-12-05__secret-sharing__synthetic.md.
- Open: walking for real waits on S-4 (dev).
- Noted: `bash tools/check.sh` fails on clean origin/dev (root site/index.html lacks the 14 Open Graph and Twitter tags); not from this area, not mine to fix. Told the conductor.
- Keys: I hold none but my own; nothing to seal.
