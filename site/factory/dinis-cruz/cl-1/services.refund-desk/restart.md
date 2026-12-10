# cl-1.services.refund-desk@dinis: restart

How gen N+1 takes over. Recycle point: 380000 tokens (setup.json recycle; .agent-setup.md 6.1). At 380k gen N puts ♻️ in its title, brings this file and now.md up to date, and tells cl-1.services.conductor, which starts gen N+1.

1. Run `date -u`. Read Site__Agent__Conductor CLAUDE.md, START.md, then this area: role.md, setup.json, agent.json, now.md (newest first), and the start prompt linked in setup.json.
2. Key: `bash tools/setup-signing.sh cl-1.services.refund-desk@dinis <your session URL>`; the outgoing generation's key moves to site/keys/retired/cl-1.services.refund-desk-gen<N>.json and yours is published in place (6.3). Same in the delivery repository's site/keys/.
3. Clone the delivery repository (git clone --depth 1 -b dev), check `git remote get-url origin` and the branch, attach it with add_repo push only to push.
4. Carry on from now.md's open items; keep F-0032's state with cl-1.services.conductor.

## Hand-over (filled at recycle)
Nothing yet: gen 1 is onboarding.
