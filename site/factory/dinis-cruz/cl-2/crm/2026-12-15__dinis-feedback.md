# Dinis's CRM feedback, 15 Dec 2026 (backlog for the CRM cell)

Relayed by cl-2.crm.workflow gen 1 (session_01Kw9UwEp3FLZPsvPXBBrC6R), given in its session; later items are appended as they come. Owner: cl-2.crm.conductor (routes each to its builder).

## F1, ~14:40 UTC: an Admin section in the CRM web

Dinis, verbatim (relayed): "can we add an admin section where we put all sorts of details including specific mappings that will exist in side the vault (or vaults) we are using / for example i would like to have a version of https://maestro.agent.sovereignweb.site/observatory/ in the admin which I can use to see exactly what is happening with all agents. so that I don't need to ask for pic2 which will (in fact already is) burried in the large number of messages in that chat session"

Read as: a new Admin entry in the CRM web's More menu (today: Hot list, Follow-ups, Contacts, Outbox, Import, Unlinked threads) with (a) the vault mappings (which vaults, which days and folders, which agent holds which key) and (b) a CRM-team observatory: each agent, its state, what it is doing or waiting on (the "CRM team around them" table), modelled on the maestro observatory. Status: not started. Next: shape (ux, as a sub-agent pass) and build (a new llm-dev generation with a fresh key), after the R38 plus R39 landing; quote to Dinis first.

## F2, ~14:57 UTC: the top icon goes home

Dinis, verbatim (relayed by crm.workflow; "Volunteer" in the dictation read as "the vault"): "first of all, the top icon should go to the home page, right? Which should be, I think, the page that contains the whole view for [the vault]". Read as: the logo or top icon links to a home page that shows the whole vault at a glance. Status: not started; with F1 and F3 after the landing.

## F3, ~14:57 UTC: a top-level search

Dinis, verbatim (relayed): "One of the things that's already missing here is the top level search. I should go to search and visualize the whole thing ... I want to find somebody, a name. I should go to just type it in, find the name. I want to find a company". Read as: one search box in the header across people, organisations (and leads, days), typing a name finds it. Status: not started; with F1 and F2 after the landing.

## F4 to F12, ~14:57 UTC (relayed by crm.workflow, his words verbatim there; summarised here, no names)

- F4: People should go straight to Contacts (today a page says "Your 54 contacts are on Contacts" with a button). He gave this before.
- F5: clicking a person's name should open everything captured about them from the vault (notes, screenshots, analyses), first on the page; today the name does nothing and the org page shows only empty fields.
- F6: a link at the top to open the vault itself in a new window (today a share button, no share token).
- F7: an inbox in the CRM (Gmail): see the whole inbox, read and send email, and email a person from their page. Goes beyond gmail G0/G1 (compose only; his earlier "for now we will send the emails manually", event c6faa762): needs his decision on sending from the CRM.
- F8: on a person: add details, add research, connect the dots, see who they are; agents that keep improving each record.
- F9: the Lead board flow does not fit: everything should be about deciding to reach out.
- F10: Today's "What changed" says "approve and send the follow-up" with no link to it: every such line must link to the draft or thread; think contacts and email first ("fundamental CRM"; "a massive set of forms" today).
- F11: a view of each day with the people met; vault-specific views are fine for now, generic later.
- F12: Today for Black Hat is "not a bad view" and should be well presented.
- Priority, his words: "let's start with the simple workflows. And the workflows are, I want to send an email ... I also want to understand everything I know about a particular person."
- crm.workflow is checking read-only whether the 54 contacts cover everyone from the 3 days.

Proposed order (for a quote to Dinis after the landing): 1) person page = everything captured (F5, F8 read side, F4); 2) send an email from a person (F7, F10 links), needs his yes on sending from the CRM; 3) top search and home (F3, F2), day view (F11); 4) Admin (F1), vault link (F6), lead flow (F9).

## F13, ~15:05 UTC: live search on the Lead board

Dinis (relayed): "ok so this leaderboard has a search but it needs to be in real time". Joins F3 (search). Vault check by crm.workflow (read-only): 56 unique people across the 3 days; 3 day-3 people lack a top-level people/ record (so missing from the CRM web's 54), and 1 top-level record sits in no day folder. crm.workflow adds the 3 on Dinis's yes in its session.

## Build status, 15:23 UTC (llm-dev gen 11, local, nothing pushed until its key reset and reviews)

- (1) Person page done locally: P1 everything captured, P2 pictures on demand, P3 links and People = Contacts (523/523, browser-person with axe). With crm.security gen 5 (P1 keeps person-folder notes text in memory, reversing R38-1). ~4 USD.
- (2) Email: E1 "Write to them" on the person page (new outbox draft through sign-off, Add to Gmail, he presses Send in Gmail) and E2 every "What changed" line links to its draft or thread (read-only thread page): building, ~5 USD. E3 needs Dinis's yes: (a) the CRM sends through Gmail after his sign-off; (b) the whole inbox in the CRM (read scope); quote 6 to 10 USD after crm.security shapes the rules.

## Decision, ~15:24 UTC: only Dinis sends email

Dinis, in crm.workflow's session (relayed verbatim): "yes, send the test email to me (but I will send this manually, for now only me sends emails, and at most the CRM creates  drafts)". So E3 (a) sending from the CRM is off; the CRM and agents at most create Gmail drafts, Dinis sends. E1 and E2 stand. E3 (b) (inbox read in the CRM) still open. Test: one Gmail draft to his own address, created by crm.workflow, not sent.

## F14, ~15:28 UTC: use the CRM to manage the CRM

Dinis (relayed by crm.workflow, verbatim): "so can we use the CRM to manage this CRM? for example we could use a vault that we both have access where you capture all question , actions, bugs and issues that I have put here, and you capture the answers ( should then be able to see these on the site)". Plan: a new feedback vault made by crm.workflow on Dinis's yes in its session, keys sealed to Dinis, the conductor and b.maestro, seeded from this file (one record per item, status, answer); shown on the site as a later llm-dev item. Also: crm.workflow's lane R1 confirmed by Dinis ~15:28 ("yes, that lane is right").

## F14 done, 15:50 UTC: the feedback vault exists

crm.workflow made vault o5nxkkwh "CRM: building the CRM" on Dinis's yes in its session ("yes, create the new vault"), seeded with F1 to F14 (feedback/F*.json, crm.feedback/1) and 5 areas as orgs and leads so the CRM web shows them today; 1 open decision (inbox read, E3 b, due 22 Dec); check-crm errors 0 (vault cf818b36ba83, d8a013f38ef0). Key sealed to cl-2.crm.conductor and b.maestro (Site__Agent__CRM crm-workflow/sealed/); Dinis's browser copy by his chosen route. From now on the vault is the record; this file follows it.
