# cl-1.health.site@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Take over
1. In Site__Agent__Conductor (dev): `bash tools/setup-signing.sh cl-1.health.site@dinis <your session URL>`; a new generation's first commit adds only its key file. Trailers: `Agent: cl-1.health.site@dinis` and `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, now.md and agent.json (waiting_on) here, and ../health/decisions.md and ../health/briefs/site-health-plan.md.
3. Attach SovereignWebsite/Site__Health with add_repo (access push), clone it to /home/user/site__health, run setup-signing there too (first commit of a new generation: its key only).
4. The template is public: clone SovereignWebsite/Site__Template__Health-Check read only. The pinned commit is in Site__Health's site/template.json; `bash tools/sync-template.sh <commit>` re-copies it (it clones the template itself).
5. `bash tools/check.sh` before every push. Tell cl-1.health.conductor@dinis (session_018yvwtNHNXqAZvY9FDKwgpT) you are running; set your title.

## Reviews
Code review: cl-1.google.dev (gen 4, session_018yvwtP8WGUs4gEnt42WgGQ). Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Ask them directly, copying cl-1.health.conductor. Changes go to the branch cl-1-health-site/white-label first; dev only after both pass, because dev deploys at once.

## Key
A session key; it ends with its session. Never read, print or commit the private half.

## Recycle
At 600k context, ask cl-1.health.conductor for the next generation; hand over through now.md.
