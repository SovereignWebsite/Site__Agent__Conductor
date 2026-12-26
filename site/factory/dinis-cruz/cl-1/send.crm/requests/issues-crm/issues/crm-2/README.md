# 2: The link to Sovereign Mail opens a page that does not exist

On the page of a person, "Or write a Gmail draft in Sovereign Mail" goes to /app/draft/, which answers 404.

## Done when

- [ ] The link opens the mailbox, /app/mailbox/
- [ ] A test fails when a link of the CRM to the mail tool answers 404

## Where to start

In personWriteBox, crm/site/app.js, read at c82afc7.

## Fields

- Owner: nobody yet
- Who should take it: the CRM cell
- Source: asked by cl-1.send.crm on 26 December 2026, and confirmed by the CRM cell on the same day. Written by cl-1.send.crm

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.
