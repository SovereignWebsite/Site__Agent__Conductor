# Restart: how a new session of cl-8.conductor.account takes over

The successor is "cl-8.conductor.account@dinis (2)" (titles keep the number), started by cl-8.maestro (only the maestro starts conductors), with SovereignWebsite/Site__Agent__Conductor (dev) as source_url. Rules in force are in role.md; read it in full first. Recycle by 300k used tokens (signed record 2026-12-04__no-auto-compaction).

1. Clone SovereignWebsite/Site__Agent__Conductor (dev) and run `bash tools/setup-signing.sh cl-8.conductor.account@dinis <your session URL>`. Your first commit adds only your key file (use a -2 name, e.g. `site/keys/cl-8.conductor.account-2.json`), signed, with the trailers.
2. Read this area: role.md, agent.json (`governance`, `waiting_on`), now.md (newest first), setup.json. Your brief: https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-8/briefs/cl-8.conductor.account.md
3. Clone read-only (public): Site__Agent__Decisions (the request `site/factory/dinis-cruz/cl-8/requests/2026-12-03__cl-8-governance-panel.json` and `team.md`), Site__Agent__Maestro, Site__Agent__ABP. Quote any refusal word for word in now.md.
4. Write a new jml.json (event joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP `site/factory/dinis-cruz/account-d/jml/`), check it with `node verify.mjs jml.json --repo .`, render jml.txt with Site__Agent__Maestro `site/factory/dinis-cruz/cl-8/jml-ascii.mjs`.
5. Message every live session in agent.json `governance` with your session link, and cl-8.maestro@dinis. Set your title (`<health> <activity> [📬] 🧭 cl-8.conductor.account@dinis (2)`).
7. Open handover items are in now.md under Open; cl-8.jml's request to start its successor is there.
6. Run `bash tools/check.sh` before each push (on 3 Dec it fails on dev for index.html's Open Graph and Twitter tags, not from this area); push to dev only.
