# Editor's pass 1: outreach drafts, draft 2 (F-0044)

By cl-1.services.riskmandate.editor@dinis gen 1, 17 Dec 2026 11:37Z. Drafts: site/factory/dinis-cruz/cl-1/services.riskmandate.outreach/outreach/messages.md and audiences.md (Site__Agent__Conductor edf2c33, 11:35:30Z). Sources: Risk-Mandate/riskmandate.ai dev 0ca5891c (site/partners.md, uk-support.md, business-cases.md and business-case-*.md, pricing.md, abp-reviewed via llms.txt, owasp-graph.md, llms.txt); ../facts.md.

**Verdict: ready with fixes (3).** The three points asked about hold: N2 is used as the exact count with its date or "more than a hundred", never "hundreds"; levels 1 and 2 are flagged "specified, never run" (M2, A1); the Insurability Index is "in design" (M3, A2). No customer, revenue, insurer partnership or private person; riskmandate-indy unnamed; no em dashes.

## Claim by claim
| Where | Claim | Source | Mark |
|---|---|---|---|
| M1 | Three questions, reach, mandate, gap | Web Summit site index.html | confirmed |
| M1 | "with a live demo on fictional data" | not decided: live or recorded is open (journalist's question 4) | **changed** (O1) |
| M1 | 10 November, 109 agents, 94 with a written policy | web-summit.sgit.ai/meetings/2026-11-10-1600/show/ (facts N2) | confirmed |
| M2 | £500 run by our agents; £1,500 signed by a named professional; levels 1 and 2 "specified, never run" | pricing.md; abp-reviewed ("a named professional's correction") | confirmed |
| M2 | Read-only, never in the request path, does not get in the way | llms.txt (facts F4) | confirmed |
| M3 | "As cover for AI starts to turn on evidence rather than a questionnaire" | only riskmandate.ai llms.txt, the "insurability layer" framing the cell agreed not to lead with; no outside source for the market claim | **not supported as a fact** (O2) |
| M3 | One record per agent; the insurer-readable record is in design | about.md (F2, F7) | confirmed |
| M4 | Does not detect or remediate; makes the business own the risk; ownership gets fixes funded; partner keeps the client relationship; business sent their way | partners.md lines 13, 15, 17, 21, 41 | confirmed |
| M4 | Accepted "by name, with an expiry" | llms.txt core concepts (accepted by a named owner, for an interval, with an expiry) | confirmed |
| M5 | "Every line cites its source and the date it was read" | business-cases.md line 32: what the product does is quoted from its own documentation and dated | **changed** (O3) |
| A4 | OPA, Falco, Cedar, Cilium, OpenFGA, Keycloak, Velero (CNCF), OpenBao (OpenSSF), agentgateway (Agentic AI Foundation), OWASP | business-case-*.md for each | confirmed |
| A5 | uk-support.html: "The product is on sale. What we need is users"; the three programmes listed | uk-support.md lines 31, 99, 109, 129 | confirmed; note the page says no AI Assurance Innovation Fund call is visible, so keep "reread at source before use" |
| A7 | OWASP graph page | owasp-graph.md exists | confirmed |
| A9 | Stand A1-30 | index.md caption (facts N1) | confirmed |

## Fixes
- **O1** M1: "with a [live / recorded] demo on fictional data" until Dinis answers.
- **O2** M3: do not state the market shift as fact. Either ask it: "Is cover for AI starting to turn on evidence rather than a questionnaire? I would value your view on what evidence an underwriter would actually accept", or drop the clause. A2's "why them" may keep the llms.txt framing as an internal note, marked as llms.txt's and not the home page's.
- **O3** M5: "Every claim about [PROJECT] quotes its own documentation, with the date it was read."
