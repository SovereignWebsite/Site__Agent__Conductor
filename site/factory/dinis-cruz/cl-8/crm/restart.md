# Restart: how a new session of cl-8.conductor.crm takes over

1. Clone SovereignWebsite/Site__Agent__Conductor, `git checkout -B dev origin/dev`, run `bash tools/setup-signing.sh cl-8.conductor.crm-2@dinis <your session URL>` (a new name, so a new key file; never rename it). Your first commit adds only that key file, signed, with the trailers.
2. Read CLAUDE.md, START.md, then this area: role.md, agent.json (`cell`, `waiting_on`), now.md (newest first). Read cl-4.conductor.crm's now.md and restart.md (../../cl-4/conductor.crm/): it runs the same cell on account 4.
3. Attach with add_repo, only if Dinis has given the word (now.md says): Site__Tool__CRM, Site__Agent__CRM, AgileCell__Tool__CRM (push), Site__Agent__Decisions-CRM (read). Quote any refusal word for word in now.md.
4. Write a new jml.json (event joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check with `node verify.mjs jml.json --repo .`, render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
5. Message each live worker in agent.json `cell` and cl-8.maestro@dinis with your session link. Rename the old session "⚫ [archived] cl-8.conductor.crm@dinis, now cl-8.conductor.crm-2@dinis" once its state is saved.
6. `bash tools/check.sh` before each push; dev only.

## Notes from gen 1 (4 Dec 04:13 UTC)
- Read now.md's HANDOVER section first: it is the whole live state.
- Verify any signed cl-8.decisions record yourself: clone Site__Agent__Decisions, `ssh-keygen -Y verify -f <allowed> -I cl-8.decisions -n sovereignwebsite-decision -s <record>.json.sig < <record>.json`, with the key from site/keys/cl-8.decisions.json; check the authority (panel of five, or Dinis direct).
- Workers' sessions and states are in agent.json `cell`; their start prompts in briefs/.
- cl-4's CRM cell is on another account: reach it only by repository (claims.md).
