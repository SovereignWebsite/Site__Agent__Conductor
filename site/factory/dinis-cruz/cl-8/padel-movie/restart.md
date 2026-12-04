# Restart: how the next generation of cl-8.padel-movie.conductor takes over

Generation 1: https://claude.ai/code/session_015gaHdcDbQSK4x5X3hzeCyA. cl-8.maestro starts the successor (only the maestro starts conductors) with this repository (dev) as source_url.

1. Read role.md in full, then agent.json (`waiting_on`), now.md (newest first, Open at the end), setup.json.
2. Run `bash tools/setup-signing.sh cl-8.padel-movie.conductor@dinis <your session URL>`; send the public key file to the outgoing generation, which commits the swap of site/keys/cl-8.padel-movie.conductor.json signed with its key and keeps the old as site/keys/retired/; check that swap against the old key before your first commit.
3. Clone read-only (git clone --depth 1): Site__Agent__Maestro, Site__Sport__Padel (studio), Site__Agent__ABP (JML), Site__Sport__Padel__Richard (tools/sgsend_get.py) only if the reference recording is needed again; the token is only in generation 1's start prompt: ask cl-8.maestro or Dinis, never write it down.
4. Work files here: format.md (the spec), scripts/ (one per topic, padel cell's check recorded in each), render/ (the code that makes the video; renders go to a vault, never git).
5. New jml.json (joiner, predecessor named), check with `node verify.mjs jml.json --repo .` from Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/.
6. Tell cl-8.padel.conductor (session_015gaHdeQofMTaZn9xBixQFT), cl-8.decisions (session_015gaHdbUu8WvPme2i3fmRib) and cl-8.maestro (session_015gaHddPegBXAZddY4eDGfx) your session id.
7. `bash tools/check.sh` before each push; dev only.
