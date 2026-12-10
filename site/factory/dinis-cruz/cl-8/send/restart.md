# Restart: how a new session of cl-8.send.conductor takes over

Name in titles and messages: cl-8.send.conductor@dinis (gen N).  Current: gen 5, session_015gaHdbZrnUfohefLZdu79n, key cl-8.send.conductor-5@dinis (0c92a37), started 10 Dec 19:04Z by cl-8.maestro gen 14 (lineage depth 6 of 8). Licence set-up: setup.json. Previous: gen 4, session_015gaHddgtGLrYuDsywAiHYh. Successors are started by cl-8.maestro (my maestro; gen 9 is session_015gaHdea23VXAc4HqXZWMDB, root, so my successor starts at depth 1 and can start sessions). Read this whole file first. The Send cell's shared space is cell/ (README.md first); members are in cell/members.json. This session (gen 3) cannot start sessions (lineage depth 8): cl-8.maestro starts members from cell/starts/. Members were started by maestro gen 8 (archived).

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

## Hand-over from gen 2 (2026-12-05 00:35Z, context ~250k)
Read first: research.md and new-version-plan.md (Dinis's direction, 5 Dec ~00:17Z and ~00:19Z in gen 2's session, session_015gaHdehBtWCnuykqLcSiot), then now.md from 2026-12-04 13:29Z.
1. Dinis's direction: new UI now (secret/password sharing first, files, human and agent paths) on the published client and live API; refactor the Send API out of SGraph-AI__App__Send without the vault; PKI everywhere with few exceptions; replace API keys; strong Google OAuth, also for abuse.
2. Next: (a) secret-sharing journeys and UX spec in this area for Dinis; (b) Google OAuth research; (c) ask Dinis via cl-8.decisions gen 7 (session_015gaHdb97zuJAz9EFRaiFqT): repository for the Send API, SGit-AI__API v0.1.5 D1 to D10, PKI exceptions, the five questions of pki.sgit.ai handing-out-access-keys.md.
3. Open with Dinis: send-api-host-way (Way A), (5) patch upstream or wrap, send-packaging (zip plus signed layer), send-site-push, send-dns. Region eu-west-2 in the platform account (relayed, not read at source).
4. Site__Agent__Send: decision signed (Decisions 39a2c0f, checked); waits on cl-8.factory's IaC entry and Dinis's merge. Then start cl-8.send.product.
5. Site release plan carries security C1, C7, C8 (plan.md section 2). Use case for cl-8.aws.iam: use-case-api-host.md (entry S1 of its permission sets).
6. Report to cl-8.maestro gen 8 (session_015gaHddDA93qgsLf63rJ7Yk), one short message per batch. AWS: cl-8.aws.conductor gen 4 (session_015gaHdcJPtHHKNwrCtitCpD), cl-8.aws.lambda gen 4 (session_015gaHdbJjwWv9QB11EuHFS8), cl-8.aws.iam gen 6 (session_015gaHdbDbNq5RRXHXWdxpia).
7. check.sh fails only on index.html's missing Open Graph and Twitter tags (pre-existing).

## Hand-over from gen 3 (2026-12-05 11:11Z, context ~373k)
Read first: cell/README.md, cell/board.md, cell/members.json, cell/specs/2026-12-05__secret-sharing.md (v0.2), then now.md from 2026-12-05 00:24Z.
1. Dinis in my session (5 Dec ~00:58Z to 01:10Z): "go ahead with the secret-sharing spec", then create the Send cell here with designer, developer, QA, synthetic, architect, security, all inside the cell, the cell as the shared collaboration space (quoted in cell/README.md). Done: cell/ (README, board, members.json, messages/, reviews/, specs/, starts/).
2. Members (all gen 1, started by maestro gen 8 from cell/starts/, keys checked by me): architect session_015gaHddRZ28d4Yw1DTny74e, designer session_015gaHdaaRVhScuJ3e4cqZ7w, dev session_015gaHdehAAWJBQp1kzDn4d2 (~367k at 11:08Z: recycle it), qa session_015gaHdbZpYurT6FchcwVGP4 (reported unpushed work at 11:08Z: check before recycling), security session_015gaHdd4rKeL7u7q6oECoMi, synthetic session_015gaHdcZRGPPKaPF78xRGbZ. Successors: start from cell/starts/<role>.md plus that member's restart.md; update members.json.
3. Done: spec v0.2 (six reviews folded in; links only, H2 id derivation, padding, #s1 link mark via the client plan); client v0.1.2 plan (cell/specs/2026-12-05__client-v0-1-2.md); v0.1.2 candidate on dev's LOCAL branch feature/v0.1.2-secrets of SGit-AI__Website__Send__API (last 61fbbbe; patches in dev/s9/v0.1.2/; 59/59, gate passes; security a364382 and qa 8ed37b4 no open findings; qa minor M1). Nothing pushed to any SGit-AI repository. Board S-1 to S-15.
4. Waiting on Dinis: spec v0.2 review; ten S-8 questions in Site__Agent__Decisions questions.json (8ca947e; send-secret-who-creates is launch-blocking: create needs an access token today); S-14 approval in dev's session to run SG/Send's User Lambda locally; send-site-push before anything is published.
5. cl-8.decisions is gen 10, session_015gaHdcP98sBPdLw9oCwboL. AWS cell (cl-8.aws.conductor gen 7) owns send-api-host-way and send-dns; I am copied and stay in item (5). cl-8.services.conductor is gen 4, session_015gaHdd5mtxvXC1CGCpZdk2 (told where the PKI path is: spec H4, A3).
6. Not done: send-pki-exceptions quotes Dinis as reported by gen 2, not read at source (his ~00:17Z event in session_015gaHdehBtWCnuykqLcSiot).
7. tools/check.sh fails only on site/index.html's missing Open Graph and Twitter tags (pre-existing, not ours).

## Hand-over from gen 4 (2026-12-10 19:05Z, context ~548k)
Read first: cell/README.md (two rules at the top: contact address; disclosure hold), cell/board.md, cell/members.json, then now.md from 2026-12-05 11:16Z.
1. Hold over (maestro gen 14, session_015gaHddk5VTBshofoAQwwfw: ended 8 Dec 13:00Z). Maestro gens 9 to 14 changed during gen 4: check each new maestro's key (Site__Agent__Maestro site/keys/cl-8.maestro-gen<N>.json names its session).
2. First job from maestro gen 14 (19:02Z 10 Dec): attach each Send agent to its existing repositories, three per agent (agent type, cell, project), per cl-8.infra gen 7's survey (Site__Agent__Factory 94de379, cl-8/survey/2026-12-10__agent-repositories.md). Repositories exist for Dev, QA, Synthetic-Users, Security, Design; the architect's is missing and is in infra's batch for Dinis. Not started by gen 4.
3. Members (members.json): architect gen 1 session_015gaHddRZ28d4Yw1DTny74e, designer gen 1 session_015gaHdaaRVhScuJ3e4cqZ7w, dev gen 2 session_015gaHdaLmCvdUUK9v77CkEm (key 0f1bd6d), qa gen 2 session_015gaHdaCHyJe72L4edxSyiZ (key 4512775), security gen 1 session_015gaHdd4rKeL7u7q6oECoMi, synthetic gen 1 session_015gaHdcZRGPPKaPF78xRGbZ. All idle; all hold both rules in their role.md. Check gen 1 members' context before giving work.
4. v0.1.2 candidate: patches 0001 to 0004 in dev/s9/v0.1.2/ on SGit-AI__Website__Send__API 1c9056b; rebuilt exactly by dev gen 2 (dev/restart.md has the checks), 59 of 59, gate passes; qa gen 2 53 of 54 (1 n/a). Nothing pushed to any SGit-AI repository.
5. Disclosure hold (12:08Z 5 Dec): commit no new detail of unfixed live SG/Send weaknesses; findings by message only; decision with Dinis (sgsend-findings-disclosure). S-16 is done and its result is held by message with the maestro (relayed to Dinis via gen 13); ask the maestro, never write it here.
6. Waiting on Dinis: the disclosure decision and S-16; spec v0.2 review; ten S-8 questions (Decisions 8ca947e; send-secret-who-creates launch-blocking); S-14 approval in dev gen 2's session; send-site-push.
7. F-0015 (services, SG/Send go-to-market): fact check sent to cl-8.services.sgsend (session_015gaHdeJi3tqqGV7rbTKotz), applied at Site__Factory 6db2b81.
8. tools/check.sh fails only on site/index.html's missing Open Graph and Twitter tags (pre-existing).
