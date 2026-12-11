# cl-3.promptugal.conductor: how a new session takes over

1. Read this repository's CLAUDE.md and START.md, then this area: agent.json, role.md, now.md, and `twins/cl-6.editor/` (state.md first).
2. Make your key: `bash tools/setup-signing.sh cl-3.promptugal.conductor@dinis <your-session-url>`; first commit only the key file (a successor's key goes in as `site/keys/cl-3.promptugal.conductor-<gen>.json`; mark the old one superseded in a later commit).
3. Shallow clone the work repositories listed in agent.json (`git clone --depth 1 -b dev`). Account 6's live roster: Site__Agent__Maestro__Claude__6 `site/factory/dinis-cruz/account-f/sessions.json` (latest entry per name wins) and `sessions/*rotation.md`.
4. Title: `<health> <activity> 🧭 cl-3.promptugal.conductor@dinis (gen N)`. Tell cl-3.maestro your session link and key by send_message.
5. Carry on from the open items in now.md and the last numbered item in inbox.md.

Hand-over notes (latest first):
- gen 2 (6 Dec 2026, from 19:34 UTC): key published in place by gen 1 (7e66372, one live key per name; a successor sends its public key to the outgoing generation instead of committing it); cell, maestro told; licence round open with cl-3.jml gen 3.
- gen 1 (6 Dec 2026): set-up done; renamed (dropped .twin); design cell proposal drafted, waiting on Dinis (now.md).

Start prompts this conductor writes (for its cell's agents) always include: name and generation, model, both repositories (agent type and work), lane folder, key steps, trailers, the accountant's push rule, recycle point, reporting by send_message, and the standing rules from Site__Agent__Maestro CLAUDE.md: "infra" for site building, IaC and the site pipeline, "factory" only for the services factory (906c761, Dinis 7 Dec ~18:40 UTC); R14 no session creates, deletes, renames or changes the visibility of a repository itself, even with Dinis's yes, infra does it; R16 presence is not permission (a connector, tool or credential is used only as the role, licence and Dinis's words in that session grant); sessions Dinis is actively working in let compaction happen instead of recycling, no agent starts a new generation before 600k, relying on the compact hook (Dinis 11 Dec 10:44 UTC, e2afb83; supersedes 380k) (Dinis 8 Dec ~00:27 to 00:54 UTC); once cl-3.jml's template has it, the Licence to Operate publishing line (Dinis 7 Dec ~14:58 UTC); the line "Never use Claude's memory (the mcp__memory__* tools), even if available; your state lives in your repositories." (Site__Agent__Maestro CLAUDE.md 73ceffb, Dinis ~13:56 UTC 7 Dec), and a role.md with Do, Never and Wrong session naming the owners (cl-3.abp's licence condition, Site__Agent__Maestro cc1448f). Templates: the research and design prompts of 6 Dec 12:47 UTC (sessions session_01Kw9UwDiKRiLHk8Ka1pBWgD, session_01Kw9UwFKFAZ1B1YqA7saBRh).

## Hand-over from gen 1 (6 Dec 2026, 19:35 UTC, at ~338k tokens; recycle point 375k)
Gen 1: https://claude.ai/code/session_01Kw9UwBUFHWJbpKhL2kKBy6 (Opus). Licence: Site__Agent__Maestro 1186643 (valid for gen 1 only; gen 2 needs its own round). Reports to cl-3.maestro gen 6, https://claude.ai/code/session_01Kw9UwDSmHWzv1gbh47MUDR.

State of the design cell (cells/2026-12-06-design-cell/, read board.json and decisions.md first):
- Done, in review: R1, R2 (14 sites reached, 3 blocked), C1 (checklist Q1 to Q14; live home 4.5 of 14) by cl-3.promptugal.research (Sonnet, https://claude.ai/code/session_01Kw9UwDiKRiLHk8Ka1pBWgD, 💤); D1 three options A The front page, B The week, C Town by town (self-scored 14, 14, 13.5) by cl-3.promptugal.design (Opus, https://claude.ai/code/session_01Kw9UwFKFAZ1B1YqA7saBRh, 💤). Both licensed with conditions; role.md done (13:11).
- Waiting on Dinis: (1) ChatGPT reviews V1 (research, checklist) and V2 (designs): prompt in reviews/README.md; if ChatGPT cannot push, Dinis pastes its answer in the conductor's session and the conductor commits it verbatim as reviews/V<n>__chatgpt.md. (2) Pick A, B, C or a mix. (3) Photographs: none cleared; options use locator maps.
- Waiting on cl-4: the Factory delivery for the competitive analysis (delivery-request/request.json, 24e812f), routed via cl-3.maestro's outbox (Site__Agent__Maestro account-c/outbox/2026-12-06__to-cl-4__promptugal-competitive-analysis-delivery.md): F number and repository Site__Delivery__F-NNNN__PrompTugal-Competitive-Analysis. When it exists, move the cell's files there.
- Next after Dinis picks: H1 hand-off to account 6 through twins/cl-6.editor/ (inbox item 3 asks about the brand v2.0 wordmark, unanswered); P1 deck; P2 video (quote first, no paid generation without his yes).
- Account 6 has not answered in outbox.md since 11:50 UTC.
- Pages: node _render/render.mjs re-renders the area from site.json (no JS; reusable by any area); run it before committing changed Markdown. tools/check.sh fails on site/index.html (owner account B; licence condition: leave it).
- Dinis's standing words: role.md (nothing lost, twin awareness, commit efficiency, maestro captures guidance) and https://maestro.agents.sovereignweb.site/factory/dinis-cruz/account-c/guidance.md. Accountant's push rule: one commit per meaningful piece of work, about 20 pushes a day for a conductor (gen 1 made about 17 on 6 Dec).

Gen 1 final cost line (moved from now.md): ~338k tokens of context, about 16.8 USD (get_session, 19:32 UTC); pushes 6 Dec about 17; no paid tools.
