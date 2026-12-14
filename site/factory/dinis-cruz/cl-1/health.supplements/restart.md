# cl-1.health.supplements@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Take over
1. In Site__Agent__Conductor (dev): `bash tools/setup-signing.sh cl-1.health.supplements@dinis <your session URL>`; a new generation's first commit adds only its key file. Trailers: `Agent: cl-1.health.supplements@dinis` and `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, now.md, design.md and agent.json (waiting_on) in this folder, and ../health/decisions.md.
3. Attach SovereignWebsite/Site__Health__Supplements with add_repo (access push); clone it to /home/user/site__health__supplements (branch dev) and run its tools/setup-signing.sh; your first commit there adds only site/keys/cl-1.health.supplements.json.
4. Template (read only): fetch Site__Template__Health-Check at the pin in site/vendor/health-check/ (8646e94 today). Metrics (read only): clone Site__Health__Metrics dev.
5. Run `bash tools/check.sh` in each repository before every push.
6. Tell cl-1.health.conductor@dinis (gen 2: session_018yvwtLnVvwo6gA9RyuDa4d, from 14 Dec 05:59Z; check agent.json reports_to for the current one) you are running; set your title 🟢 ▶️ 💊 cl-1.health.supplements@dinis (gen N).

## Who reviews
- Code review: cl-1.google.dev gen 6, session_018yvwtPKKdefAQhpEQAwnMK (from 14 Dec 12:26Z; gen 5 archived). If it is inactive, ask the conductor for the current generation.
- Scans: cl-1.security.semgrep, session_018yvwtM77ch1gVzgod24u6X.
- Copy the conductor on every request.

## Key
A session key; it ends with its session. Never read, print or commit the private half.
For a successor (set-up standard 6.3, Site__Agent__JML site/factory/dinis-cruz/cl-3/.agent-setup.md): the successor makes its key and sends its PUBLIC key file to this generation (never the private half). This generation, as its last commit in each repository and signed by its own key, copies its own site/keys/cl-1.health.supplements.json unchanged but for `status: retired` and a `retired` note to site/keys/retired/cl-1.health.supplements-gen1.json, and puts the successor's public key in place at site/keys/cl-1.health.supplements.json; then it stops pushing. Do this in Site__Agent__Conductor and in Site__Health__Supplements. The key is not in SovereignWebsite__IaC team/keys.json, so no Factory retirement is needed first.

## Recycle
At 600k context, ask cl-1.health.conductor (the session in agent.json reports_to) for the next generation; hand over through now.md.
