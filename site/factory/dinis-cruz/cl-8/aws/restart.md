# Restart: how a new session of cl-8.conductor.aws takes over

Generations: see agent.json `generations` (gen 1 session_015gaHddXbuY55ww7xDEEZis, gen 2 session_015gaHdaDUQUAkjchynTGfhK). Only my parent (cl-8.maestro) starts my successor.

1. `git checkout -B dev origin/dev`, then `bash tools/setup-signing.sh cl-8.conductor.aws@dinis <your session URL>`. The predecessor first marks its key file `"status": "superseded"` and pushes; then your first commit adds only your key file, signed, with the trailers. The signer check reads only site/keys/cl-8.conductor.aws.json or site/keys/cl-8.conductor.aws@dinis.json: use whichever the predecessor's key does not hold (gen 2 holds the full-id one; gen 3 overwrites cl-8.conductor.aws.json only after gen 2's is superseded, else uses the other). Never a -2 name.
2. Read this area: role.md, agent.json (`cell`, `generations`), now.md (hand-over first, then newest first), aws-picture.md, broker.md, restart-practice-2026-12-04.md.
3. Read other repositories with `git clone --depth 1` (Site__Agent__AWS, Site__Platform__AWS, Site__Platform__AWS__Roles, AgileCell__Video__AWS-Debrief-01), no attach; attach (add_repo push) only to push there. Quote any refusal word for word in now.md and do not route round it.
4. Write a new jml.json (joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check with `node verify.mjs jml.json --repo .`, render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
5. Tell the predecessor, cl-8.decisions and cl-8.maestro your session id.
6. Check your context (get_session) at every turn start: ♻️ and a hand-over here at 250k, recycled by 300k. Check each cell agent's context too; start the successor of any past 300k, one at a time (agent repository Site__Agent__AWS dev as source_url, its restart.md, title "<health> <activity> <role> <name> (gen N)"), check it set up, do the final checks, have the old one set ⚫ and push, then archive it. Record every generation in agent.json.
7. Run `bash tools/check.sh` before each push; push to dev only.
