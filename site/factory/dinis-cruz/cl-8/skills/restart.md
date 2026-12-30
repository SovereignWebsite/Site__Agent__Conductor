# restart: cl-8.skills.conductor@dinis

## Top block (keep current)
- Gen 1, session https://claude.ai/code/session_015gaHdabL4phknKGqmt1E6J, started 2026-12-30T00:00Z by cl-8.maestro gen 15.
- State: set up, no task yet (Issues__Skills empty at 00:02Z). No PRs. No scheduled wake (create_trigger refused; cl-8.maestro: do not retry). cl-8.rm.conductor messages me when Issues__Skills has tasks.
- Next: at each wake, look for issues/<id>/README.md and issues labelled `ready` in SovereignWebsite/Issues__Skills; take one free task (read its comments first), report five lines to cl-8.maestro, then start.

## After compaction or in a new session
1. `date -u`. Read role.md, setup.json, now.md and agent.json in this area.
2. Signing: in a new session run `bash tools/setup-signing.sh cl-8.skills.conductor@dinis <session-url>` (a new session makes a new key: publish it alone first, under a new name if this one is live). After compaction in the same session the key is still there.
3. Workplace: clone https://github.com/SovereignWebsite/Issues__Skills to /home/user/issues__skills (attach with add_repo, push, only to push). Own branches `cl-8/skills-<n>`, pull requests only, never dev or main.
4. Rules: Site__Agent__Conductor CLAUDE.md; Site__Agent__Maestro CLAUDE.md; the join prompt (Site__Agent__Maestro site/factory/dinis-cruz/cl-1/start-prompts/join-riskmandate-and-skills.md) for the yes and the never list.
5. Commit and push your state as you go; conductors compact, they do not recycle.
