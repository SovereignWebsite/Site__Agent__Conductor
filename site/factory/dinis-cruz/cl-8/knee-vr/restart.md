# Restart: how the next generation of cl-8.knee-vr.conductor takes over

Generation 1: https://claude.ai/code/session_015gaHdd9T9ThFFuX9HRqFe9 (from 11:24 UTC, 11 Dec 2026). cl-8.maestro starts the successor (only the maestro starts conductors) with this repository (dev) as source_url. ♻️ and hand-over here at 600k context_usage, not before (Maestro CLAUDE.md, Dinis 11 Dec 10:44Z). If auto compaction comes first, the SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) reloads state: re-read role.md, agent.json, now.md, setup.json.


## Hand-over from generation 1 (12 Dec 2026 ~11:42Z, about 500k tokens; written ahead of the 600k mark)
State: the cell repository is the source (AgileCell__Education__Knee-VR dev). Live: https://sovereignwebsite.github.io/AgileCell__Education__Knee-VR/ (home, Guided tour of six articles, classroom, MRI walkthrough, explorer, How it was made, Next steps). The build was ChatGPT's patch (09b622b), published at Dinis's word with his consent for his own MRI (30efb85); website and articles are mine (6f9eadd, 41cd575, 995dfcf). Page generator kept outside git in gen 1's scratchpad; edit the HTML directly or rebuild it from the pages.
- Videos: F-0039 in the services factory (Dinis's yes 11:36:26Z in cl-8.services.conductor's session). Brief docs/video/brief.md, end card and descriptions docs/video/posts.md (Dinis: "it's fine"). Studio lead cl-8.services.visualisation gen 2 (session_015gaHdeqHKDVq7fBqpiVtcm); it will ask for facts and captures and send cuts to review against brief section 6. V4 added. Narration: cl-8.elevenlabs (session_015gaHdawW1de4idsur5QQsB), voice Clara V, needs Dinis's yes in its own session. Posting is Dinis's, elsewhere.
- Reviewers: cl-8.knee-vr.qa gen 1 started 11:39Z (session_015gaHddTLvG366C9vA3bMEo), first job the site review; add it to cell.json members once its key is in the cell. Medical-education reviewer: home Site__Agent__Medical-Education-Reviewer asked of infra via cl-8.maestro; start it next (first job B11, the walkthrough wording). Security reviewer after (Site__Agent__Security). Dinis: cost is no concern on these projects.
- Partner: riskmandate-indy push is Dinis's to invite by hand; its maestro's start prompt is in Site__Agent__Maestro site/factory/dinis-cruz/riskmandate-indy/START.md.
- Next from Dinis: his own analysis of his knee for the next walkthrough version (B19); the ChatGPT agent's timeline debrief for V3.
- Licence: R1 met; JML passed; security, accountant re-check and cl-3.abp pending.

1. Read role.md in full, then agent.json (`waiting_on`), now.md (Open at the end), setup.json.
2. Run `bash tools/setup-signing.sh cl-8.knee-vr.conductor@dinis <your session URL>`; send the public key file to the outgoing generation, which commits the swap of site/keys/cl-8.knee-vr.conductor.json signed with its key and keeps the old one in site/keys/retired/. If it has gone, ask cl-8.maestro.
3. Clone read-only (git clone --depth 1 -b dev): Site__Agent__Maestro (CLAUDE.md, your start prompt), Site__Agent__JML (site/tools/agent-card.mjs), Site__Agent__ABP (JML verify.mjs).
4. The cell: SovereignWebsite/AgileCell__Education__Knee-VR (dev) is the source (cell.json, docs/AGENTS.md, docs/briefs/, docs/partner-kit.md); attach it with push, copy this clone's signing config there, publish your key file there alone first.
5. Worker agents: only once the cell repository exists and Dinis has said where each role runs. You are their parent; record each in agent.json agent_generations.
6. New jml.json (joiner, predecessor named); check with `node verify.mjs jml.json --repo .` from Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/.
7. Tell cl-8.maestro your session id. `bash tools/check.sh` before each push (red on the root index.html is known and not ours); dev only.
