# Restart: how a new session of cl-1.conductor.crm takes over

1. Read `CLAUDE.md` and `START.md` at the root of this repository; make your own key with `bash tools/setup-signing.sh cl-1.conductor.crm@SovereignWebsite.dinis <session URL>`. The file `site/keys/cl-1.conductor.crm.json` holds one key: replace it only with cl-1.maestro's agreement and after checking how the signer check treats a changed file.
2. Read here: `agent.json` (`waiting_on`), `now.md`, `decisions/`.
3. Clone (https, read only) AgentiCCells/AgentiCCells__Cell__Email branch work/crm.dev.a; read the tail of `crm/notes/log.md` (cl-2.crm.dev keeps it).
4. Ask cl-1.maestro (session_018yvwtLiem1AqdA1YkKse4h) what Dinis has answered since `updated`.
5. Carry on from the first open item in `now.md`. Every commit: signed, trailers `Agent:` and `Claude-Session:`; `bash tools/check.sh` before every push; dev only.
