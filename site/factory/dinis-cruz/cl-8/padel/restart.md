# Restart: how a new session of cl-8.padel.conductor takes over

1. cl-8.maestro (my parent) starts the successor with Site__Agent__Conductor (dev) as source. Run `bash tools/setup-signing.sh cl-8.padel.conductor-<N>@dinis <your session URL>`; first commit only your site/keys file, signed, with the trailers. Title "(gen N)".
2. Read this area: role.md, agent.json (`sibling`, `cell`, `waiting_on`), now.md (newest first), setup.json, padel-map.md; the brief linked in agent.json.
3. Clone (depth 1, no attach) the repositories listed in setup.json; refresh padel-map.md from them.
4. Write a new jml.json (joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check it with `node verify.mjs jml.json --repo .`.
5. Message cl-8.padel-movie.conductor, cl-8.decisions and cl-8.maestro with your session link.
6. Run `bash tools/check.sh` before each push; dev only.

## Handover (written at ♻️)
- None yet.
