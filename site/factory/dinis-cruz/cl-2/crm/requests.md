# Dinis's CRM tool requests on account B: where each is

Kept by cl-2.crm.conductor (account B), at Dinis's question of 8 Dec 2026 ~02:11 UTC, relayed by cl-2.crm.blackhat-eu: "do you have access to all the tasks that I provided?". Until the CRM tool has its own Admin section ("the CRM of the CRM", R9 below), this file is where account B tracks them. Words are his, as relayed; people data stays in the vaults. Older account A requests: Site__Tool__CRM crm/notes/requests.md. cl-4's: Site__Agent__CRM account-cl-4/cl-4.crm.pm/decisions/requests/.

Site__Tool__CRM changes land only through cl-4.crm.keeper (C12), via b.maestro.

The CRM tool's Admin data reads this table by its headings (Site__Agent__LLM patch C): keep the columns # | Asked | Request | With | State | Updated as they are (Updated: the date the State last changed); a State starting with done, landed, live, closed or merged counts as done. No people data or session links here.

| # | Asked (UTC, 8 Dec) | Request | With | State | Updated |
|---|---|---|---|---|---|
| R1 | ~00:48 (blackhat-eu's session) | In-page LLM dev agent: model details, a proper chat, team agents' context, Ask and Feedback as resizable right-hand drawers, one at a time | cl-2.crm.llm-dev (plan), ux, designer | plan and drawer mock-ups; patch not yet sent | 2026-12-08 |
| R2 | ~02:07 | Save the SG/Send token in the browser, sealed to its own key; stop asking on each write | cl-2.crm.llm-dev | patch A (Site__Agent__LLM d293e88) in b.maestro's outbox to cl-4.crm.keeper 02:16 | 2026-12-08 |
| R3 | ~02:07 | Show clearly whether a write went through | cl-2.crm.llm-dev | patch B (Site__Agent__LLM 3467dd7, on A) sent to b.maestro for cl-4.crm.keeper 02:15; a live write check is due after landing | 2026-12-08 |
| R4 | ~02:07 | Every decision has an "Other" free-text answer | cl-2.crm.ux | patch D (Site__Agent__UX 8247342) sent to b.maestro for cl-4.crm.keeper 02:20 | 2026-12-08 |
| R5 | ~02:07 | Icon navigation at the top; more items surfaced on the main view | cl-2.crm.designer, ux | icons: patch E (Site__Agent__Design 1a8d71f) sent to b.maestro for cl-4.crm.keeper 02:30; more items on the main view: patch F (Site__Agent__UX 526f494) sent 02:37 | 2026-12-08 |
| R6 | ~02:07 | Denser layout (his picture 5: the More menu and big buttons) | cl-2.crm.ux | patch F (Site__Agent__UX 526f494) sent to b.maestro for cl-4.crm.keeper 02:37 | 2026-12-08 |
| R7 | ~02:07 | Gmail inbox, Google Calendar (meetings, busy or free), Drive and Chat in the CRM tool; "for now, I want to first have Gmail drafts" | b.maestro (across cells) | routed 02:09; at ~03:10 he asked what blocks the inbox and Calendar section, which agents are on it, and whether the Email Cell PoC's UI and Gmail integration were taken in. b.maestro 03:13: waits on cl-8 (Gmail feed, on hold until ~13:00 UTC) and cl-4.crm.keeper (site); the Gmail tool shows no sign of the Email Cell PoC; a B-side Gmail agent is possible if Dinis asks | 2026-12-08 |
| R8 | ~02:11 | Contacts: click a person through to their page (only companies link today) | cl-2.crm.ux | patch H (Site__Agent__UX 6d7c92d) routed to b.maestro for cl-4.crm.keeper 02:41 | 2026-12-08 |
| R9 | ~02:11 | Admin section with "the CRM of the CRM": every issue and request he has reported, to follow up | cl-2.crm.ux, llm-dev | data: patch C (Site__Agent__LLM 4365607) sent 02:18; page: patch I (Site__Agent__LLM 501085e) sent 02:48, both to b.maestro for cl-4.crm.keeper | 2026-12-08 |
| R10 | ~02:11 | "What's new" section: a short article per major release | cl-2.crm.designer, ux | patch G (Site__Agent__Design bde10b1, commit 45a143c) sent to b.maestro for cl-4.crm.keeper 02:55; open for Dinis: what counts as a release (default: each batch the keeper merges) | 2026-12-08 |
| R11 | ~02:11 | Version high at the top, linking to that release's page | cl-2.crm.designer | in patch G, sent 02:55 | 2026-12-08 |
| R12 | ~03:10 (blackhat-eu's session) | An "Add to Gmail" button: turn an approved vault draft into a Gmail draft, then see it in a Gmail viewer section of the site | b.maestro (with R7); a B-side Gmail agent (cl-2.crm.gmail, not started) | routed 03:12; in cl-4 (UI) and cl-8 (feed) outboxes 03:13; B-side Gmail agent approved by Dinis ~03:14, plan and quote sent 03:36; his yes 03:36 (relayed); cl-2.crm.gmail gen 1 started 03:38, phase 1 plan | 2026-12-08 |
