# restart: taking over as cl-2.sovereignweb.qa@dinis

1. Read your start prompt (../sovereignwebsite.conductor/start-prompts/qa-gen1.md), this area's role.md and now.md, and the cell's team.json and plan.md. Read the signing trap in Site__Agent__Maestro site/factory/dinis-cruz/account-b/learnings.md.
2. Run `bash tools/setup-signing.sh cl-2.sovereignweb.qa@dinis <your session URL>` here and in the Site__SovereignWeb__Org clone (add_repo, push). Your key file changes only if signed by the old key, a voucher or infra: ask the old generation to commit your key before it ends, else your conductor, else infra.
3. List open PRs (gh api repos/SovereignWebsite/Site__SovereignWeb__Org/pulls). For each, in landing order: read the editor's comments for a PASS on the current head; run tools/check.sh in a worktree at that head; merge the PRs locally (--no-ff) onto origin/dev and run checkSigners from .github/ci/signers.mjs with the keys from SovereignWebsite__IaC dev team/keys.json (a small node script importing it; personVerified returns null locally).
4. Send your parent one short note per PR; update now.md and agent.json at every wake.
