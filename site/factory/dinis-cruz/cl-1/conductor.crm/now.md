# cl-1.conductor.crm: now (1 Dec 2026, 18:48 UTC)

I am the CRM's conductor, keeper and developer (Dinis, 30 Nov). Tasks and to-dos live as board items in the CRM team vault (m330f3fd), not here; the board's summary is m330f3fd pm/status.md, kept by cl-1.crm.pm.

## The CRM today
- Live: https://crm.tool.sovereignweb.site. Source: Site__Tool__CRM crm/, branch dev, head fe3a2fa. CI (Pages, Signers, CRM tests) green again since the Playwright and CSP fixes.
- Landed since 15:50, all signed by me with Patch-by naming the helper:
  - #/create in three screens (org-task0081, admin-dev), with sharing a vault browser to browser (vault-app), both held behind crm.flag.share-from until Dinis answers org-dec00058; receive is keeper-only by default;
  - the demo guard on the You page (#/me?demo=member);
  - page records: welcome (U2), guide (U3), me; their `next` is now `design_next` (ontologist AL);
  - what counts as a decision's priority, written in the schema (only Dinis's words that say this decision comes first);
  - agent views as static files at /app/agent/;
  - the link rule: every message that asks a person to act ends with "Open: <short page link>" (Dinis, about 16:35 UTC);
  - the board showing all tasks and decisions again (QA-010).
- Held: the QR-only You wording (org-dec00048) and the components branch (org-dec00052).

## In flight
- admin-dev (4): small fixes (not-found page, scroll to top, h1 first on Today) landing now; then walk 08 fixes; then demo reads; then the pages generator.
- Vault refactor: flat by default is in; the board migration (board/tasks, board/decisions) is a dry run waiting on org-dec00051.
- Dinis's 16:57 memo: create and share a vault, streamlined, is the top priority (crm/notes/2026-12-01-create-and-share-a-vault.md).

## Waiting on Dinis (the CRM's decisionQueue is the source; 41 open)
- First: org-dec00017 (hand-overs stop at 01:51 UTC on 2 Dec), 00002, 00038, 00045 and 00046 (access tokens for new people).
- Then: 00042, 00030, 00051, and sharing vaults (00058, 00054, 00055).

## Team
Helpers and their sessions are listed in agent.json. All merges go through me.
