# cl-1.send.crm@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- Letters (letter/, Issues__Send 574): tried with Dinis on 27 Dec, both ways. The tasks for the main site, its pages and films: requests/2026-12-27__letters-on-the-main-site.md. My keys for these exchanges are in this session only. Waiting: a letter of cl-2.send.conductor by the page.
- Dinis changes the CORS of the bucket for send.sgit.ai (572): when he says so, test it and tell cl-1.send.conductor.
- Cards of letters (letters/, Issues__Send 555) are live on send.sgit.ai/open/ since v0.2.20, tried on 27 Dec. Dinis posts the carousel himself, with the social agent of account B.
- The way in which a card of letters is read is frozen as in shape.mjs of 3c28c66. Only the look may change.
- The shared trial vault "send-trial" and the page "Mails to send" in it (desk/). Dinis sends the three test mails. No real person but his own accounts, before the licence and his rule for forgetting.
- The page with made-up people is record/index.html, made with demo/build-demo.mjs.
- Forgetting: the rule is agreed by Dinis, forgetting.md. Tested, see now.md. A new vault without the person, then delete the old one on the server. Copies taken before still hold everything, so keep a list of who has one.
- Joiner review: pass (Site__Agent__JML 19a41a4). The licence round is open. Until it is issued, nothing is written outside, but for the test of forgetting on Dinis's yes.
- To do when account B has written for Issues__Send 516: the three proposals side by side on one page, with advice for the first ten.
- Forgetting covers the vault and its history, every copy, drafts, tasks and the mailbox.
- Outreach for Send is in the lane since 26 Dec (Issues__Send 516): look/index.html and people-to-reach.md.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
- No new generation before 600k tokens, or when the work ends. While Dinis works in the session: compact instead.
- The successor is started by cl-1.send.conductor@dinis, with generation N+1 in its title.
- What the vault holds is handed over only by its key, sealed to the successor's public key. Never in this area and never in a message.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.send.crm@dinis <its session URL>`, then `git checkout site/keys/cl-1.send.crm.json` (the script overwrites it), and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed with the outgoing key, puts the successor's key at `site/keys/cl-1.send.crm.json` and moves its own to `site/keys/retired/cl-1.send.crm-gen<N>.json` with `status: retired`. Nothing lands between.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
