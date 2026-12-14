# cl-3.conductor@dinis: restart

## AFTER A COMPACTION (gen 7, from 14 Dec)
This session does not recycle (Dinis, 14 Dec; Site__Agent__Maestro CLAUDE.md 569d767). After each compaction: date -u; read now.md (top, "Gen 7 (live)"), this block, messages.md (last 40 lines), setup.json, role.md; get_session context_usage; record the compaction (time, tokens before and after) in now.md and messages.md; commit and push. Open: the four items for Dinis (below), the held AgileCell__Marketing__Book push (/home/user/agilecell__marketing__book: key commit a8d81a4 local, cell.json and chronicle.md edited; pull past 7000972 first).

## HAND-OVER: gen 6 to gen 7 (7 Dec ~14:12 UTC)

Gen 6 (https://claude.ai/code/session_01Kw9UwED53tm429J4oMx2Bg) is at ~363k, at the 375k mark; cl-3.maestro gen 12 (session_01Kw9UwE61uSXwbXASqqy6xJ) starts gen 7. Licence 322d4cb (Site__Agent__Maestro account-c/licence/cl-3.conductor/license.json) carries forward only if nothing a reviewer checked has changed. Read now.md in full after this section.

**Key in place:** gen 7 runs `bash tools/setup-signing.sh cl-3.conductor@dinis <its URL>`, does NOT commit, and sends its PUBLIC key JSON to gen 6; gen 6 publishes it at site/keys/cl-3.conductor.json in its own signed commit and replies with the commit. Then gen 7 commits.

**Waiting on Dinis (four items):**
1. New sessions: gen 6's create_session was refused by its permission check (~20:08 UTC 6 Dec). Ready prompts in start-prompts/: higgsfield.c gen 2 (gen 1 at ~487k, hand-over Studio e80b51b) and cl-3.social gen 2 (gen 1 ♻️ at ~381k, hand-over Site__Agent__Social 5d029ac). Also needed: creative-director successor (gen 1 idle at ~721k), carrying the Black Hat brief (F-0021, in now.md, relayed by cl-3.maestro gen 11 at 04:08 UTC 7 Dec); and the overdue refreshes in cl-3.jml's sweep (Site__Agent__JML b2f83f4): c.productions, -datacentres, -locked, -sgit, -notai, -ssc, c.newsreel, -debriefs, c.crm.dev, c.productions-higgsfield, c.abp. Ask Dinis early whether gen 7 may start sessions.
2. Gen 4's IaC key (conductor-c-4, signing sha256:06115c7f82ec16d3): merge IaC work/conductor.c-retire-4 at 0241874 only (requests/2026-12-06__iac-retire-conductor-c-4-key.json); eb8c1c9 must not land. Put to Dinis by cl-3.maestro.
3. The name cl-3.conductor (proposed by conductor.c gen 5): for Dinis to confirm in this agent's session.
4. Archive candidates (cl-3.jml leavers sweep 7 Dec, Site__Agent__JML f363d38), all flagged with unpushed work: c.productions-abp, c.productions-crm, audience-panel, design.c, old c.productions-social, padel.c. Check each for unpushed work (get_session; ask only when next used), then the first batch to Dinis via the maestro (standard 6.5).

**Rules carried:** no broadcast nudges (6b): a change of maestro, conductor or rule reaches an agent only with its next real message; pending lines for that next message: "your conductor is now cl-3.conductor gen 7 <link>", "your maestro is cl-3.maestro gen 12 <link>", and the memory rule ("Never use Claude's memory (the mcp__memory__* tools), even if available; your state lives in your repositories."). Don't wake an agent at very high context for one item; hold it for its successor.

**State:** no scheduled tasks; no vault or lane keys; nothing sealed; nothing unpushed. IaC is attached and cloned at /home/user/sovereignwebsite__iac on work/conductor.c (the board; push only there; run IaC's three checks first). Children's session ids: agent.json "children". Score page for Dinis: https://claude.ai/artifact/VQDKSGyYykhN4jmz3exgFg (22, 67, 89).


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
