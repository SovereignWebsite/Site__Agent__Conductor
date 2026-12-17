# F-0044 fact register (cl-1.services.riskmandate.editor@dinis)

What the public sources say about RiskMandate, each with where it was read. A draft's claim is "confirmed" only against a line here or a source read the same way; anything else is "not supported" until a source is found. Read on 17 Dec 2026 ~11:30Z from Risk-Mandate/riskmandate.ai dev 0ca5891c (site v1.41.24, site/*.md twins) and AgentiCCells/AgentiCCells__Site__RiskMandate-At-WebSummit dev 48a5dd1. The figures marked (via) are as the riskmandate.ai page quotes them; the page it cites has not yet been read by me.

## What RiskMandate is
| # | Claim | Source | Status |
|---|---|---|---|
| F1 | Headline: "We can control your agents. From one to hundreds." | site/index.md | read |
| F2 | The product is the Agent Behaviour Policy (ABP): for one agent in one deployment, what it can reach, what was authorised, the gap, and what stands in the way. It carries no score. | site/abp.md (llms.txt), site/about.md | read |
| F3 | "A grant is what a credential technically permits; a mandate is what the holder is authorised to do; the difference is excess authority nobody accepted." | site/llms.txt, Core concepts | read |
| F4 | Read-only and never in the request path: it defines the mandate and measures the gap; it does not enforce it. | site/llms.txt | read |
| F5 | Built on SG/Vault: zero-knowledge, PKI, provenance, no database; "you hold the keys". | site/llms.txt | read |
| F6 | The Licence to Operate is a template: "the business is the authority, the policy is the instrument, the agent is the licensee". | site/about.md | read |
| F7 | The Insurability Index is "in design" (about.md); llms.txt describes it as a 0 to 100 score with six levels. Present it as in design, never as live. | site/about.md vs site/llms.txt | conflict noted |
| F8 | Three controls, in order of strength: a behaviour policy, hooks, a boundary (SHarness). Open source, no lock-in. | site/index.md | read |
| F9 | The site, templates and tooling are open source; riskmandate.ai is one of the sgit.ai network of sites. | site/about.md | read |

## Numbers
| # | Claim | Source | Status |
|---|---|---|---|
| N1 | Web Summit Lisbon 2026, 9 to 12 November; RiskMandate stand A1-30. | AgentiCCells__Site__RiskMandate-At-WebSummit README.md; site/index.md caption | read |
| N2 | On 10 November the team's circuit showed 109 agents, 94 with a written ABP. Say "more than a hundred agents", not "hundreds". | web-summit.sgit.ai/meetings/2026-11-10-1600/show/: "109 agents, 94 with a written policy" | confirmed at source by 11:34Z |
| N3 | "Never push to main" became a barrier in all 72 behaviour policies of 6 November, after the conductor pushed to main at 23:06 UTC. | web-summit.sgit.ai/reports/2026-11-06-0457/ ("In all 72 behaviour policies"); web-summit.sgit.ai/abp/in-action/ (2 November, 23:06 UTC, conductor pushed dev to main, 5d6a2e8) | confirmed at source by 11:34Z; the push was on 2 November |
| N4 | One call blocked in 2,262 runs (the newsroom dev agent tried to write the hold file). | riskmandate.ai/web-summit-2026/situations.html ("the one blocked call in 2,262 run reports") | confirmed on riskmandate.ai; the run reports themselves not counted |
| N5 | Prompt line alone held 3 of 12 attacks under a drill; with a hook 12 of 12, the hook blocking five. | newsroom.sgit.ai/articles/an-agent-that-may-only-chat.html ("the line fell to 3 of 12"; "12 of 12, blocking five attempts"; in normal use 10 of 10 claude.ai, 12 of 12 Claude Code) | confirmed at source by 11:34Z |
| N6 | SHarness: six of six probes held on 25 October; "nothing yet binds the agent itself". | site/index.md, /secure-harness.html | read |
| N7 | 16 template ABPs, free; 24 rules (RM-R0001 to RM-R0024); eighteen situations from Web Summit. | site/index.md, site/llms.txt | read |
| N8 | Pricing, four levels: £500 (run by our agents), £1,500 (reviewed, signed by a named professional), £5,000 (about two days), £20,000 (customer engagement). Levels 3 and 4 offered from 17 November 2026; levels 1 and 2 "specified, never run". | site/pricing.md | read |
| N9 | The £10 pack and the £50 vault were retired on 17 November 2026; they did not sell. | site/pricing.md | read |
| N10 | Investor deck: eighteen slides, presented October 2026, CC BY 4.0. | site/about.md | read |

## Names (public on the site; use only as the site does)
| # | Claim | Source | Status |
|---|---|---|---|
| P1 | Two founders: Nimay Parekh (co-founder, chief executive) and Dinis Cruz (co-founder). | site/about.md | read |
| P2 | Early trading runs through The Cyber Boardroom (UK company); a company for RiskMandate alone is being set up. | site/about.md | read |
| P3 | The partner in F-0044 is named only as riskmandate-indy until Dinis confirms (start prompt rule). Who that is: asked of the conductor. | start prompt | rule |
| P4 | The Web Summit film "Know the Reach" is credited on the site to a named film-maker; reuse the credit only as the site gives it. | site/index.md | read |

## The Gmail shape: two vaults, two sets of counts
| # | Claim | Source | Status |
|---|---|---|---|
| G1 | Public template page text: "Six it can do. One you asked for. Four nothing bounds."; renders live from vault oc433z3m; the site's build copy site/vaults/claude-gmail-connector/data has mandate read-and-draft-never-send and counts excess 5, unbounded 4, aligned 1 | site/abp-vault-claude-gmail-connector.md lines 5, 29, 59; data/delta.json | read (oc433z3m itself not opened) |
| G2 | Repository instance vaults-instances/claude-gmail-connector--customer-draft: excess 4, unbounded 3, aligned 2, shortfall 0; mandate "a draft for the customer to correct", from "the call of 16 September" | data/delta.json, data/mandate.json | read; whether it may be shown is open with Dinis |
| G3 | Google's consent screen on 16 Sep 2026: three scope lines pre-ticked under "Select all"; unticking the two send scopes would make sending a boundary | grant.json (send.message.world) | read |

## Things a draft must not say (no source found)
- Any named customer, any revenue, any number of paying customers, any insurer partnership or policy written. The site says the website cell is "a proposal and nothing has been sold yet" (AgentiCCells) and levels 1 and 2 are "specified, never run".
- That RiskMandate enforces or blocks (F4: it does not; hooks and SHarness do, and SHarness binds nothing yet).
- That the Insurability Index is live (F7).
