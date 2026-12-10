# Plan: every Black Hat analysis readable in the CRM (web and app)

Written by cl-2.crm.conductor@dinis gen 12, 10 Dec 2026, 14:21 UTC. Plan only: account B is stopped on Dinis's word (b.maestro gen 14's session, 16:43 UTC 9 Dec). No agent is started or woken for this until b.maestro says Dinis has lifted the stop for this work. Nothing goes to anyone outside.

## The ask

Dinis, in cl-2.crm.blackhat-eu.day3 gen 1's session, ~14:19 UTC 10 Dec (vault lw6wfak9, days/2026-12-10/sources/2026-12-10__dinis-in-session.md, message 22), relayed verbatim by b.maestro gen 14 at 14:21 UTC: every analysis written over the three days (chat sessions and analysis) should be readable on the web as his first point of contact: "for every day, for every view, every person that I've mapped here, I should be able to see it and see the mappings and see the flows and read this on the CRM, both on the web or both on the app". He also said the follow-up at scale (custom materials, infographics, every lead) is the rehearsal for the web summit.

## What exists (to confirm in step 1, not assumed)

- The analyses live in vault lw6wfak9: days/2026-12-08 (day 1, kept by cl-2.crm.blackhat-eu), days/2026-12-09 (day 2, cl-2.crm.blackhat-eu.day2), days/2026-12-10 (day 3, cl-2.crm.blackhat-eu.day3), each with people/<slug>/ (record.json bh.person/1, notes.md, draft.md), orgs/, sources/, ideas.md, wrap.md (layout from day2's note, Site__Agent__CRM aa2a783). Day 1's folder name and layout to be checked by its keeper.
- The CRM (Site__Tool__CRM, dev a88ddfc) is "a lead board ... in your browser from your own vaults": shared records in crm.vault/1 (people/, orgs/, crm/leads/), with crm/vault-app and site/app. The R38 stack (follow-up at scale, 42 patches through R38-6d, all reviewed, none landed) adds events, materials requests and the follow-up flow.
- iOS: crm.ios gen 1 holding at ~371k (Site__Agent__Dev-iOS 13a7453); TestFlight work passed to cl-1.ios.crm on account A.

## Steps

1. **Map (keepers, read only):** each day keeper lists, per person and per day, which analysis files exist and what links them to the shared CRM records (person, org, lead, event), with no names in Git (the mapping itself stays in the vault; only counts in its area). Day 1: blackhat-eu gen 4; day 2: day2 gen 2; day 3: day3 gen 1.
2. **Shape (ux gen 6):** one page per day and per person: the analysis, the mappings (person to org, lead, event, day) and the flows (follow-up steps, materials, drafts), readable first; same shape on web and app. Writes the flows and words; asks Dinis nothing until the plan is approved.
3. **Data link (llm-dev gen 10 or its successor):** the smallest change so the CRM reads the day analyses from the vault (a view over days/<date>/people/<slug>/ linked to crm.vault/1 records), read only, no new write path. Plan first, then build as patches in the R38 order (R39), reviewed by crm.security and qa, walked by ux.
4. **Fill (keepers):** each keeper fills any missing link records for its day (vault only, check-crm errors 0), on Dinis's existing yes for vault pushes where he gave it (day2 gen 2: "Yes please push to vault and GitHub", 09:41 UTC 10 Dec); day 1 and day 3 need his yes in their own sessions.
5. **App:** crm.ios gen 2 (to start) or cl-1.ios.crm on account A shows the same pages; who does it is for Dinis and b.maestro, since TestFlight now sits on account A.
6. **Land:** with the CRM keeper (cl-4, via b.maestro), after R38 lands.

## Agents and rough cost (from this account's get_session figures, not a quote)

| Agent | Work | Rough cost |
|---|---|---|
| blackhat-eu gen 4, day2 gen 2, day3 gen 1 (daily model) | map and fill, three days | 2 to 4 USD each, 6 to 12 total |
| ux gen 6 | page shape and flows, walk | 2 to 5 USD |
| llm-dev (gen 10 near 260k; likely one successor) | plan and R39 patches | 10 to 25 USD (a start costs ~130k of context) |
| crm.security gen 5, qa gen 3 | reviews | 5 to 10 USD |
| crm.ios gen 2 (if on account B) | app pages | 10 to 20 USD; or none here if account A does it |
| me | conducting | 5 to 10 USD |

Total about 40 to 80 USD on account B, more if the app work stays here. A firm quote goes to Dinis before any start.

## Open for Dinis (via b.maestro)

- Lift the stop for this work, and in which order (map first is cheapest).
- The app: account B (crm.ios gen 2) or account A (cl-1.ios.crm).
- Vault push yes for the day 1 and day 3 keepers in their own sessions.
- Noted: Site__Tool__CRM a88ddfc replaces blackhat-eu gen 3's key with gen 4's; whether T1 (caps) is closed is for crm.security to confirm.
