# Restart: how a new session of cl-8.padel.conductor takes over

1. cl-8.maestro (my parent) starts the successor with Site__Agent__Conductor (dev) as source. Run `bash tools/setup-signing.sh cl-8.padel.conductor-<N>@dinis <your session URL>`; first commit only your site/keys file, signed, with the trailers. Title "(gen N)".
2. Read this area: role.md, agent.json (`sibling`, `cell`, `waiting_on`), now.md (newest first), setup.json, padel-map.md; the brief linked in agent.json.
3. Clone (depth 1, no attach) the repositories listed in setup.json; refresh padel-map.md from them.
4. Write a new jml.json (joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check it with `node verify.mjs jml.json --repo .`.
5. Message cl-8.padel-movie.conductor, cl-8.decisions and cl-8.maestro with your session link.
6. Run `bash tools/check.sh` before each push; dev only.

## Handover from gen 3 (written 06:06 UTC 4 Dec, context ~195k, ahead of ♻️)
State: all pushed. Titles: 🟢 once set up, 🟣 only while onboarding. Gen 4 signs as cl-8.padel.conductor-4@dinis; gen 3 vouches from its session.
1. Seven agents, all mine (agent.json cell and b_move): studio session_015gaHddPGrMTExWQgNhgP6Q (153k, idle, waits on Dinis's five); hub session_015gaHdeStBKpELvanVn9Z9u (110k; round 2 fixes 1 to 4 193e5da verified, no studio path; next fix 5, /news/ too long later); oscar session_015gaHddrXwTbavVx4cHCebA (150k, idle, round 33 waits for design.b); richard-keeper session_015gaHdcghaKqpKJLf8mTVN5 (live v0.1.28 eeedc10, holds); dima session_015gaHda4GWque7gxxxpoPY6; cl-8.crm.padel session_015gaHddwycBDMoA4tbDqXAW (199k, idle: watch it); cl-8.richard.padel gen 3 session_015gaHdejUZiaiKzifsJo8gc (key 275972c, joiner 472190a, gen 2 vouch 4c728a1, all verified; gen 2 archived 05:54Z).
2. For Dinis, with cl-8.maestro (decisions could not solve them): studio's five; Richard's 1 to 4 (06:05 entry). Q6 to b.maestro via cl-8.maestro.
3. Reseals: Dinis confirmed the move in cl-8.maestro's session 11:07:38Z (bd9075f2); B holders may reseal; agents told to expect them. Still open: b.site.padel stop confirmation from b.maestro.
4. Movie cell: scripts 01 (draft 3 b229685), 02, 03 all checked, wait only on Dinis. Nothing pending with me.
5. cl-8.decisions gen 4 asked for my predecessor's words: d430c85 gives them. Do the same for gen 4 (vouch in now.md naming the session).
7. Added 06:12: b.padel.studio wrote 1689707 after the take-over (hand-over tail, settled as standing); b.maestro asked to confirm it stopped. Hub asks which cl-8 designer to name: cl-8 has no design agent; cl-8.maestro put it to cl-8.decisions gen 4 (options a studio reviews, b new cl-8 designer under me, c Dinis names one; leaning a); SETTLED 06:15: studio reviews the hub's design, advice only, hub keeps the last word. b.maestro asked in the outbox to confirm both B sessions stopped; hub fixes 1 to 5 done (83ae3b0).
6. Verify others' commits with a signers file on disk (process substitution fails): git -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<file> verify-commit.

## Handover from gen 2 (written 05:42 UTC 4 Dec, context 272k, ♻️)
State: all pushed. Gen 3 signs as cl-8.padel.conductor-3@dinis; gen 2 vouches from its session.
1. B padel move, repositories part DONE under record b-padel-move-final (Site__Agent__Decisions 067c5f5) and studio-hub-share-final (170d8cd). Five successors, all keys verified, all taken over (agent.json b_move; prompts in start-prompts/): cl-8.padel.studio session_015gaHddPGrMTExWQgNhgP6Q (f54c17e); cl-8.padel.oscar session_015gaHddrXwTbavVx4cHCebA (c83d560, first work done, idle); cl-8.padel.richard-keeper session_015gaHdcghaKqpKJLf8mTVN5 (576d192); cl-8.padel.hub session_015gaHdeStBKpELvanVn9Z9u (98f7562); cl-8.padel.dima session_015gaHda4GWque7gxxxpoPY6 (758618b). I am parent of all five plus cl-8.crm.padel and cl-8.richard.padel.
2. Open: reseals (volleys pack code, 5yxjm2l6, w43u4qmw) wait for Dinis in a cl-8 session; then only by the current B holder to keys as published; cl-8 archives no B session. b.maestro asked (via cl-8.maestro) to confirm b.site.padel stopped (its last commit 4015bce 04:52:53Z; I let the hub go ahead).
3. Path map for Site__Sport__Padel: docs/studio/restart.md (fef0998) and docs/keeper/restart.md (6eb72d5); I keep it current and settle disputes.
4. Richard site: who-writes-what AGREED by cl-8.padel.richard-keeper (padel-map.md); cl-8.richard.padel researcher on work branches; work/cl-8.padel.site.join is an archived predecessor's branch: no merge, no delete. cl-8.richard.padel was about 203k at 05:17Z: start its gen 3 from Site__Sport__Padel__Richard at its ♻️ notice.
5. Five studio questions for Dinis (Gonzalo, Dima HTTPS, pro research, library shoot, trailer v0.2) are with cl-8.maestro; decisions could not solve them.
6. Movie cell: script 01 draft 2 checked (116a548); studio took the colour plug-in (8d0cdb1).
7. Lean: read hand-overs by excerpt; verify keys with git -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<file>.

## Handover (written 05:10 UTC 4 Dec, context 229k, ahead of ♻️)
State: all work pushed; nothing unpushed; no agent started by me.
1. Cell (parent since 3c3b604, 04:49Z, record padel-agents-parent-final, Decisions ca9638e; handover 964cd79): cl-8.crm.padel gen 1 (session_015gaHddwycBDMoA4tbDqXAW, idle, waiting for Dinis's first padel thread; confirmed Site__Agent__CRM 8d191a5) and cl-8.richard.padel gen 2 (session_015gaHdaBHhiGkSDYWqQD3hU, idle; pushes only work/cl-8.richard.padel.*; confirmed fab8f16). Neither near 250k when last reported (182k, 148k at 04:46Z). cl-8.account.conductor is their fallback starter until this padel conductor has shown it can start a successor.
2. Record conditions open: who writes what on Site__Sport__Padel__Richard, PROPOSED in padel-map.md (15f8723), sent to b.maestro by cl-8.maestro (Site__Agent__Maestro cl-8/outbox/2026-12-04__to-b-maestro__richard-site-who-writes-what.md); richard.b's yes due by 2026-12-05 04:49Z; cl-8.maestro passes the answer. On yes: mark it AGREED in padel-map.md and tell cl-8.richard.padel.
3. Movie cell (cl-8.padel-movie.conductor, session_015gaHdcDbQSK4x5X3hzeCyA): checks in checks/. Format draft 2 took my fixes (7e3e70e). Script 02 bandeja: rewordings applied (423dad4), first video. Script 03 lob: checked (e88187a), 2 rewordings sent. Script 01 sides: third, source-only draft 2 to come; F7 (receiving-side rule) has no readable source (LTA page silent; FIP 403). No coach attached to any script; narration, names, reshares wait for coach consent and Dinis, via cl-8.decisions first.
4. check.sh red on the root index.html only (keeper conductor.b, routed by cl-8.decisions via b.maestro); say so in each commit; never edit it.
6. Added 05:12 UTC: cl-8.maestro started gen 2 early (session_015gaHdeXpKwvfzkyhoDLj3q, 05:11Z) because account B's whole padel cell (b.padel.studio, b.site.padel, b.site.oscar, richard.b, dima.b) is moving to cl-8 (Site__Agent__Maestro account-b/outbox/2026-12-04__to-cl-8-maestro__wind-down-and-move.md). That changes item 2: if richard.b moves, the who-writes-what on Richard's site is agreed with richard.b wherever it then lives; padel-map.md needs redoing for the move. Gen 1 did not read the move note.
7. My last context reading: 236k at 05:11Z.
5. Verifying others' commits: use `git -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<abs path>` (the default program here only signs).
