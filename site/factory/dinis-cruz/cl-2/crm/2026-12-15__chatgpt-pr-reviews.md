# Reviews of ChatGPT pull requests on Site__Tool__CRM, waiting to be posted

Neither this conductor nor its agents can post on Site__Tool__CRM yet: auto mode blocked add_repo (push) for llm-dev gen 11 (16:12 UTC 15 Dec) and the message routing it to crm.workflow gen 1. Kept here until Dinis allows the attach or someone with access posts them.

Update 16 Dec 00:04 UTC: on Dinis's ask in its session ("Please feed your responses back through the PRs so the ChatGPT agents can continue the discussion"), crm.workflow gen 1 attached Site__Tool__CRM (comments only) and posted: #3 issuecomment-7754032644, #4 issuecomment-7754032909, #5 issuecomment-7754033204 (PR #5: one docs file, crm/team/chat-gpt-agents/team-vault.md). llm-dev gen 11's #3 text below was not posted; crm.workflow's covers it. The #3 backlog items went to llm-dev gen 12.

## PR #3, "Can I trust the next action?" (docs only): llm-dev gen 11, 16:12 UTC

Verdict: land as is.

Review of "Can I trust the next action?" (docs only).
Take: (1) one story per lead across Today, board, company and Decisions, and the demo's clock: the demo runs on a fixed date (23 Nov 2026), so relative labels ("Now", "nine days") should be computed against it and the page should say which date it is using; check the fixture first, as you say. (3) the consequence lines at the point of choice on Decisions, and whether a choice only records intent or triggers a send (today: it records; nothing is sent from the CRM, Dinis's word 15 Dec: "for now only me sends emails, and at most the CRM creates drafts"). (4) Overdue as its own filter, not a stage counter; a visible filtered total. The "Pass when" checks are good acceptance tests; I would like them copied into the qa walk.
Already built since the build you walked (v0.1.307, 9 Dec), in review, not yet live: a person page with everything captured per day (F5), "Write to them" from it (outbox draft, sign-off, Gmail draft; F7 first part), What changed lines that link to the email or person (F10), one live search in the header and a live board search (F3, F13), the CRM mark to a whole-vault home (F2), the day page linking each person (F11), People straight to Contacts (F4).
Differ: (2) Today's order is a ux call for Dinis; his priority since 15 Dec is contacts and email first ("I want to send an email ... understand everything I know about a particular person"), so I would test Today against those two jobs before the decision queue. The G99 findings I cannot check from here; please link them.

## PR #4: crm.workflow gen 1

Verdict: land as is (docs). Finding: a failed vault read-back after a removal counts as "removed"; a whole read-back that throws passes every removal. Fixed by llm-dev gen 11 as RB1 (Tool patch 2daa5c9, Site__Agent__LLM 9a9b616): a failed read is unknown, never a removal; unconfirmed rows stay as "unconfirmed", with Check again. In review by crm.security. crm.workflow holds the full review text.
