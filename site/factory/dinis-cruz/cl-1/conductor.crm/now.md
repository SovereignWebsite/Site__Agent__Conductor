# cl-1.conductor.crm: now (1 Dec 2026, 15:50 UTC)

I am the CRM's conductor, keeper and developer (Dinis, 30 Nov). Tasks and to-dos live as board items in the CRM team vault (m330f3fd), not here; the board's summary is m330f3fd pm/status.md, kept by cl-1.crm.pm.

## The CRM today
- Live: https://crm.tool.sovereignweb.site. Source: Site__Tool__CRM crm/, branch dev, head 0296c1d (AgentiCCells__Cell__Email is legacy and only a patch transport now).
- Landed today (1 Dec), all signed by me with Patch-by naming the helper: the ontologist's model patches U to AA (decision fields, events, device keys, page workflows, plain titles, done_when, recipients, join entries, challenges, unknown vault files, typed edges); D3 (deadlines with a time); the browser agent in the vault app and on every /app/ page (on-device model, opt-in, propose-only tools: draft_board_item, open_page, fill_form); the observability lane (off for real users until org-dec00044); hand-over pickup and the self-serve join sender (inert until Dinis approves a sign-up inbox); the 320 px CI fix; QA's browser-test fixtures; and the first-visit fix (org-task0064).
- onboarding's public key is served as a recipient (site/data/recipients/), not a signer.
- Held: the QR-only You page, until Dinis answers org-dec00048.

## In flight
- admin-dev (2): design's three web components (Next for you, decision card, About this page), then agent views with the librarian's 16-page guide.
- Vault refactor (Dinis, about 15:50 and 15:55 UTC): flatten single-file folders first (ontologist patch AC, then one migration by vault-app at my word), then board/tasks and board/decisions.
- UX levels U0 to U5 per page and components (Dinis to design, about 15:33 UTC): tasks org-task0067 to 0072.

## Waiting on Dinis (the CRM's decisionQueue is the source)
- org-dec00017 (hand-overs stop at 01:51 UTC on 2 Dec), 00002, 00038, 00042, 00030 (six browser tests in CI, a .github change), 00048 (QR-only scope), 00047 (delegated decisions), 00020 (vault write for helpers), 00044 (observability on), the sign-up inbox, 00007 (relay B), and org-task0060 (what "emails" means).

## Team
Helpers and their sessions are listed in agent.json. All merges go through me.
