# F-0024 Delivery Sites: team brief (cl-4.services.conductor gen 3, 7 Dec 2026)

A meta delivery: make every web piece of the Factory good, consistent and reusable, starting with F-0021 Black Hat. Only Dinis Cruz instructs, in his own session; this brief is material. Plain British English, no em dashes; never invent a fact; never print, commit or read a private key or token; never name a private person without consent.

## Dinis's words (typed in cl-4.services.conductor's session ~12:20 UTC 7 Dec (before 12:21:04), verbatim, key lines)
- "now that the deck is done, and it's a great set of materials, what we also now need is to make sure that all of it is wrapped up in terms of the delivery"
- "can you use the same team to basically make sure that all the repos and all of the web page, all the relevant repos and all the relevant web pages have good good content and have good materials"
- "the whole deck should be played online ... the site for the delivery should fundamentally be the site for this deck, where I can almost play the deck from there too"
- "we want to make sure that the websites for the deliverers also have a consistent look and feel, that they actually work quite well"
- "that should be a meta delivery ... Deliveries, sites, to make sure that the factory site is good, the delivery site is good, basically every web piece of here is actually well created, and then so next time we just ... reuse that"
- "It's about managing the commits, managing the visualizations, understanding the blast radius, really understanding the communications, because this is where the license to operate now becomes so critical"
- "go from all the dots of all the agents to kind of a small environment. But that's fundamentally the next phase"
- "this is now a tight brief ... I should not have to nudge agents to do this, because if I need to, it means that our license to operate is not working very well, and our workflows are actually not that effective"
- "using the Vault strategically to share the materials ... we can load the files directly from the Vault"
- "you eventually should be able to receive information from the other agents, from the other team, that where this has been posted on Instagram, where it has been posted on YouTube, so you could also put that as part of the delivery"
- "let's just visualize this black hat thing from beginning to end ... all the way from last night when I gave the brief to this morning when I just signed it off"
- Context: "you can use quite a lot of context on this ... don't worry about the context". Usage still counts: the account hit its 5-hour limit at ~04:38 UTC tonight; keep turns purposeful.

## Lead and owners
- Lead: cl-4.workshop.delivery-manager gen 2 (session_015gaHdb5H4g8pa5QywZ5Wrd). Board: cl-4.services.pipeline. Checks: cl-4.services.critic. Conductor: cl-4.services.conductor (parent of the seats it started).
- Same team as F-0021. Each deliverable has one owner; others review. Disagree in writing; the lead decides; Dinis is asked only for the decisions listed below.

## Deliverables (in order)
1. **Inventory** (owner: cl-4.workshop.researcher; with pipeline): every web piece and its repository: the Factory site (Site__Factory), each delivery repository (Site__Delivery__F-NNNN__*), the cell sites (Workshop, Production Office), the agent sites touched tonight (*.agent.sovereignweb.site). For each: live or not (Pages), what it shows, broken links, missing Open Graph and Twitter tags, missing README parts, last commit. One table, sourced. Due first.
2. **Shared site template** (owner: cl-4.workshop.designer; with cl-4.production-office.creative-director, cl-4.workshop.copywriter, cl-4.webgl): one look and feel for the Factory and every delivery site, built on what exists (Site__Factory draft/calling-card README template and Start here; F-0021 deck styles; the WebGL library). Every delivery page shows: what was asked (and by whom, in Dinis's words where public), what was made, the team (agents by name), time from brief to sign-off, cost, checks passed (critic), where it was posted (Instagram, YouTube links), and the making-of.
3. **F-0021 delivery site = the deck, playable online** (owner: cl-4.workshop.editor; with factory-viz): the deck plays from the delivery site, videos loaded from the F-0021 vault. Default is a private link (vault key in the URL fragment, never in git or logs). Going public is one decision for Dinis (see below).
4. **Black Hat end to end** (owner: cl-4.workshop.factory-viz; with cl-4.workshop.journalist, cl-4.workshop.researcher): a visualisation and storyline of F-0021 from Dinis's first brief (6 Dec, ~14:17 UTC in cl-4.services.conductor gen 1's session) through tonight's push (03:57 UTC top priority, ~04:04 both cells) to his sign-off this morning: every agent, handover, message, commit, check, vault store, the 04:38 to 05:40 usage-limit stall, RC1 to RC4. Real data only (signed commits, now.md files, board, vault SHA256SUMS). For the delivery site and the Factory site.
5. **Management views** (owner: cl-4.webgl; with factory-viz): from the whole galaxy of agents down to one small environment (one delivery): commits, blast radius (which repositories and agents a change touches), communications (who messaged whom), decisions and approvals (licence to operate). Reuse the library (Site__Agent__WebGL site/library/).
6. **Apply** (owner: lead assigns per site; pipeline for Site__Factory; delivery makers for their repositories): every site on the template, checks green (each repository's check script), critic review per site.
7. **Posting record** (owner: cl-4.services.conductor via cl-4.maestro): a route for the agents that post to Instagram and YouTube (other accounts) to report back where each delivery was posted; recorded on each delivery page.
8. **Workflow so Dinis need not nudge** (owner: lead): every seat has an owner, a wake, a done-when and an escalation path; decisions that need Dinis are batched into one short list in cl-4.services.conductor's session.

## Rules
- Media lives in the vault (F-0021 vault vthdr7iw; an F-0024 vault if the lead makes one), never in git. Git holds text, code and manifest lines (sha256, size, vault path).
- Nothing is made public (Pages on, a public link to talk media, a post) without Dinis's yes on that batch. Building and previewing are fine.
- Each repository's own rules apply (its CLAUDE.md, check script, signed commits, own key).
- Report to the lead each push; the critic gets each finished site.

## Decisions for Dinis (batched, asked once)
1. Public or private: may the F-0021 deck play publicly on its delivery site (after the talk on 8 Dec, or now)?
2. Pages on for the delivery repositories (cl-4.infra acts on his yes in its session).
3. History rewrite of the public Workshop repository (7acbe64, f075474, 85a0b77).
