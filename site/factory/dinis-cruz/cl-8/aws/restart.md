# Restart: how a new session of cl-8.conductor.aws takes over

1. Clone SovereignWebsite/Site__Agent__Conductor (dev) and run `bash tools/setup-signing.sh cl-8.conductor.aws@dinis <your session URL>`. Your first commit adds only `site/keys/cl-8.conductor.aws-2.json` (rename the written file and its name, or use a -2 name), signed, with the trailers.
2. Read this area: role.md, agent.json (`cell`, `waiting_on`), now.md (newest first), aws-picture.md.
3. Attach with add_repo (push) and clone dev: Site__Agent__AWS, Site__Platform__AWS, Site__Platform__AWS__Roles. Read-only: AgileCell__Video__AWS-Debrief-01. Quote any refusal word for word in now.md.
4. Write a new jml.json (event joiner, predecessor named) to the agent.jml/1 standard (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check it with `node verify.mjs jml.json --repo .`, render jml.txt with `node site/factory/dinis-cruz/cl-8/jml-ascii.mjs` from Site__Agent__Maestro.
5. Message every live session in agent.json `cell` with your session link, and cl-8.maestro@dinis.
6. Run `bash tools/check.sh` before each push; push to dev only.
