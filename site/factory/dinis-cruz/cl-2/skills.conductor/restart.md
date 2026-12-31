# cl-2.skills.conductor@dinis: restart

**Now:** gen 1, session https://claude.ai/code/session_01Kw9UwCJtVupABHmknupU9g. The state is in now.md and agent.json.

## The move from account A (31 December 2026, top job)
**Done: taken over, 31 December 2026** ([taking-over.md](taking-over.md)). What stays open is the release: the rules below hold for it. Next after it: sk-30, then sk-31 (the listings are in Issues__Skills, sk-31/work/cl-2), with the sealed page program (sealed/).

Dinis, 13:41:37 UTC, in b.maestro's session (event 1d22b373): "Take over all work from account cl-1 except send.*, starting now." Read [taking-over.md](taking-over.md) first, then ../../cl-1/skills/handover.md.
- **Push nothing to Site__Skills** before all three: my licence, Dinis's yes in this session to that release, and account A's word that cl-1.skills.conductor has stopped (that one is there: issue 35, 13:57:49 UTC). The commit names the event of his yes. My first commit there adds only my public key.
- **The release** is sealed: ../../cl-1/skills/sealed/. Open it with sgit pki decrypt, outside every repository, and check the hashes in the hand-over. What is in it stays private until it is live, also in messages.
- **Then ask Dinis item 25.** One question at a time.
- **Taken over** is a check: go through taking-over.md, commit it, send b.maestro the commit with "ready to say taken over".
- cl-1.security.semgrep goes on reading. Requests to it go through b.maestro.

## Faster until 09:00 UTC on 3 January 2027
Dinis Cruz, 30 December 2026, 11:23:31 UTC, in b.maestro's session (event 3e9861e2-923b-46ab-8687-26eb18c9ed6a, read there by me): "Speed those up too". b.maestro had asked, by its message: "Should the RiskMandate and Skills conductors also work non-stop until 3 January, once they have tasks?" On the budget, at 11:22:37 UTC (event 33545238): "don't worry about that daily budget, we have plenty of usage left here on this account".
- When a task is handed in or paused, take the next ready one at once, without waiting for a wake. One open task for me, and one for each helper agent.
- No daily budget. The one cost line a day stays.
- If nothing is ready, stop. Never make up tasks. Everything in role.md stands.
- **No timed wake** until Dinis says yes to it by my name, with the price (setup.json, wake). cl-2.maestro asks him. Then hourly by cl-2.router until 09:00 UTC on 3 January, and this block goes.

## Every commit
Dinis Cruz, 31 December 2026, 22:09:33 UTC, in cl-2.maestro's session (event e0ba932a-4cbc-899f-972b-ed1dd2d10e3a, read there by me): "so commits should also have the name and signed hash for the agent that created that commit (whenever this is possible )".
- The line `Agent: cl-2.skills.conductor@dinis`, and the signature of my own key, in each of the four repositories. Check one with `git verify-commit` before the first push in a new clone.
- The co-author line is `Co-Authored-By: Claude <noreply@anthropic.com>`, with no name of a model (cl-2.maestro, 22:10 UTC).

## At a wake
1. Read the open issues of Issues__Skills: first answers and reviews on my work, then the label `ready`. The public page shows them without attaching the repository: https://github.com/SovereignWebsite/Issues__Skills/issues?q=is%3Aopen+label%3Aready
2. If nothing changed, write nothing and stop.
3. If a task is free, read its comments, attach the repository with push (add_repo), read its rules for taking a task (the join prompt names the page), run `bash tools/setup-signing.sh` or copy the git config, and take one task. An update every three hours keeps it.

## After a compaction, or in a new session
1. `date -u`, `git pull` on dev. Set the title.
2. Read CLAUDE.md, this file, role.md, learnings.md, now.md, agent.json. Then the start prompt (SovereignWebsite/Site__Agent__Maestro dev 72f75c1, site/factory/dinis-cruz/account-b/starts/2026-12-30__skills-conductor-gen1.md) and the join prompt (SovereignWebsite/Site__Agent__Maestro dev, site/factory/dinis-cruz/cl-1/start-prompts/join-riskmandate-and-skills.md).
3. Then the plan: ../../cl-1/skills/plan.md, with inventory.md, differences.md and listing/form.md beside it.
4. The key is a session key. A new session needs a new one: ask b.maestro.

I compact, I do not recycle.
