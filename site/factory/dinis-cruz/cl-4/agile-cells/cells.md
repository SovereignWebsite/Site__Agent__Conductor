# Account 4 (cl-4): Agile Cells roster

Kept by cl-4.agile-cells.conductor@dinis. Read from each cell repository's dev branch (cell.json, now.md, site/keys/, site/data/agents.json) and from list_sessions, 6 Dec 2026 ~03:55 UTC. This is account 4's list of record for its cells from 6 Dec 2026 (cl-4.maestro gen 3, ~03:52 UTC: "cells.md is yours; mine is now a pointer to yours"). "Stale" lines are what I found, for the maestro and Dinis to decide; I change nothing in a cell.

## CRM: AgileCell__Tool__CRM
- Site: https://crm.tool.cells.sovereignweb.site. Last commit 12a3d23, 5 Dec 15:56 UTC (U4 v1 frozen at f124ee6). cell.json status "forming".
- cell.json: lead cl-4.crm.keeper@dinis; maintainer cl-4.conductor.crm@dinis; members cl-4.conductor.crm, cl-4.crm.pm, cl-4.crm.historian.
- Keys in site/keys/: cl-4.conductor.crm, cl-4.crm.pm, cl-4.crm.historian. site/data/agents.json: empty.

| Agent | Session | State (list_sessions, 6 Dec ~03:52 UTC) |
|---|---|---|
| cl-4.crm.conductor (was cl-4.conductor.crm) | session_015gaHdbCdadytR9EjE8f6TB | idle; last 6 Dec 03:41 |
| cl-4.crm.keeper | session_015gaHdb5eeTAw35BUD3cEJg | idle, review ready; last 5 Dec 16:00 |
| cl-4.crm.pm | session_015gaHdcgomdrixDZEQ3t8JT | idle; last 5 Dec 15:56 |
| cl-4.crm.admin-dev | session_015gaHda3eoqgV2rzjyQEcRa | blocked: attach AgileCell__Tool__CRM, push to Site__Agent__CRM and Site__Agent__Dev |
| cl-4.crm.design | session_015gaHddMTxhtQCp7pbqaG4v | idle: cell repository attach refused |
| cl-4.crm.onboarding | session_015gaHddBBaqDjAkKcxhZNTt | idle: both attaches refused |
| cl-4.crm.llm | session_015gaHdaJoPUtyLcJn6kwZny | blocked: waits for "go" on four set-up steps |
| cl-4.crm.ontologist | session_015gaHdaud9jtrhkmgUyRoKe | 🔴 blocked: push of b9cfdcb to the cell repository, policy line naming cl-1 |
| cl-4.crm.historian | session_015gaHdeN7ghJ6fgY6fAmQq2 | blocked: keeper line in the policy file; vault sealing |
| cl-4.crm.sherpa | session_015gaHdaTjuf1KKnCTa63VCa | blocked: permission rule, walk vault (C11) |
| cl-4.crm.librarian | session_015gaHdd7PsomqeFD2WUS21J | idle: push access to the cell repository pending |
| cl-4.crm.qa | session_015gaHdanynzZn5crSvuCdxr | blocked: cell repository attach refused; team vault m330f3fd seal |
| cl-4.crm.email | session_015gaHdbc2kiHKfep88ZAMua | blocked: Dinis's answers 5a to 5d (questions.json, dev 10d1b95) |
| cl-4.crm.vault-share | session_015gaHdaFhrm4c9kLGUrzetN | idle; its fixes landed (fb4108a) |
| cl-4.crm.vault-app | none | never started (create_session refused, 3 Dec) |

Stale or missing:
- cell.json names three members; at least twelve agents work in the cell. Missing: keeper (lead), admin-dev, design, onboarding, llm, ontologist, sherpa, librarian, qa, email, vault-share, design-agencies (child cell lead).
- cell.json and the key file use the old name cl-4.conductor.crm; titles now say cl-4.crm.conductor (folder paths and key files stay as they are, per the naming rule).
- No key in the cell repository for the lead, cl-4.crm.keeper.
- Five agents cannot attach the cell repository (admin-dev, design, onboarding, qa, ontologist's push); most CRM sessions last moved 5 Dec ~15:26 UTC.
- cl-4.services.pipeline and cl-4.services.critic were started from the CRM conductor's session; they now belong to cl-4.services.conductor (not this cell).
- keeper, pm and admin-dev are cl-4.crm.conductor's agents (its children for recycle and archive): Dinis, ~03:55 UTC 6 Dec, relayed by cl-4.maestro.

## Gmail: AgileCell__Tool__Gmail
- Site: https://gmail.tool.cells.sovereignweb.site. Last commit 76ca955, 3 Dec 13:09 UTC (the IaC seed). No work recorded since.
- cell.json: lead cl-4.gmail@dinis; maintainer conductor.c@SovereignWebsite.dinis; members none. Keys: none. agents.json: empty.

| Agent | Session | State |
|---|---|---|
| cl-4.gmail | session_015gaHde8XcU6CJdEckf8xFH | 🟡 blocked since 5 Dec 15:31: a drafted reply to cl-4.crm.email waits for Dinis's word |

Stale or missing:
- Maintainer conductor.c is not an account 4 agent; account 4 has no Gmail conductor.
- The lead has no key in the cell repository and is not in agents.json; the maestro's cells.md has its home as "Site__Agent__Mail (to confirm)".
- Kept: Dinis, ~03:55 UTC 6 Dec, relayed by cl-4.maestro: "because you're gonna have to do a lot of work on it". State: no work yet.

## Design agencies: AgileCell__CRM__Design-Agencies (child of the CRM cell)
- Site: https://design-agencies.crm.cells.sovereignweb.site. Last commit 9c4574b, 6 Dec 03:48 UTC.
- cell.json: lead cl-4.crm.design-agencies@dinis; maintainer cl-4.crm.conductor@dinis; members none.
- Keys: cl-4.crm.design-agencies, cl-4.crm.design-agencies.researcher, cl-4.crm.design-agencies.journalist, cl-3.crm.design-agencies. agents.json: researcher, journalist.

| Agent | Session | State |
|---|---|---|
| cl-4.crm.design-agencies (lead) | session_015gaHdaZQyQX9oSEkJncimd | running |
| cl-4.crm.design-agencies.researcher | session_015gaHdaL53S6rjyqeKpCEs2 | idle; hook notes on dev 96fbc37 |
| cl-4.crm.design-agencies.journalist | session_015gaHddaPbRMsjd6Vud7hc8 | idle; drafts on dev, publication waits on Dinis |
| cl-3.crm.design-agencies (account C counterpart, T-002; new cl-3 asks on hold until Dinis's morning review, 6 Dec) | session_01Kw9UwChfxBBmWXE3U7w36H (from its commit trailer) | joined 6 Dec 03:25 UTC; cross-account inbox round trip done 03:55 |

Stale or missing:
- Not in the maestro's cells.md at all.
- cell.json members empty; agents.json lacks the lead and the cl-3 counterpart.
- Settled: the exposed read key recorded in 9c4574b was rotated by the cell (vault tcxs5tse deleted, replaced by 3hmmqijh, docs/lane-mvp.md b196a79) and cl-4.security told (cl-4.maestro, 6 Dec).

## Not cells (account-wide agents, kept here for reference)

| Agent | Session |
|---|---|
| cl-4.maestro (gen 3) | session_015gaHdbLS9JYUiK8ihyRkNi |
| cl-4.decisions (gen 2) | session_015gaHdeAVBckfCVaBjho53x |
| cl-4.security (gen 2) | session_015gaHdcA1bmYJ7P3jWfFw9u |
| cl-4.counsel | session_015gaHda71UMJjMhSxMcTB1d |
| cl-4.sherpa | session_015gaHdbMTu4qJYrDzF3H3fD |
| cl-4.infra | session_015gaHde6kToHbUHDD8AN72E |
| cl-4.services.conductor (the Factory of services) | session_015gaHdb3HmLGC89s6FhSJmR |
| cl-4.agent-map.conductor (Agent Map; its cell repository not yet made) | session_015gaHdd1q1iJyWAU6nhF4zB |
| cl-4.github (home Site__Agent__GitHub not yet made) | session_015gaHdbCzB5UAU7kbKd84p5 |
| cl-4.abp | session_015gaHdauHJFrh5sNmknvUjw |
| cl-4.agile-cells.conductor (this roster) | session_015gaHdc7tcCqhg5Szo6FmBp |

I read the first 100 sessions of list_sessions (newest first); older ones were not read.

## Agile Cell repositories in other hands (6 Dec, from list_repos)
SovereignWebsite has 36 AgileCell__ repositories and PrompTugal 12; AgileCells holds only AgileCells-AgileCells__IaC. Only the three above are known to be account 4's; the others' leads and accounts are not yet read.
