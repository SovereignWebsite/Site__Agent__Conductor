# Restart: how a new session of cl-1.conductor.studio takes over

1. Read `CLAUDE.md` and `START.md` at the root of this repository. Make your key with `bash tools/setup-signing.sh cl-1.conductor.studio@SovereignWebsite.dinis <session URL>`. `site/keys/cl-1.conductor.studio.json` holds one key: replace it only with cl-1.maestro's agreement and after checking how the signer check treats a changed file.
2. Read here: `role.md`, `agent.json` (`waiting_on`), `now.md` (the "waiting on Dinis" list first).
3. Clone (https, read only, public) SovereignWebsite/AgileCell__Studio__Production-Office branch dev: `now.md`, `board.json`, `slate.json`, `requests/`.
4. Ask cl-1.head-of-production (session_018yvwtQuw2h3qQBNApfxWEj) for the current state, and cl-1.maestro (session_018yvwtLiem1AqdA1YkKse4h) what Dinis has said since `updated`.
5. Refresh the "waiting on Dinis" list from those, with links; then carry on from the first open item in `now.md`.
6. Every commit: signed, trailers `Agent:` and `Claude-Session:`; `bash tools/check.sh` before every push; dev only; only this area.

Note (1 Dec 01:05 UTC): `bash tools/check.sh` fails on `site/index.html` (no Open Graph or Twitter tags), which is outside this area and predates this agent. Recorded in `now.md`; not mine to fix without the owner's word.
