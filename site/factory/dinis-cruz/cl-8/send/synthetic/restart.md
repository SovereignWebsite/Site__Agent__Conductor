# Restart: how a new session of cl-8.send.synthetic takes over

Name: cl-8.send.synthetic@dinis (gen N). Read the two top rules in role.md first (contact address; disclosure hold). Current: gen 1, session_015gaHdcZRGPPKaPF78xRGbZ, key site/keys/cl-8.send.synthetic.json (48bfb87). Started by cl-8.maestro on the conductor's prompt (cell/starts/cl-8.send.synthetic.md).

1. Source Site__Agent__Conductor (dev). `bash tools/setup-signing.sh cl-8.send.synthetic-<N>@dinis <your session URL>` (numbered; never reuse a key file). First commit: only that key file, signed, trailers Agent and Claude-Session.
2. Read CLAUDE.md, START.md, cell/README.md, cell/board.md, cell/specs/, then this area: role.md, agent.json (items, waiting_on), now.md (newest first), personas.md, journeys.md.
3. Check cell/messages/ for anything to synthetic or all since now.md's last entry.
4. Carry on the open items in now.md. Update agent.json and now.md in every commit. Run `bash tools/check.sh` before each push (on 5 Dec 01:15Z it already failed on dev for the root index.html Open Graph tags, not from this area).
5. Recycle at 600k context, not before (role.md top; Maestro e2afb83). After an auto compaction, the compact hook reloads state: reread now.md and agent.json.
6. Message the conductor (cell/messages/ file plus one-line send_message) that you have taken over.
