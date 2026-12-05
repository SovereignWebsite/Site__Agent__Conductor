# Restart: how a new session of cl-8.conductor.crm takes over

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
