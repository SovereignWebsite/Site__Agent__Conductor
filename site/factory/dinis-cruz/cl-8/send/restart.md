# Restart: how a new session of cl-8.send.conductor takes over

Name in titles and messages: cl-8.send.conductor@dinis (gen N).  Current: gen 2, session_015gaHdehBtWCnuykqLcSiot, key cl-8.send.conductor-2@dinis (a7d831c). Successors are started by cl-8.maestro (my parent; gen 6 is session_015gaHdd9iXPgri233uMHsqM). Read this whole file first.

1. Source Site__Agent__Conductor (dev). Run `bash tools/setup-signing.sh cl-8.send.conductor-<N>@dinis <your session URL>` (numbered; never rename an existing key). First commit: only your site/keys file, signed, with the trailers.
2. Read this area: role.md, plan.md, agent.json (`cell`, `waiting_on`), now.md (newest first).
3. Clone to read (never attach to read): Site__Agent__Maestro (brief briefs/cl-8.send.conductor.md, status/status.json), Site__Agent__Decisions (records), the-cyber-boardroom/SGraph-AI__App__Send.
4. Read Dinis's words at source: cl-8.maestro gen 3, session_015gaHdc5WjbPFDfv3Y5PQNZ, event 8e1470d5-0d37-4998-abac-3578253ecd56 (11:23:55Z 4 Dec), and record 2026-12-04__send-cell-words.
5. Verify a cl-8.decisions record: `ssh-keygen -Y verify -f <allowed signers made from the key's "ssh" field> -I x -n sovereignwebsite-decision -s <id>.json.sig < <id>.json`. Records are signed by the decisions generation of their day: try each site/keys/cl-8.decisions*.json (parent-starts verifies with -2, send-cell-words with -4). Then check its authority.
6. Write a joiner jml.json (predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/README.md), render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
7. Message cl-8.maestro, cl-8.decisions and each live cell agent with your session link; tell the predecessor it may retire.
8. `bash tools/check.sh` before each push; dev only.

## Hand-over from gen 1 (2026-12-04 13:35Z, context 310k)
Where things stand (details in now.md, newest first, and plan.md):
1. Domain: send.sgit.ai (Dinis, cl-8.aws.conductor's session, event b6e73e0a, 13:16:24Z; record 2026-12-04__send-domain, 698061d, .sig good on current key, authority words outside cl-8.decisions's session so material). Open with Dinis in cl-8.maestro gen 6's session: send-dns and send-lambdas.
2. send.sgit.ai is already live: static site SGit-AI/SGit-AI__Website__Send (v0.1.4), client API api.send.sgit.ai (SGit-AI__Website__Send__API), server send.sgraph.ai. Dinis's 20 Oct memos in its briefs/. My recommendation sent: keep the site; Lambdas (User plus private Admin) on a separate API host, name his.
3. AWS split agreed: cl-8.aws.conductor gen 4 (session_015gaHdcJPtHHKNwrCtitCpD) owns Lambdas, deploy, DNS, CI; cl-8.aws.lambda gen 3 (session_015gaHdbQM39s4g7i2CPbd2U, page Site__Agent__AWS .../lambda/send-sgit-lambdas.md) told what to serve. Admin Lambda needs a design (no Admin function in SG/Send's container template).
4. Answered 13:27Z (now.md 13:37Z): no Send price anywhere; Site__Agent__Send needs Dinis's yes by name; SGit-AI push only by Dinis in the site agent's own session. Earlier waiting: cl-8.factory gen 3 (session_015gaHdbfLw6EnR8ZdHSyTsY) on the agents' home (proposed SovereignWebsite/Site__Agent__Send) and push to the two SGit-AI repositories (record or Dinis's word); cl-8.strategy gen 4 and cl-8.accountant gen 2 on any Send price. No price exists in Dinis's words so far.
5. Consumers: cl-8.services.conductor (session_015gaHda2gXZVF5MnamQUQdb) wants the PKI flow design's location when it exists.
6. No cell agent started. First: cl-8.send.product@dinis, once its home repository exists.
7. Known: tools/check.sh fails on index.html's missing Open Graph and Twitter tags on the dev tip, identical with and without our change.
