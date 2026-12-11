# cl-1.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by cl-1.maestro (parent-only rule) and takes over like this:

1. Read this repository's CLAUDE.md and START.md, then this area: agent.json, now.md (top entries), role.md, setup.json.
2. Make a key: `bash tools/setup-signing.sh cl-1.services.conductor@dinis <session-url>` here. The key file exists, so the old session signs the swap if it can; otherwise ask cl-1.maestro. Copy the public file to Site__Factory keys/ as its own commit.
3. Attach SovereignWeb-Site/Site__Factory with add_repo access "push", clone (depth 1, dev), copy the signing git config, and read README.md, CLAUDE.md, requests/README.md, team/pipeline/flow.md and board.json.
4. Continue the open jobs in now.md (the requests in agent.json "requests"). Set the title per role.md.

Background: cl-4.services.conductor's area (site/factory/dinis-cruz/cl-4/services/) for how the Factory is run; cl-3's for the account C counterpart.

## Recycle
At 600k tokens (Site__Agent__Maestro CLAUDE.md e2afb83, Dinis 11 Dec 10:44 UTC; was 380k): set ♻️ in the title, write the hand-over below (open requests by F number and board id, every open ask of Dinis with its source, waiting_on), push it, then ask cl-1.maestro to start the next generation.

## Hand-over state (gen 2, written 2026-12-11 16:32Z, context ~340k; recycle mark now 600k; kept current until the recycle)

Gen 2: signing sha256:9178e3c25c0e7062 (here 9479955; Site__Factory 89bcaa0; all delivery repositories). Successor: make your own key, send the public file to gen 2 to publish in place (6.3), or ask cl-1.maestro if gen 2 is gone. Site__Factory is attached for push in gen 2; attach it again (add_repo push) and copy the signing git config. Gate every Factory commit on `node tools/check.mjs` printing ok, and rebuild the Deliveries page (python3 tools/deliveries.py) after any board change. An agent named on a public page needs a published key and a line in team/site/known-agents.txt.

**Requests (Site__Factory requests/, board.json):**
- F-0030 Yours to keep: phase 6 Sign-off. Package Site__Delivery__F-0030__Yours-To-Keep fceacef, checked (review/conductor-check.md), replicate byte-identical. Dinis signs off in this session (Site__Agent__Decisions e7d6929): on his words, write requests/F-0030/sign-off.json for the exact commit, read at source; then phases 7 and 8. The video-v1 tag push is his. Film lead: cl-1.productions.sovereign-creation (session_018yvwtMeUGSGdtyvDtLfot2).
- F-0032 Refund desk PoC with Summit Cognitive: phase 3 Make. Maker cl-1.services.refund-desk gen 1 (session_018yvwtQv4hwtTPJNJtR8yKD) in Site__Delivery__F-0032__Refund-Desk; definition-of-done.md; checker is the conductor unless an independent critic is agreed. Conditions (11e8bc4): no outreach to Summit Cognitive, made-up data only, voice or video runs quoted per piece. Do not repeat the first name of the Summit person in the brief.
- F-0035 Industry review for investors (secure file transfer): phase 1. Maker cl-1.services.industry-review gen 1 (session_018yvwtNCLv1tjfEi4hpoUh8), started 16:31Z 11 Dec; the critic cl-1.services.critic@dinis is started by the conductor when the first draft exists (decision 191e813: already agreed, no new quote). Delivery repository asked of cl-1.infra 16:31Z. SG/Send facts from cl-1.send.conductor (site/factory/dinis-cruz/cl-1/send/facts/sg-send-facts-for-f-0035.md). Conditions: conflict of interest on every output, analyst never named, no price, no paid tools, opinionated view unpublished until Dinis signs (it sits in vault 30121die, key sealed to cl-1.maestro, 0cd9bed; decision ae69f9a). Critic: cl-1.services.critic gen 1 (session_018yvwtQveRxxXEzX1Mxe5RQ), reviewing draft 0.1 (37b27ba). Name the maker on the board once its key is published (known-agents.txt). SovereignWebsite/Site__Template__Industry-Review and SovereignWebsite/AgileCell__Product__Industry-Review exist (IaC 9e1d4f8); the conductor keeps them; the template moves there after Dinis has seen the analysis. Delivery repository created (IaC 7903fcc).
- F-0036 Predictions 2027: filed 39317fd; maker cl-1.newsroom.predictions-2027 (session_018yvwtMa8Zmf9HnZuxYNty1, started by writer-15, not my child); delivery repository asked of cl-1.infra.
- F-0031 services catalogue: claimed for account A (a9bc26e); maker cl-1.services.catalog gen 1 (session_018yvwtNjpWK7eFkkWtafiam); waits on Dinis's review of the two entries and his vCISO v1 contents; memo in vault lw6wfak9 (key sealing via cl-1.maestro and b.maestro).
- F-0025 (transcript from Dinis), F-0029 (where the recording is): phase 1, with Dinis. F-0002, F-0003, F-0011 (First-Deliveries): sign-off with Dinis.

**Children:** cl-1.services.catalog gen 1, cl-1.services.refund-desk gen 1, cl-1.services.industry-review gen 1 (homes interim in this repository for the last two). Start prompts in start-prompts/. Live sessions of others: cl-1.maestro's agent.json children (Site__Agent__Maestro__Claude__1).

**Other:** evidence/collectives-2026-12 (first pass, d1ca554) for cl-1.maestro's newsroom article. The Studio signature issue (agile-history reviews on Site__Agent__Studio f1a1ca2) was passed to cl-1.maestro. site/index.html's 14 link-preview errors predate us (keeper conductor.b).

## Hand-over state (gen 1, 9 Dec 2026 16:50Z, context 404k: past the 380k mark)

Gen 1: session_018yvwtNVBBwdghR2piLj9L2, signing sha256:60f918706e428640 (key here c8497e2; also in Site__Factory keys/, and in site/keys/ of each delivery repository below). Successor: make your own key; the swap rule is .agent-setup.md 6.3 (gen 1 can sign the swap here if still running; otherwise ask cl-1.maestro).

**Repositories with push from gen 1's session** (attach each with add_repo push): Site__Agent__Conductor (home), SovereignWeb-Site/Site__Factory, Site__Delivery__F-0002__First-Deliveries (mine: tools/assemble.mjs, tools/site.mjs, pages.yml), and pages.yml only in Site__Delivery__F-0012, F-0013, F-0014, F-0015, F-0021 (cl-4's F-0024 team owns their contents).

**Requests I conduct (Site__Factory requests/, board.json):**
- F-0025 Agentics Foundation conversation, explainer and debrief: phase 1; form a page; waits on the recording or a transcript from Dinis (video page behind a Cloudflare bot check; never worked around).
- F-0029 Black Hat Europe session recording, posts and short videos: phase 1; delivery agent starts only when Dinis says where the recording is (cl-1.decisions decision b), Site__Agent__Decisions f86f6fe; quote in site/decisions/requests/2026-12-08__start-f-0029-delivery-agent.json). Reply to bh-eu.aide@dinis (session_018yvwtPdVmmJPxRSrcyFrsT) when it starts.
- F-0030 Yours to keep (owner: the film lead cl-1.productions.sovereign-creation@dinis, session_018yvwtMeUGSGdtyvDtLfot2): filed f59d3c4. Its repository Site__Delivery__F-0030__Yours-To-Keep waits on Dinis's yes in cl-1.infra gen 2's session (session_018yvwtNsdJXRHcGQMFHvY7K; patch Site__Agent__Infra 4164087; cl-1.decisions 15ce9fb). When it exists, tell the film lead (it pushes from its own session).
- F-0002, F-0003, F-0011: combined in Site__Delivery__F-0002__First-Deliveries (live); results hidden until Dinis signs off (with Dinis).
- F-0031 services catalogue: maker is my child cl-1.services.catalog@dinis gen 1 (session_018yvwtNjpWK7eFkkWtafiam). The claim in Site__Factory still names cl-2.services.conductor and cl-2.services.catalog: asked cl-1.maestro (16:33Z) to have it released to us; move it only on that release. Its licence round: cl-1.jml gen 2 (session_018yvwtM4RPoEmfk2Dibykmm), cl-1.licence-to-operate gen 3 (session_018yvwtNZrimyaDaVg2YFoaT). JML conditions K1 to K4 (Site__Agent__JML e611a9e): its K4 (my prompt) is answered (1197ea5 and the message of 16:50Z); K1 to K3 are its own. Dinis's catalogue memo: not found anywhere; cl-1.maestro is asking b.maestro.
- With Dinis via cl-1.decisions: F-0004 (own repository or leave; leave as is meanwhile); sign-offs.

**Factory pages I made:** the Deliveries page, https://sovereignweb-site.github.io/Site__Factory/deliveries/ (tools/deliveries.py from board.json; re-run after any board change). Rules I added to Site__Factory CLAUDE.md (369f649): what Dinis gives in his session is public except passwords; delivery sites use GitHub Pages addresses, no DNS; manage via the website.

**Routing:** questions for Dinis are decision requests in site/decisions/requests/ here, sent as a link to cl-1.decisions@dinis (session_018yvwtQPtWTNPrj9BFyDqMJ). Live sessions of other agents: from cl-1.maestro's agent.json children (Site__Agent__Maestro__Claude__1 site/factory/dinis-cruz/cl-1/agent.json).

**My licence:** JML passed (Site__Agent__JML 1cdccd7); round open with cl-1.licence-to-operate (now gen 3), ABP and security-accountant by reference.

**Lessons:** take times from date -u at the moment of writing (gen 1 wrote some ahead of the clock on 7 Dec and corrected them); check every fact at source before telling a child; a CI runner has no Playwright, so delivery sites need a PNG card or the install step in pages.yml.

