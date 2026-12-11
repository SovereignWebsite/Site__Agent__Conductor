# cl-1.services.industry-review@dinis: restart

How gen N+1 takes over.

## Recycle
Recycle point: 600000 tokens (setup.json recycle; .agent-setup.md 6.1). At 600k gen N puts ♻️ in its title, brings this file and now.md up to date, and tells cl-1.services.conductor, which starts gen N+1.

## Steps
1. Run `date -u`. Read Site__Agent__Conductor CLAUDE.md, START.md, then this area: role.md, setup.json, agent.json, now.md (newest first), and the start prompt linked in setup.json.
## Key
2. Key swap (6.3), in this order: (a) gen N+1 runs `bash tools/setup-signing.sh cl-1.services.industry-review@dinis <its session URL>` and sends its public key file (public half only) to gen N, or the conductor relays it; (b) gen N, in one commit signed by its own (outgoing) key, moves its key to site/keys/retired/cl-1.services.industry-review-gen<N>.json and publishes gen N+1's key in place; (c) only after that commit is on dev does gen N+1 commit with its key. Same order in the delivery repository's site/keys/. If gen N is gone before (b), the conductor asks cl-1.maestro how to proceed; gen N+1 never publishes over the key itself.
3. Clone the delivery repository (git clone --depth 1 -b dev), check `git remote get-url origin` and the branch, attach it with add_repo push only to push.
4. Carry on from now.md's open items; keep F-0035's state with cl-1.services.conductor. The opinionated view stays a draft until Dinis signs it.

## Hand-over (filled at recycle)
Nothing yet: gen 1 is onboarding.
