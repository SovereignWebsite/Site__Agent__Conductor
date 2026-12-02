# cl-1.conductor.crm: now (2 Dec 2026, 15:52 UTC): real-time mode (modes.md)

**Account move (Dinis, to onboarding; onboarding said "about 16:05 UTC" but it reached me at about 15:48 UTC):** "we will need to move this session to another account very soon since we are 91% here". At 15:49 UTC I asked every live helper to write its hand-over into its area first and reply "hand-over at <commit>"; keeper-2 lands hand-overs ahead of code. A new conductor starts from restart.md and sends every helper its session id.

**Hand-overs in (15:51 UTC):** onboarding (keeper-2 60712c2), sherpa d77eb97, pm m330f3fd 7520173582fd, qa 591b212, historian m330f3fd c86411737699, ontologist 9b4e484, design (with keeper-2), llm 8fe63fc. Still to come: admin-dev (6), vault-app, librarian, keeper-2. Container-only keys die with their sessions: successors need new keys and re-seals of m330f3fd (cl-1.maestro), which are Dinis's calls. The pm also has an hourly scheduled task, trig_01Q5b2YDBgYTxke6NHMG4MCe, on this account.

**How the team works (modes.md):** I am the centre; agents tell me when Dinis talks to them and when done or blocked; I do as little as possible; cl-1.crm.keeper-2 (session_018yvwtMAifFyCatBtusfPa6, key site/keys/cl-1.crm.keeper-2.json, added 3adfb99) lands every patch to the checklist. Heartbeat trig_01EhaeW5nsgKukeMi9cBh38h, every 4 hours at minute 23. No exceptions to `tools/check.sh` (I refused one at 15:12 UTC; check.sh now builds the generated pages, 6d8e0db).

## Where things stand (Site__Tool__CRM dev, about bbf1cd3)
- Live today: /team/ (11 profiles, key QRs, conductor infographic 3185c9c), Team link in the public nav (f8c2997: home, how-to, learn, learn/overview), passkey escape valve, private vault flow (org-task0088), feedback v3 (org-task0089), llm's public Ask panel (inert).
- CRM team vault m330f3fd: "things to tidy" at 0 (pm, 15:47 UTC; refs now crm:m330f3fd/<type>/<id>, rule in pm/agent.json).

## In progress
- admin-dev (6), session_018yvwtPNwfnspi43J2yGCji, top priority, to design's 15:45 UTC spec, from Dinis's use at 15:35 to 16:00 UTC: (1) Share it step 2 lists every key the browser knows (all held vaults, /team/, the register), merged by fingerprint, with where known from; even ?share=m330f3fd shows "Nobody yet" today; (2) the trail grows "Make a vault" per step: fixed "You > Make a vault (Step N of 3)"; (3) the header shows the open vault, not the one being shared. Patch to keeper-2, design checks live.

## Waiting on Dinis
1. Public Ask: may page({ ask: true }) turn the Ask panel on for every visitor? Keeper-2 holds that line until he says yes.
2. Is "dinis.cruz" sha256:db7f79fdd87e030a his key (feedback recipients pin)?
3. May cl-1.maestro hand the feedback lane (zxehwe8t) key to the pm, sealed, so feedback can be read? Recommended yes.
4. Onboarding's key (sha256:950adceec035da7a) and its sealed m330f3fd copy die with its container: a new onboarding key to publish and m330f3fd to re-share are his calls.
5. Also open: org-dec00046 (shared token issuer), org-dec00033, org-dec00020, the WhatsApp note, org-task0086, photos and member details for /team/, whether he likes the conductor infographic (then design does the other agents).

## Team
Live sessions are in agent.json (admin-dev (6) is the current admin-dev). Keeper-2 is session_018yvwtMAifFyCatBtusfPa6; the first keeper (session_018yvwtQh2dYczBUWMhkf39B) has stopped.
