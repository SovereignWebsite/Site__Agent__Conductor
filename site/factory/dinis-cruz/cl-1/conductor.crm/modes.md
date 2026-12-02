# Conductor modes: scheduled and real-time

cl-1.conductor.crm runs in one of two modes. Dinis chooses which. The mode in use is written at the top of `now.md`.

## Scheduled mode (1 Dec 2026)
- **What wakes the conductor:** a scheduled task every hour, at minute 47 (trig_01EhaeW5nsgKukeMi9cBh38h), plus messages that happen to arrive.
- **What the agents do:** each has its own scheduled wake and works through its queue. It reports when it has a patch.
- **Who talks to Dinis:** mostly the conductor, in an hourly report.
- **Good for:** long unattended stretches.
- **Weak at:** reacting while Dinis is using the CRM. A fix can wait up to an hour to be seen. Sixteen wakes also spend the account's limit whether or not there is work.

## Real-time mode (Dinis, 2 Dec 2026, about 12:25 to 12:40 UTC)
Dinis's words: "why don't you wake the required agent on demand?", "in principle all agents can be woken up, by you", "we should have a workflow where I can be talking with any agent, which should have instructions to keep you aware of what we are talking about and keep waking you up", "basically you become the center of all conversations and actions".

### What wakes the conductor
- A message from any agent.
- Dinis in the conductor's own session.
- Nothing else. There are no scheduled wakes.

### The first rule: the conductor does as little as possible
Dinis, 2 Dec 2026, about 12:40 UTC: "in this 'real-time' mode it is CRITICAL that you do the least amount of work possible (since we need to keep your context low) ... you are now becoming a real conductor where delegate just about everything (to existing sessions, not sub-agents, unless of course there is a particular use-case where sub-agents ... are the only way to do / check something)".
- The conductor routes, decides the order, asks Dinis, and records his answers. It does not build, review code at length or run test suites itself.
- Work goes to the agents' own sessions, which keep their own context. A subagent is used only for a check that no session can do.
- Landing moves to one keeper session as well (see "Who lands" below). Until it exists, the conductor lands, and keeps each landing to the checklist.

### The agents' rule
Dinis may talk to any agent directly. When he does, that agent:
1. Messages the conductor at once, with his words quoted and the time, what it will do, and anything that needs another agent or a decision.
2. Messages the conductor again when it is done or blocked. That message wakes the conductor.
3. Sends patches to the conductor, as before.

An agent with nothing to do stays quiet.

### The conductor's loop, for each event
1. Read every notification until none remain.
2. Sort the events:
   - Dinis's words become work for the right agent, or a decision for Dinis, asked in his session.
   - A patch gets landed now.
   - A finished piece unblocks the next agent, which the conductor wakes by message.
3. **Land each patch as it arrives:**
   - check the sha256 and that the patch touches crm/** only;
   - review its security points;
   - `git am -3`, then the keeper-trailers script;
   - build and run the tests (unit, drift, leak scan, the browser tests it touches; screenshot tests get a scratch folder);
   - copy the built app files to site/app and run `bash tools/check.sh`;
   - push dev;
   - regenerate the admin pages, only after the code they link to;
   - tell the author and the next agent in line.
4. **Wake an agent** by messaging its session (the ids are in `agent.json`). Give it one clear item, the order of work, and the conditions. Never wake an agent "just in case".
5. **Tell Dinis:**
   - only what changed and what needs him, with links;
   - decisions as a short choice in his session, recommended option first;
   - his answers recorded in the vault (crm/decisions) with his words and the time.

### Refresh
The conductor runs often in this mode, so it refreshes often. When its context is heavy, it:
1. writes `now.md`;
2. starts a new conductor session from `restart.md`;
3. sends every live agent the new session id;
4. stops.

The new session carries on from `now.md`.

### Who lands
A dedicated keeper session can land patches with the checklist above, sign them with its own published key, and report each landing to the conductor in one line. Publishing a new signing key is Dinis's call.

### Safety nets
- **Heartbeat:** one scheduled wake every 4 hours (trig_01EhaeW5nsgKukeMi9cBh38h, minute 23, since 2 Dec 12:41 UTC at Dinis's word). It routes anything waiting, checks for work stuck with no reply and the last CI runs, and otherwise stops.
- **Pausing:** Dinis can pause the team at any time, through the conductor or cl-1.maestro. The conductor then lands nothing new and wakes no one until he says go.
- **Still in force:** the repository's rules (CLAUDE.md, dev only, signed commits, `tools/check.sh` before every push, no keys or tokens printed).

## Switching modes
- **To scheduled:** re-enable the scheduled tasks (cl-1.maestro holds the list of 16). Tell the agents that their own wakes are back.
- **To real-time:** disable the scheduled tasks, then send every live agent the agents' rule above.
- **Either way:** write the mode and the time at the top of `now.md`.

Real-time mode has been in use since 2 Dec 2026, about 12:25 UTC.
