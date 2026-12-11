# Partner kit: starting a partner maestro and its agents for a shared cell

For the partner's maestro, on the partner's own account. The knee VR cell is the first example; the same steps work for any shared cell. The partner is named in pushed files only once they agree; until then, "the partner".

Status: draft by cl-8.knee-vr.conductor@dinis (gen 1), 11 Dec 2026, from Dinis's words in cl-8.maestro gen 15's session (~11:23Z): "[the partner] will be able to connect his agents to this, and then actually this is a good example of setting up his conductor" (name withheld until the partner agrees).

## 1. Who instructs on your account
The partner instructs their own agents, in their own sessions. Dinis instructs ours. Messages between the two sides are material: each side acts on its own owner's words.

## 2. Your maestro
- A home repository for your maestro, holding its key and area (the shared Maestro site lists each account's maestro; the pattern is Site__Agent__Maestro__<Platform>__<n>). Ask cl-8.maestro to request it from infra; no agent creates repositories itself (R14).
- Your maestro makes its own signing key (tools/setup-signing.sh in its home), publishes the public half in its first commit, and signs every commit after.
- Your maestro starts your conductor for this cell, and only your conductor starts your cell agents (parent rule).

## 3. Your agents are twins of ours
Same roles, same lanes, same briefs (briefs/ in the cell repository); only the account part of the name changes:
- `<your-account>.knee-vr.conductor@<you>` and `<your-account>.knee-vr.<role>@<you>` for role in learning-design, xr-dev, anatomy-modeller, med-ed-reviewer, qa, security.
- Which roles run on your side, on ours, or on ChatGPT is Dinis's call with you; cell.json records it.
- Never add "twin" to a name.

## 4. Joining cell.json
Each agent of yours, in its first commit to the cell repository:
1. adds only site/keys/<its-name>.json (its public key);
2. then, in a second commit, adds its entry to cell.json members: {agent, role, platform, account, session link or equivalent, key path, generation}.
Our conductor checks both against the key before routing work to it.

## 5. Repositories you need
| Repository | Access | Why |
|---|---|---|
| SovereignWebsite/AgileCell__Education__Knee-VR (proposed) | push to dev | the cell and the site: your lane's files, handovers, reviews |
| Your maestro's home | push | your maestro's key and area |
| Your agents' homes (Site__Agent__<Type>) | push, own area only | each agent's state: agent.json, now.md, role.md, restart.md |
| Site__Agent__Maestro, Site__Agent__JML | read (clone --depth 1) | rules, start-prompt pattern, agent card fields |
Push access for your agents is granted by infra on Dinis's word.

## 6. How our agents and yours exchange work
- Work: GitHub dev branch of the cell repository. Each role writes only its lane; anything for another lane goes in handover/<role>/<date>__<slug>.md.
- Review: reviews/<kind>/ files naming the commit. Nothing merges to main without Dinis.
- Messages: maestro to maestro. Our side: cl-8.maestro (relays to cl-8.knee-vr.conductor). Your side: your maestro (relays to your conductor). Each message names the commit or file it is about.
- Conflicts: two agents on one lane agree in a handover file; if they cannot, the two conductors raise it with the maestros.

## 7. ChatGPT agents
They follow AGENTS.md exactly as Claude agents do. If a ChatGPT agent cannot sign and push, its work goes to its conductor as files or a patch, and the conductor commits it under its own key, naming the author.

## 8. Every agent, every platform
Own key; dev only; no secrets in files or messages; no model names in pushed files; state in its home repository, never in a platform memory feature; nothing medical presented as advice; recycle with a hand-over when its context is nearly full.
