# cl-3.conductor@dinis: restart

How a new session of me takes over.

1. Read CLAUDE.md here, this area (role.md, now.md, agent.json, setup.json), then SovereignWebsite__IaC work/conductor.c board/conductor.c/restart.md (top hand-over and lessons) and status.json.
2. Key: the outgoing generation moves site/keys/cl-3.conductor.json to site/keys/retired/ in its own signed commit before it stops; the successor runs `bash tools/setup-signing.sh cl-3.conductor@dinis <session-url>` and commits only its new key file.
3. Title model: "<health> <activity> 🧭 cl-3.conductor@dinis (gen N)". Recycle at 375k (get_session context_usage); ♻️ and a hand-over here.
4. Tell every child and regular correspondent the new link at once; set the old title to [archived] when it stops.

No scheduled tasks. Nothing held only in session.

## Open at hand-over (keep current; gen 6 at ~296k on 7 Dec 00:27 UTC)
- now.md holds the live list. Pending on Dinis: higgsfield.c gen 2's start (prompt in start-prompts/), the gen 4 IaC key retirement (requests/), the name, the refreshes in cl-3.jml's sweep (Site__Agent__JML b2f83f4). Apply sweep fixes to an agent only when it is next used.
- Blocked: create_session is refused by gen 6's permission check, so no successor can be started from here (higgsfield.c gen 2, cl-3.social gen 2, the sweep's overdue agents). A successor of mine should ask Dinis early whether its session may start sessions.
- Archive candidates (sweep f363d38): c.productions-abp, c.productions-crm, audience-panel, design.c, old c.productions-social, padel.c: check unpushed work first; first batch to Dinis via the maestro.
- Maestro now: cl-3.maestro gen 12 (session_01Kw9UwE61uSXwbXASqqy6xJ). Children told only when next used (standard 6b).
- Keys: only this session's signing key (ends with the session; move site/keys/cl-3.conductor.json to the successor's key in place in a signed commit). No vault or lane keys, nothing sealed. No scheduled tasks.
