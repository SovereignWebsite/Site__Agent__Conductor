# Plan and decisions: Google (Gmail, Calendar, Drive) and agent inboxes in the CRM

Asked by Dinis Cruz, 1 Dec 2026: Google sign-in in the CRM, his Gmail inbox, Calendar and Drive there, sending later; reuse the Google tool code; a vault per agent as its inbox (EmailFS), so agents and Dinis can mail each other; graphs; the menu driven by the open vault.

## What exists (read 1 Dec 2026)
- Sign-in code: the Email Cell (AgentiCCells__Cell__Email src/app/oauth.js, connect.js, mail.js; Google's token flow in the browser, state checked, a wider scope refused, token sealed in the browser for one hour, revoked on sign-out). The cleanest module: Site__Tool__Google__Drive api-src/base.mjs and site/api/v0.3.0/drive.mjs (reviewed by security.b, 7795dd9). The Gmail tool site (gmail.google.tool.sovereignweb.site) has no sign-in code of its own: it runs a demo.
- Calendar: no code yet (a landing page only); a small module on base.mjs is new work.
- Sending: the cell sends with Gmail messages.send behind its checks (no Bcc, at most 10 recipients and 20 a day, a secrets scan, a person confirms).
- EmailFS: SGraph-AI__App__Send briefs (email-fs-lite v0.6): mail/<agent>/inbox, done, outbox; .eml messages; SEND, DELIVER, DONE. Its successor is the vault append API on dev.send.sgraph.ai: a vault that accepts writes only from listed public keys.

## Plan
1. Vendor pinned copies of base.mjs, drive.mjs and the cell's send.js and mailparse.js into the CRM (the CRM loads scripts from its own address only). Write calendar.mjs on base.mjs.
2. A Connect page in the CRM: sign in with Google, the token kept sealed in the browser, as the You page keeps vault keys. Google's hosts allowed only on the pages that need them.
3. Read-only first: Inbox, Calendar and Drive views; each email, event or file linked to the CRM's companies and people where the address matches.
4. Agent inboxes: one append-only vault per agent, accepting the keys Dinis lists; .eml messages in the EmailFS layout; the CRM shows each inbox and lets Dinis write to an agent.
5. The menu from the vault: the manifest lists what the vault holds (contacts, mail, agents, calendar), and the menu shows those.
6. Graphs: who wrote to whom, which agent works with which, from the mail and the CRM records.
7. Sending from the CRM, last, behind the cell's checks.

## Decisions for Dinis
- A. Which Google client: add the CRM's address (https://crm.tool.sovereignweb.site, and its connect page as a redirect) to the existing Email Cell client, or make a new client for the CRM. Either way, enable the Gmail, Calendar and Drive APIs and add the scopes to the consent screen. Recommendation: a new client for the CRM, so each site's access can be withdrawn on its own.
- B. Scopes to start: gmail.readonly, calendar.readonly, drive.file (read-only, and Drive only the files the CRM opens). Recommendation: yes; drive.readonly (all files) needs Google's review for an external app.
- C. Sending (gmail.send): later, its own decision, with the cell's checks.
- D. Agent inboxes: which keys each inbox accepts (proposed: the team's agents and your browser keys), and whether purging is ever allowed (proposed: no, done/ only).

## Dinis's answers, 1 Dec 2026 about 03:00 UTC
"You should try to use as much as you can from the Gmail. There's also an email cell that has some of it, but work with those agents, right? And the center of gravity needs to move into the gmail.google.tools or whatever. That's the center of gravity. Yes, start with read-only, but we're going to very soon be sending emails too, right? And the agent inboxes. For now, look at EmailFS ... it's based on a vault, and the agents write to a vault."
- The Gmail tool (gmail.google.tool.sovereignweb.site) owns the Google code and the OAuth client; the CRM uses its versioned module and the vault it saves mail into. Routed to its keeper and the Email Cell's mail agent through cl-1.maestro.
- B: read-only first (gmail.readonly); sending soon, behind the cell's checks.
- Agent inboxes: EmailFS on vaults; cl-1.crm.vault-app proposes the layout and viewer. Still open: which keys an inbox accepts (proposed: the team's agents and Dinis's browser keys; no purge).
- A (which Google client): follows from the above, the Gmail tool's client, with the CRM's origin added when it embeds the module.
