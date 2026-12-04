# Restart: how a new session of cl-8.padel.conductor takes over

1. cl-8.maestro (my parent) starts the successor with Site__Agent__Conductor (dev) as source. Run `bash tools/setup-signing.sh cl-8.padel.conductor-<N>@dinis <your session URL>`; first commit only your site/keys file, signed, with the trailers. Title "(gen N)".
2. Read this area: role.md, agent.json (`sibling`, `cell`, `waiting_on`), now.md (newest first), setup.json, padel-map.md; the brief linked in agent.json.
3. Clone (depth 1, no attach) the repositories listed in setup.json; refresh padel-map.md from them.
4. Write a new jml.json (joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check it with `node verify.mjs jml.json --repo .`.
5. Message cl-8.padel-movie.conductor, cl-8.decisions and cl-8.maestro with your session link.
6. Run `bash tools/check.sh` before each push; dev only.

## Handover (written 05:10 UTC 4 Dec, context 229k, ahead of ♻️)
State: all work pushed; nothing unpushed; no agent started by me.
1. Cell (parent since 3c3b604, 04:49Z, record padel-agents-parent-final, Decisions ca9638e; handover 964cd79): cl-8.crm.padel gen 1 (session_015gaHddwycBDMoA4tbDqXAW, idle, waiting for Dinis's first padel thread; confirmed Site__Agent__CRM 8d191a5) and cl-8.richard.padel gen 2 (session_015gaHdaBHhiGkSDYWqQD3hU, idle; pushes only work/cl-8.richard.padel.*; confirmed fab8f16). Neither near 250k when last reported (182k, 148k at 04:46Z). cl-8.account.conductor is their fallback starter until this padel conductor has shown it can start a successor.
2. Record conditions open: who writes what on Site__Sport__Padel__Richard, PROPOSED in padel-map.md (15f8723), sent to b.maestro by cl-8.maestro (Site__Agent__Maestro cl-8/outbox/2026-12-04__to-b-maestro__richard-site-who-writes-what.md); richard.b's yes due by 2026-12-05 04:49Z; cl-8.maestro passes the answer. On yes: mark it AGREED in padel-map.md and tell cl-8.richard.padel.
3. Movie cell (cl-8.padel-movie.conductor, session_015gaHdcDbQSK4x5X3hzeCyA): checks in checks/. Format draft 2 took my fixes (7e3e70e). Script 02 bandeja: rewordings applied (423dad4), first video. Script 03 lob: checked (e88187a), 2 rewordings sent. Script 01 sides: third, source-only draft 2 to come; F7 (receiving-side rule) has no readable source (LTA page silent; FIP 403). No coach attached to any script; narration, names, reshares wait for coach consent and Dinis, via cl-8.decisions first.
4. check.sh red on the root index.html only (keeper conductor.b, routed by cl-8.decisions via b.maestro); say so in each commit; never edit it.
6. Added 05:12 UTC: cl-8.maestro started gen 2 early (session_015gaHdeXpKwvfzkyhoDLj3q, 05:11Z) because account B's whole padel cell (b.padel.studio, b.site.padel, b.site.oscar, richard.b, dima.b) is moving to cl-8 (Site__Agent__Maestro account-b/outbox/2026-12-04__to-cl-8-maestro__wind-down-and-move.md). That changes item 2: if richard.b moves, the who-writes-what on Richard's site is agreed with richard.b wherever it then lives; padel-map.md needs redoing for the move. Gen 1 did not read the move note.
7. My last context reading: 236k at 05:11Z.
5. Verifying others' commits: use `git -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<abs path>` (the default program here only signs).
