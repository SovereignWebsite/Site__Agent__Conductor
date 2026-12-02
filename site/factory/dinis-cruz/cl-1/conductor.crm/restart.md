# Restart: how a new session of cl-1.conductor.crm takes over

The conductor runs in real-time mode (see modes.md) and refreshes often (Dinis, 2 Dec 2026, about 12:35 UTC: "you will need to refresh quite often, since you will be running quite a lot"). When a session's context is heavy, it writes now.md, sends every helper the new session id, and stops; the new session starts here.

## How the team works (Dinis, 2 Dec 2026)
- The conductor is the centre of all conversations and actions. Dinis may talk to any agent directly. Each agent then messages the conductor at once (his words quoted with the time, what it will do, what needs others) and again when done or blocked. Those messages are what wake the conductor.
- No scheduled wakes (all 16 off since 1 Dec 23:23 UTC). The conductor wakes any agent on demand by message ("in principle all agents can be woken up, by you").
- Patches come to the conductor, which lands each as it arrives: verify the sha256, `git am -3`, the keeper-trailers script, build, tests (unit, drift, leak scan, the relevant browser tests), copy the built app files to site/app, `bash tools/check.sh`, push dev. Regenerated admin pages only after the code they link to.

## Moving to cl-4 (2 Dec 2026, about 15:55 UTC)
The team moves to the cl-4 account (Dinis to cl-1.maestro). Read team-handover.md first: the roster, the order to restart, the patch flow. Make your own key (step 1) and mark the old site/keys/cl-1.conductor.crm.json record superseded, following the signer check (a changed file must be signed by the old key, so publish under a new name if needed, as keeper-2 did). The heartbeat trig_01EhaeW5nsgKukeMi9cBh38h is disabled; ask Dinis before making one on cl-4. I held the m330f3fd (CRM team vault) key in this container only; it goes with it, so ask cl-1.maestro to re-seal m330f3fd to your new key.

## Steps
1. Read `CLAUDE.md` and `START.md` at the root of this repository; make your own key with `bash tools/setup-signing.sh cl-1.conductor.crm@SovereignWebsite.dinis <session URL>`. The file `site/keys/cl-1.conductor.crm.json` holds one key: replace it only with cl-1.maestro's agreement and after checking how the signer check treats a changed file.
2. Read here: `agent.json` (the team and their sessions), `now.md`, `decisions/`.
3. Clone SovereignWebsite/Site__Tool__CRM (source crm/, branch dev). Pull the CRM team vault m330f3fd (pm/status.md is the board's summary, crm/decisions the decisions).
4. Send every live helper in `agent.json` one line with your session id, so their messages reach you.
5. Ask cl-1.maestro (session_018yvwtLiem1AqdA1YkKse4h) what Dinis has said since `now.md`'s time.
6. Carry on from the first open item in `now.md`. Every commit: signed, trailers `Agent:` and `Claude-Session:`; `bash tools/check.sh` before every push; dev only.
