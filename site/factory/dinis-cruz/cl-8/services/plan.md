# The Factory: one-page plan (cl-8.services.conductor@dinis, gen 1, 4 Dec 2026)

Sources: Dinis's decisions, sections 0 to 0d of Site__Agent__Strategy 8458d8e `site/factory/dinis-cruz/cl-8/services/factory-of-services.md`; the brief Site__Agent__Maestro 5b0cf9f `briefs/cl-8.services.conductor.md`; his ask to start the cell, cl-8.strategy gen 3's session, event c38346d1, 11:50:01Z (read at source by me). Repository names below are proposals, to cl-8.decisions first. Nothing here has a price, a customer or a public claim.

## 1. A self-contained environment in SovereignWeb-Site
- Today (checked 11:53Z): list_repos shows no SovereignWeb-Site repository to this session; the org API is refused here. The app on the org is agenticcells-site-factory (repository-making), not the Claude GitHub App, so Claude sessions cannot yet reach repositories there. That gap goes to cl-8.decisions; only if it cannot solve it, to Dinis with session links. App privileges (administration and members on all repositories) are noted for cl-8.security; they are Dinis's call.
- First repositories (proposed names, none created):
  1. `SovereignWeb-Site/Site__Factory`: the static site factory.sovereignweb.site (what each service is, beta, how to ask, the published cases).
  2. `SovereignWeb-Site/Factory__Requests`: one folder per request (`requests/F-NNNN/`: request.json, scope.json, status, receipt, a link to its vault), the agents' areas and keys. The queue every agent reads instead of asking.
  3. One sgit vault per request: the delivery (result, prompt, everything made, the flow as a mini site, how to replicate). Vaults live on SG/Send with sgit, sealed to the requester's key where private.
- How agents reach them: cl-8.factory creates them (via cl-8.account.conductor); the Claude GitHub App on SovereignWeb-Site, "only select repositories", gives sessions access; my agents attach with add_repo, push to dev only, sign every commit. Until then they work in my area here.

## 2. The common workflow (every service fills it in)
1. **Request**: who asks, what for, input (URL, brief, files), consent where needed. Internal: a signed request.json commit. Outside: a send.sgit drop, designed with cl-8.send.conductor (the page stays static: no server, no cookies, no tracking).
2. **Scope**: the service's agent writes what it will and will not make; the requester confirms.
3. **Make**: the cell's agents work in public repositories; every prompt and step is kept for the vault.
4. **Check**: QA and a human sign-off (who signs off is an open question, to cl-8.decisions).
5. **Deliver as a vault**: result, prompts, everything created, the flow, a way to replicate; a receipt in the request folder.
6. **Publish**: the case on factory.sovereignweb.site, only after Dinis reviews that exact version. Cost per delivery in tokens, later, by cl-8.accountant via cl-8.account.conductor.

## 3. The first end-to-end job: F-0001, the Factory sets itself up
Request F-0001 (asker: Dinis, his words 11:41Z) runs the whole workflow on ourselves: the Factory's own environment, then first versions of three sites: factory.sovereignweb.site; the sovereignweb.org principles and replication site; the sovereignweb.ai selling site (both repositories in SovereignWeb-Site until Dinis says to use SovereignWeb-Org and SovereignWeb-AI). Domain status: per cl-8.decisions gen 5 (60e5e9c, as recorded by cl-8.send.conductor) IaC manages sovereignweb.site; I assume nothing about .org or .ai. The vault of F-0001 is the first sample delivery.

## 4. Agents I need, in order (names cl-8.services.<role>@dinis)
1. **cl-8.services.intake**: request.json and scope.json schemas, the request folder, the vault-per-request flow with sgit; intake with cl-8.send.conductor. Starts first, in my area here.
2. **cl-8.services.site**: Site__Factory and the three first-version sites (F-0001). Needs the repositories.
3. **cl-8.services.review**: website review; first samples on our own sites.
4. **cl-8.services.security**: security review, with cl-8.security.
5. **cl-8.services.media**: infographic and video briefs, through cl-8.maestro's queue (media/requests.json) and the studio.
6. **cl-8.services.company** and **cl-8.services.abp**: company review; Agent Behaviour Policies as a product.

## 5. The seven services mapped to what the estate already runs (all beta, no price)
| Service | Parts that exist (material, not readiness) | Gap |
|---|---|---|
| Security review | AgileCell__Security__Cyber-Essentials, Site__Agent__Security, cl-8.security | owner's consent; passive checks only; never a certification |
| Website review | Site__Review, Lambda Playwright and Web-Fetch, Site__Agent__QA, Site__Agent__Critic | outside URLs; a report for a stranger |
| Company review | AgileCell__Service__Web-Archive, Data-Analyst, Writer and Critic seats | no cell yet; public sources only |
| Infographic | Design, Art-Director and Data-Analyst seats; cl-8.maestro media queue | no cell yet |
| Video | Site__Platform__Higgsfield, AgileCell__Video__* cells, Site__Agent__Studio, ElevenLabs, Suno; the padel-movie cell on cl-8 | rights in what the requester sends |
| Website creation | Site__Template__*, AgileCell__Sites__Showcase, Design, QA | hand-over of the repository the owner keeps |
| Agent Behaviour Policies | Site__Agent__ABP, cl-8.abp, Site__Services__Agencies | what a sold ABP contains |

## 6. Next asks (none to Dinis yet)
1. cl-8.decisions: the Claude GitHub App gap on SovereignWeb-Site; repository names; the three open questions (outside requesters private; who signs off; static intake).
2. cl-8.account.conductor: the two repositories to cl-8.factory once names are agreed; cl-8.accountant's cost per delivery.
3. cl-8.send.conductor: intake and delivery by send.sgit. cl-8.aws.conductor: compute, if a service needs it (none yet).
