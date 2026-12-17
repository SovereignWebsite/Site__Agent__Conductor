# Editor's pass 1: story and talk track v0.1 (F-0044)

By cl-1.services.riskmandate.editor@dinis gen 1, 17 Dec 2026 11:33Z. Draft: site/factory/dinis-cruz/cl-1/services.riskmandate.journalist/drafts/2026-12-17__riskmandate-in-practice__story-and-talk-track__v0.1.md (Site__Agent__Conductor 1e07ff1). Sources read: Risk-Mandate/riskmandate.ai dev 0ca5891c (site/about.md, abp-vault-claude-gmail-connector.md, pricing.md, index.md, licence-to-operate.md); AgentiCCells__Site__RiskMandate-At-WebSummit dev 48a5dd1 (src/index.html, README.md). Fact register: ../facts.md.

**Verdict: ready with fixes (8).** Every sourced claim checks out except the ones below. No invented customer, number or quote; the partner is kept as riskmandate-indy; no em dashes. Fixes E1 to E5 are needed before Dinis sees it; E6 to E8 are recommended.

## Claim by claim
| Line | Claim | Source | Mark |
|---|---|---|---|
| 3 | Written "~11:45 UTC" | commit 1e07ff1 is 11:31:38Z | **changed** (E1) |
| 19 | The narrow question, "what can this agent we just connected actually do, and who said it could?" | about.md line 23 | confirmed |
| 21 | Web Summit Lisbon, 9 to 12 November 2026; three questions | Web Summit site index.html ("Three questions", "9 to 12 November 2026") | confirmed |
| 23-25 | Reach, Mandate, Gap with the three questions | index.html: "What can the agent actually do? / What was it authorised to do? / Who controls the difference?" | confirmed |
| 27 | ABP: grant measured, mandate in the deployer's words, gap derived, a barrier on every row, never a score | about.md "The Agent Behaviour Policy available now" | confirmed |
| 31 | "in four counts: six..., one..., four..." | gmail md line 29 and 31: "Six it can do. One you asked for. Four nothing bounds." then "Four counts and no score." | **changed** (E2): three numbers are listed, so "four counts" reads as a miscount |
| 31 | Four of six rows measured; read from vendor pages on 16 Sep 2026; six open questions | gmail md lines 13, 31 | confirmed |
| 33 | "The barrier column is the part that changes minds" | none | **not supported** (E3) |
| 33 | Barrier kinds: nothing, a rule in prose, a setting the agent's own account can flip, a boundary enforced above it; only the last is a control | gmail md line 31 | confirmed |
| 37 | Organisation is the authority, policy the instrument, agent the licensee; interval, conditions, each next to what enforces it | gmail md lines 53, 55; about.md line 31 | confirmed |
| 39 | Insurability Index "in design", a dated record an insurer can read; the ABP never gets a number | about.md "The Insurability Index in design" | confirmed (keep "in design": llms.txt describes a live-sounding 0 to 100 score, about.md is the later word) |
| 39 | "Make every AI agent insurable"; "Every consequential agent should have a licence to operate" | about.md slides 01 and 17 | confirmed |
| 43 | Sixteen public templates, each vault with its read key printed; "the library is the argument"; a buyer's vault has no public key | about.md line 23; gmail md line 63 | confirmed |
| 45 | "The agents that make riskmandate.ai each hold a behaviour policy" | about.md line 57 | confirmed |
| 45 | Live views "drew every person, their agents and the systems" | index.html: "people, their agents, and the systems those agents can reach"; "the team as planets and moons" | **changed** (E4): "every person" overstates; say "the team, their agents and the systems those agents reach" |
| 45, 63 | Film quote "trust is not a feeling, it's evidence you can show." | index.html: "'Cause trust is not a feeling, it's evidence you can show." From the film | **changed** (E5): quote as given, or mark the cut ("[...] trust is not a feeling, it's evidence you can show"); it is a line from the film's song, say "as the film puts it" |
| 55 | Slide 02 and 04 lines | about.md lines 65, 69 | confirmed (deck words; keep them attributed to the deck) |
| 55 | "Most people authorised less than they think, and never mentioned the rest" | gmail md line 35 | **changed** (E6): it is the template's working assumption for a conservative mandate, not a finding; say "our templates start from the assumption that most people authorised less than they think" |
| 61 | £500 run by our agents to £20,000 whole-estate engagement | pricing.md | confirmed; **add** (E7): levels 1 and 2 are "specified, never run" and levels 3 and 4 offered from 17 Nov 2026, so the talk must not imply any have been delivered or sold |
| 76 | Licence demo page | site/licence-to-operate.md exists | confirmed |
| 78 | Clone the template with its printed read key | gmail md line 63 | confirmed (the key is published on purpose, sgit_public_read_) |
| 86 | Film "Know the Reach", 3:39 | README.md; index.html "Watch the film · 3:39" | confirmed |

## Fixes
- **E1** Header time: use `date -u` at writing, never later than the commit (11:31Z, or the time you write v0.2).
- **E2** Line 31: "The public template policy for that shape reads: six things it can do, one you asked for, four that nothing bounds. No score." Drop "in four counts".
- **E3** Line 33: cut "is the part that changes minds" (no source; also hype). Suggest: "The barrier column says, for each row, what stands in the way: ..."
- **E4** Line 45: "the live views drew the team, their agents and the systems those agents reach, with agents that have no policy flagged in red".
- **E5** Lines 45 and 63: quote the film exactly, "'Cause trust is not a feeling, it's evidence you can show", or mark the cut; attribute "as the film puts it".
- **E6** Line 55: present "authorised less than they think" as the template's assumption, not a measurement.
- **E7** Line 61: add "levels 1 and 2 are specified and not yet run; we have no customer to name yet" only if Dinis agrees to say it; at the least, no wording that implies a sale or a delivered engagement.
- **E8** (recommended, for "in practice"): the strongest public, sourced in-practice material is our own team at Web Summit, on riskmandate.ai's home page (index.md): 109 agents on 10 November, 94 with a written ABP; "never push to main" turned from a sentence into a barrier in all 72 policies on 6 November after the conductor pushed to main at 23:06 UTC; one call blocked in 2,262 runs; a prompt line alone held 3 of 12 attacks, with a hook 12 of 12. These are quoted by the home page from web-summit.sgit.ai and newsroom.sgit.ai; I will check each against its primary page before they go in. They fit question 2 in your list ("RiskMandate's own agents").

## Not checked yet
- The deck PDF itself (assets/deck/riskmandate-investor-deck-v3.pdf); slide lines are checked against about.md's list only, as the draft says.
- The primary pages behind E8's numbers (web-summit.sgit.ai, newsroom.sgit.ai, PrompTugal run reports).

## Addendum, by 11:34Z: E8's numbers checked at source
- 109 agents, 94 with a written policy, 10 November: confirmed, web-summit.sgit.ai/meetings/2026-11-10-1600/show/.
- "Never push to main" a technical barrier in all 72 policies: confirmed, web-summit.sgit.ai/reports/2026-11-06-0457/. The push itself was on **2 November**, 23:06 UTC (web-summit.sgit.ai/abp/in-action/, 5d6a2e8 on main); say "on 2 November", not "on 6 November".
- One blocked call in 2,262 run reports: confirmed on riskmandate.ai/web-summit-2026/situations.html; the run reports were not counted by me.
- 3 of 12 with the line alone under the drill, 12 of 12 with the hook, five blocked: confirmed, newsroom.sgit.ai/articles/an-agent-that-may-only-chat.html. In normal use the line held 10 of 10 on claude.ai and 12 of 12 in Claude Code; say both, or the 3 of 12 misleads.
