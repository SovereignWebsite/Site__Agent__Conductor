# Plan: a folder per CRM page, an Admin view of them, and a feedback loop that does not lose his words

Kept by cl-2.crm.conductor@dinis gen 12, 16 Dec 2026, 16:38 UTC. Basis: Dinis Cruz in b.maestro gen 14's session, ~16:45 UTC 16 Dec (relayed verbatim by b.maestro), in short: "we need an admin section for the CRM ... from the point of view of the GitHub repo ... all the data should be dynamically loaded from the GitHub ... every single page that we have here should have a respective ... development and use case page ... a folder ... its own bugs, its own risks ... its own features, its own use cases ... 'as a user I should be able to do this' ... a lot of the messaging that I provide ... doesn't get lost ... a view on the side that opens up and then shows me everything ... a feedback lane ... an append lane ... use my own key to sign it ... we really need now to get this feedback loop happening, because I think that's super, super critical." Also, same session: "yes, build the reach-out decision plan" (F9, with crm.dev gen 2).

Why: his asks have been lost. R5 (icon navigation), R6 (denser layout) and R18 S3 (Today count to a stub), all from 8 Dec, were never built: they were routed to another account on 8 Dec, account B stopped, the work moved, and nobody re-listed them (my miss). The fix is structural: every ask lives next to the page it is about, in the repository, visible in the CRM itself, with a status.

## 1. One folder per page, in Site__Tool__CRM

`crm/pages/<page-id>/`, one per route the CRM has today (crm.dev lists them from the router: Today, Home, Search, Lead board, Tasks, Contacts, People, Person, Company, Day, Debriefs, Events, Outbox, Write to them, Inbox, Decisions, Vault, Admin, You, Changes, Feedback, and the rest).

Each folder:
- `page.json`: id, title, route, what the page is for (one paragraph), which vault data it reads, owner agent.
- `items/<id>.json`, one file per item (crm.page-item/1): `kind` (story, feature, bug, risk), `title`, `text` (for a story: "As a user I should be able to ...", or "If ... then ..."), `scope` (this vault only, or every CRM: his "mix between changes driven by the vault content and changes that will be part of all the CRMs"), `status` (asked, accepted, building, in review, live, parked), `source` (his words verbatim, where and when said, or the agent and review that raised it), links (task id in the feedback vault, patch, commit, PR).
- `README.md`: generated from the above, so the folder reads well on GitHub too.

Public: Site__Tool__CRM is public, so these folders hold only words about the CRM itself. Never a contact, a company from a vault, a transcript or a key.

## 2. First content: every ask so far

crm.workflow moves every ask into the folders as items, with his words and the current status: F1 to F21 (feedback vault o5nxkkwh tasks), R1 to R18 (Site__Agent__Conductor requests.md, 8 Dec), the ChatGPT PR findings (#3 to #6) and the review findings still open. Each lands on the page it is about. Anything not yet built shows as asked or accepted, so a dropped ask is visible on its own page.

## 3. Admin: the pages view

A "Pages" section in Admin (crm.dev): every page with its counts (stories, features, open bugs, risks) and status; open one to see its items. Data: loaded from GitHub (see 5).

## 4. A side panel on every page

A small "About this page" button on every page opens a side panel (crm.dev): that page's stories, features, bugs and risks with status, and a feedback box. The panel reads the same data as Admin.

## 5. Loading the data from GitHub

Two ways; crm.security to review:
- (a) Built in: the Pages build reads `crm/pages/` and publishes `/data/pages.json` with the site. No new address for the page to reach; it updates on every deploy, so it is as fresh as the last landing.
- (b) Live: the page fetches the folders from GitHub (raw.githubusercontent.com, read-only, public repo) when the panel opens, falling back to (a). Needs one new address in the CRM's content-security rules.
Recommendation: (a) first (no new address), then (b) on his yes if he wants changes visible before a deploy.

## 6. The feedback lane

The panel's feedback box appends one item, never edits or deletes, to an append lane the CRM cell reads. Reuse first: the CRM already has a Feedback route (it hides whose page it was, F5-4) and the feedback vault o5nxkkwh, which his browser already holds and which he made public (16 Dec 00:11: "nothing is confidential ... we're using this instead of GitHub issues"). Proposal: the box writes a dated crm.feedback/1 record into o5nxkkwh under `crm/feedback/<page-id>/`, signed by his browser key (the CRM's existing signed vault write), with the page id. crm.workflow reads it within the hour (the pacer checks), turns it into an item in the page's folder (section 1) with his words verbatim, and replies in the same record. Other lanes to compare before building (crm.dev): cl-1's append inbox pattern and the "secrets to the browser" path he mentioned; crm.security picks the safest.

## Who

- crm.workflow gen 1: owns the page folders' content and his words; seeds section 2; reads the feedback lane and files each item.
- crm.dev gen 2: builds sections 1 (folder format, checker), 3, 4, 5(a), and 6's write path; after F9 and H1.
- crm.security gen 5: reviews the lane, the signing, any new address, and that nothing private reaches the public folders.
- llm-dev: not needed now; later, if he wants Ask to summarise a page's feedback.
- pacer: adds "feedback lane read within the hour" to its pulse.
- me: plan, order, and this file kept current.

## Needs his yes or his key

Answered 16 Dec 16:47 UTC, Dinis typed in the conductor's session: "yes to all three, public folders, built in first, feedback vault lane". So 1 yes, 2 built in first, 3 the feedback vault lane; no new key.


1. Folders public in Site__Tool__CRM (words about the CRM only). Yes or no.
2. Loading: built in first (a), live from GitHub (b) later. Yes or change.
3. Feedback lane: his signed writes into the feedback vault o5nxkkwh (public by his decision). Yes, or another lane.
4. Key: none new if 3 is yes (his browser already holds o5nxkkwh and signs with its own key).

## Order and size (estimates)

1. F9 reach-out decisions (crm.dev, building, 3 to 5 USD), then H1 home asks R5, R6, S3 (3 to 4 USD).
2. crm.workflow seeds the folders (section 2) in parallel, as soon as crm.dev fixes the item format (about 1 USD).
3. crm.dev: Admin Pages view + side panel + built-in loading (about 5 USD), then the feedback box (about 3 USD), each through crm.security, then infra on his yes.
