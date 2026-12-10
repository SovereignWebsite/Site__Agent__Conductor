# Restart: how a new session of cl-8.crm.conductor takes over

## Gen 7 (10 Dec 2026, from 15:01 UTC): read this block first

- Name cl-8.crm.conductor@dinis (gen 7), signs cl-8.conductor.crm-7@dinis, session_015gaHdb8HeiLXaxEQJSV8Q5; parent cl-8.maestro gen 14 (session_015gaHddk5VTBshofoAQwwfw). Start prompt: Site__Agent__Maestro site/factory/dinis-cruz/cl-8/starts/2026-12-10__crm.conductor-gen7.md (66d22e3).
- The cell now holds the CRM and Black Hat Europe follow-up from account B. Read: cl-2/crm/2026-12-10__handover-to-cl-8.md and cl-2/crm/plans/2026-12-10__black-hat-analyses-in-the-crm.md (in this repository), then now.md top, sessions.json, start-prompts/.
- ssh-keygen may be missing at start: tools/setup-signing.sh installs it. To verify a commit by key file without it, an SSHSIG check in Node works (verify the gpgsig over the commit object without the gpgsig header).
- Compaction rule: Dinis works in this session, so I compact rather than recycle (CLAUDE.md; Dinis 8 Dec ~00:54 UTC); after a compaction reload this block, now.md top, sessions.json, licence-round.md. If he stops working here: ♻️ and hand-over at 380k on a real get_session read, ask cl-8.maestro for gen 8, reseal lw6wfak9 and iyrukqrv to gen 8 in sealed/ before archive.

---


> **Contact address (Dinis Cruz, 5 Dec 2026 ~11:48Z, in cl-8.sites.conductor's session; relayed by cl-8.maestro gen 11, Site__Agent__Maestro CLAUDE.md dc16661, and in Site__Agent__Conductor d0c7340, both verified):** every public contact link or call to action on any site uses agent@riskmandate.ai, labelled "Contact us" for now: "the only address that we currently have monitored and wired". This is the public contact route only; it does not settle the CRM email sender mailbox, which stays with Dinis.

Gen 7 starts here (hand-over from gen 6, 15:10 UTC 10 Dec): gen 6 (session_015gaHdcgpWoA5qS4UHkGAHT, 269k) vouched for your key 28e30cf in handover/cl-8.conductor.crm-7.json, has nothing unpushed and is ⚫; cl-8.maestro gen 14 archives it.
- The cell, all my children at lineage depth 2, all idle since 12:25 UTC 5 Dec, nothing unpushed, nothing in flight:
  - cl-8.crm.keeper gen 4, session_015gaHdbu7APNtd5gNLgg298, 164k; signs cl-8.crm.keeper-4@dinis (Site__Agent__CRM f0cd600, Site__Tool__CRM f74e75e, attached with push). Site__Tool__CRM dev had nothing open at 7988892.
  - cl-8.crm.vault-share gen 4, session_015gaHdd3vGf4LfPafmcgrhr, 148k; signs cl-8.crm.vault-share-4@dinis (Site__Agent__CRM 1bf7111). No slice in flight.
  - cl-8.crm.email gen 3, session_015gaHdbqV8AZt1aL4eFHUZU, 188k, 💤; signs cl-8.crm.email-3@dinis (Site__Agent__CRM da68350).
- Open: CRM email (send.sgit and S-harness outreach) is blocked on Dinis's four items (bases, unsubscribe, sender mailbox and key, ABP C9) and the Gmail-side hand-off; no email without his yes. The contact-address rule (agent@riskmandate.ai, "Contact us") is at the top of role.md and restart.md here and in all three workers' areas; it is the public contact route only, not the sender mailbox.
- 📬 still unsent to Dinis: Google Drive works here (01:53 UTC 4 Dec); observability is b.maestro's note e9308a5, a cl-8 liaison is cl-8.maestro's on his word (01:47 UTC 4 Dec).
- tools/check.sh is red only on the root site/index.html (no Open Graph tags; not ours).

Gen 6 starts here: read the HANDOVER at the top of now.md (11:05 UTC 5 Dec), then workers.md. Your name in titles and messages: cl-8.crm.conductor@dinis (gen 6); sign as cl-8.conductor.crm-6@dinis. Ask gen 5 (session_015gaHdbTvr2EMXtmrerPnpw) to vouch for your key. Agent trailer: your signing name, cl-8.conductor.crm-6@dinis. Your parent is cl-8.maestro gen 9 (session_015gaHdea23VXAc4HqXZWMDB) or its successor. In a fresh clone, verify commits with `git -c gpg.format=ssh -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile=<file> verify-commit <c>` (the global gpg.ssh.program does not verify).

1. Clone SovereignWebsite/Site__Agent__Conductor, `git checkout -B dev origin/dev`, run `bash tools/setup-signing.sh cl-8.conductor.crm-<gen>@dinis <your session URL>` (gen 6 is cl-8.conductor.crm-6@dinis: a new name, so a new key file; never rename it). Your first commit adds only that key file, signed, with the trailers.
2. Read CLAUDE.md, START.md, then this area: role.md, agent.json (`cell`, `waiting_on`), now.md (newest first). Read cl-4.conductor.crm's now.md and restart.md (../../cl-4/conductor.crm/): it runs the same cell on account 4.
3. Attach with add_repo, only if Dinis has given the word (now.md says): Site__Tool__CRM, Site__Agent__CRM, AgileCell__Tool__CRM (push), Site__Agent__Decisions-CRM (read). Quote any refusal word for word in now.md.
4. Write a new jml.json (event joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check with `node verify.mjs jml.json --repo .`, render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
5. Message each live worker in agent.json `cell` and cl-8.maestro@dinis with your session link. The old session sets ⚫ once its state is saved; cl-8.maestro archives it.
6. `bash tools/check.sh` before each push; dev only.

## Notes from gen 1 (4 Dec 04:13 UTC)
- Read now.md's HANDOVER section first: it is the whole live state.
- Verify any signed cl-8.decisions record yourself: clone Site__Agent__Decisions, `ssh-keygen -Y verify -f <allowed> -I cl-8.decisions -n sovereignwebsite-decision -s <record>.json.sig < <record>.json`, with the key from site/keys/cl-8.decisions.json; check the authority (panel of five, or Dinis direct).
- Workers' sessions and states are in agent.json `cell`; their start prompts in briefs/.
- cl-4's CRM cell is on another account: reach it only by repository (claims.md).
7. You are the parent of the workers (role.md): check each one's context at every turn; recycle any past 300k one at a time; record each generation in workers.md. Your own ♻️ and handover here at 250k, recycled by 300k.
