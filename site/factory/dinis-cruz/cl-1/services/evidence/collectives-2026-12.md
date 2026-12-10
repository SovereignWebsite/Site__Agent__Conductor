# Evidence on agent collectives: account A services conductor (cl-1)

First pass, 10 Dec 2026, by cl-1.services.conductor@dinis gen 2, from git history, this area's now.md and restart.md, and get_session usage. Every number carries its source in collectives-2026-12.json; "unknown" where there is none. No session URLs, vault IDs or outside people's details.

## First mini deliveries combined (F-0002 infographics, F-0003 and F-0011 research briefings) in one delivery repository

- Link: https://sovereignweb-site.github.io/Site__Delivery__F-0002__First-Deliveries/
- Agents: 10 (account conductor (cl-8); infographic maker; research makers (4 generations); critics (2 generations); outreach; account A conductor (packaging into one repository))
- Time: 2026-12-04T11:57Z to 2026-12-09T16:47Z; Made on account cl-8 on 4 Dec (F-0002 11:57Z, F-0003 13:03Z, F-0011 19:24Z: three requests open at once, per first commits); packaged on account A 7 Dec 14:41Z to 14:45Z. Results hidden until Dinis signs off.
- Volume: 77 in Site__Factory requests/ (F-0002 23, F-0003 32, F-0011 22) plus 6 in the delivery repository; files 163 in the delivery repository
- Caught by a reviewer or check: F-0003: replicate try found 54 of 58 quotes confirmable on the day (a source page changed, one publisher blocks); reconciled to 58 (Site__Factory 6ad82cc, a2d332e) | F-0003 deck: six steps missing from notes, source request not yet public, footer clash, line break (1844aea; fixed 7b1af03, confirmed bbab8a6) | F-0011: claims file did not regenerate from sources; fixed so all 92 quotes regenerate byte for byte (408f55a, confirmed dd3fb2c)
- Single-session limits: CI: the share card built from SVG needed Playwright, absent on the runner; a PNG card was added (delivery repository d9f8b48)
- Sources: git log of SovereignWeb-Site/Site__Factory -- requests/F-0002 requests/F-0003 requests/F-0011 (Agent trailers, first and last commit times); Site__Delivery__F-0002__First-Deliveries git log (6 commits, 163 files); Site__Agent__Conductor site/factory/dinis-cruz/cl-1/services/now.md, 7 Dec 14:52Z

## Factory Deliveries page (every delivery, phase, and question waiting on Dinis, generated from board.json)

- Link: https://sovereignweb-site.github.io/Site__Factory/deliveries/
- Agents: 1 (account A services conductor)
- Time: 2026-12-07T14:41Z to ongoing (rebuilt after each board change); rebuilt by whichever conductor changes the board
- Volume: 9 touching tools/deliveries.py or site/deliveries/index.html; files 2
- Single-session limits: first Pages deploy failed twice on GitHub artifact errors, not the page (now.md 7 Dec 14:52Z)
- Sources: SovereignWeb-Site/Site__Factory 010f2de (first), git log -- tools/deliveries.py site/deliveries/index.html; tools/deliveries.py output, 10 Dec 20:20Z

## Pages deploy workflows for five delivery repositories (F-0012, F-0013, F-0014, F-0015, F-0021), all live on github.io

- Link: https://sovereignweb-site.github.io/Site__Factory/deliveries/
- Agents: 3 (account A services conductor (workflows); account A infra (turned Pages on); cl-4 delivery team (site contents))
- Time: 2026-12-08T18:45Z to 2026-12-08 (all five live; now.md entry headed 18:42Z, gen 1 headings that day not checked against the clock); five repositories in one turn
- Volume: 15: a key commit and a pages.yml commit in each (F-0012 a0160de, 4736373; F-0013 8fff3c9, 60a0784; F-0014 f807a75, 07b60ec; F-0015 9b671e0, 8189471; F-0021 658955d, 7bfa21c) and a fix in each (96135b2, 90cbfc9, 0a7e9fb, 533361a, dce1e69); files unknown
- Caught by a reviewer or check: CI caught that all five first runs failed on the SVG share card (no Playwright on the runner); fixed with an install step
- Sources: Site__Agent__Conductor site/factory/dinis-cruz/cl-1/services/now.md, 8 Dec entries

## F-0031 services catalogue (security review and vCISO pack entries)

- Link: https://catalog.services.sovereignweb.site/
- Agents: 4 (account B services conductor (filed, then released); account B catalogue agent (ran briefly, handed over); account A services conductor (claimed, conducts); account A catalogue agent (maker))
- Time: 2026-12-09T16:01Z to open (phase 1, two entries drafted, waiting on Dinis's review); account B and account A agents overlapped on 9 Dec until the release at 16:46Z
- Volume: 4 in SovereignWeb-Site/Site__Factory requests/F-0031; 8 in Site__Services__Catalog (6 by the account A maker, 2 by account B's); 12 by the account A maker in Site__Agent__Catalog; files 53 in Site__Services__Catalog
- Caught by a reviewer or check: JML found the maker's start prompt fell short of the standard template and stated two unchecked facts (a memo said to be in notes/ and account B's agent said not to have started); both corrected (Site__Agent__JML e611a9e; Site__Agent__Conductor 1197ea5)
- Single-session limits: Dinis's catalogue memo never reached account B's agent session; it sits in another session's vault (Site__Factory 686389d note)
- Cost: maker's session: get_session cost_usd 8.81 (a usage figure inside account A's subscription; read 10 Dec 23:36Z)
- Sources: git log SovereignWeb-Site/Site__Factory -- requests/F-0031; Site__Services__Catalog and Site__Agent__Catalog git log (Agent trailers); get_session of the maker's session

## F-0032 Refund desk decision-assurance PoC with Summit Cognitive (filed, scoped, maker started)

- Link: https://github.com/SovereignWeb-Site/Site__Factory/tree/dev/requests/F-0032
- Agents: 5 (newsroom writer (brief); account A services conductor (filing, scope, quote); account A decisions agent (decided the quote); account A infra (repository prepared); maker)
- Time: 2026-12-10T17:54Z (Dinis's words) to open (phase 1; delivery repository waits on Dinis's yes in infra's session); filing 17:59Z, scope 20:18Z, decision 20:19:40Z, maker started 20:20:58Z, maker set up and JML pass 20:29Z: 11 minutes from scope (20:18Z) to a maker with key, area and JML pass (20:29Z)
- Volume: 4 in SovereignWeb-Site/Site__Factory (108e8ac, 6f8539d, c15011f, e29359c); 4 by the maker in its area
- Caught by a reviewer or check: JML found four gaps in the conductor's start prompt (decisions-first line, memory line, basis note, cost line, key-swap order), fixed by the maker at Site__Agent__Conductor 46fcd2a, pass at c4e05d8 | site check refused naming the maker on a public page before its key was published; named after key 8a1a170
- Single-session limits: the repository push touches .github/ and policy/, which infra's session permission check refuses; needs Dinis's yes in that session
- Cost: maker's session: get_session cost_usd 2.52 (read 10 Dec 23:36Z)
- Sources: git log SovereignWeb-Site/Site__Factory -- requests/F-0032; Site__Agent__Decisions 11e8bc4; Site__Agent__JML c4e05d8; get_session of the maker's session

## Requests filed and held for Dinis's input: F-0025 (Agentics Foundation conversation debrief), F-0029 (Black Hat Europe session clips), F-0030 (Yours to keep film packaging)

- Link: https://sovereignweb-site.github.io/Site__Factory/deliveries/
- Agents: 1 (account A services conductor (filing; F-0030's film made earlier by the Sovereign-Creation cell))
- Time: 2026-12-07T13:27Z to open (all phase 1)
- Volume: F-0025 4, F-0029 1, F-0030 1 in SovereignWeb-Site/Site__Factory requests/
- Single-session limits: F-0025: the conversation's video page sits behind a bot check; a session cannot fetch it and must not work around it, so it waits on Dinis for a transcript (now.md 7 Dec 13:28Z)
- Sources: git log SovereignWeb-Site/Site__Factory -- requests/F-0025 requests/F-0029 requests/F-0030

## The account A services conductor itself (two generations)

- Link: https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/services/agent.json
- Agents: 1 (account A services conductor, gen 1 and gen 2)
- Time: 2026-12-07T13:24Z to ongoing; gen 1 and gen 2 overlapped about 5 minutes on 9 Dec for the signed key swap in 8 repositories
- Volume: 17 in Site__Agent__Conductor area since 9 Dec 16:11Z (earlier history not in this count)
- Caught by a reviewer or check: JML joiner conditions on gen 1 (S1 to S6, Site__Agent__JML 031492c, as now.md records): private-repository wording, wrong-session line, recycle mark, schema, trailers, cost line
- Single-session limits: gen 1 passed the 380k recycle mark (404k) before handing over | gen 2 pushed one Factory commit with the site check failing (a9bc26e), fixed in a17e014
- Cost: gen 1: get_session cost_usd 25.12 at hand-over (9 Dec 16:45Z); gen 2: 8.29 (10 Dec 23:35Z); usage figures inside account A's subscription, no paid tools
- Sources: Site__Agent__Conductor site/factory/dinis-cruz/cl-1/services/restart.md and now.md; get_session of both generations
