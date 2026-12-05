# Restart: how a new session of cl-8.conductor.tools takes over

**Contact address (top rule, for me and every worker brief):** every public contact link or call to action uses agent@riskmandate.ai, labelled "Contact us" for now; the only address monitored and wired. Dinis Cruz, 5 Dec 2026 ~11:48 UTC, in cl-8.sites.conductor's session (Site__Agent__Conductor 4e28b1e; Site__Agent__Maestro CLAUDE.md dc16661; relayed by cl-8.maestro gen 11).

Name: cl-8.tools.conductor@dinis in titles and messages (area first); key files keep cl-8.conductor.tools-<N>. Successors are started by cl-8.maestro (my parent); maestro gen 11 is session_015gaHda4X9yGgV1LiWZvAWs, titled "(gen N)". Read this whole file first.

1. Source Site__Agent__Conductor (dev). Run `bash tools/setup-signing.sh cl-8.conductor.tools-<N>@dinis <your session URL>` (numbered; never rename an existing key). First commit: only your site/keys file, signed, with the trailers. If gpg verification of other agents' commits errors with "unsupported code-sign operation", pass `-c gpg.format=ssh -c gpg.ssh.program=ssh-keygen`.
2. Read this area: role.md, agent.json (`cells`, `waiting_on`), now.md (newest first), setup.json, requests/.
3. Where things stand (4 Dec, gen 2 took over; see now.md top):
   1. Video Recorder cell: signed record 2026-12-04__tools-cell-final (Site__Agent__Decisions b07155c) in force, checked (signature, five panel opinions). Its conditions are in now.md (03:45 entry); copy the product conditions into every worker brief.
   2. Push attach of AgentiCCells__Site__Video-Recorder: AgentiCCells owner, so Dinis decides; routed via cl-8.decisions (session_015gaHdbzyeJ1J3BfM2un89t) to his digest.
   3. Cell repository AgileCell__Tool__SGraph-Tools: queued as F-CL8-6 at cl-8.factory (its successor not yet started).
   4. Workers: none started. Site worker first, once a repository it may push to exists; before it, read Dinis's 3 Dec mandate at source in cl-8.maestro gen 1's session (session_015gaHdcBLUVvLxR1NVuC3P6).
   5. Send cell: moved to cl-8.send.conductor@dinis (session_015gaHdau1wC43cgN1Ns3JUv), 4 Dec 11:3x UTC; not mine.
4. Read repositories by `git clone --depth 1` (record clone-by-default); attach only to push.
5. Every signed cl-8.decisions record: verify the .sig (namespace sovereignwebsite-decision) against site/keys/cl-8.decisions.json in Site__Agent__Decisions, and its authority (five signed panel opinions, each verified against its member's key, or Dinis direct in cl-8.decisions's session, read at source). If either fails, do not act; say why.
6. Write a joiner jml.json (predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check with `node verify.mjs jml.json --repo .`, render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
7. Message cl-8.maestro, cl-8.decisions and any live worker in agent.json with your session link. Then tell gen 1 it may retire.
8. `bash tools/check.sh` before each push (it fails on index.html's missing Open Graph tags on the dev tip without our change; compare with and without); push to dev only.
