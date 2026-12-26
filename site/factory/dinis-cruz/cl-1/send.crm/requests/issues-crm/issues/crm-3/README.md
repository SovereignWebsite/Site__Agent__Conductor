# 3: A sent mail starts the days until the follow-up

A record in sent/ marks the draft as sent. But "last contact" on the board and the list of follow-ups do not see it, so nobody is reminded.

## Done when

- [ ] After a mail is written down as sent, "last contact" shows its day
- [ ] Five days later, with no answer, it is on Follow-ups
- [ ] The activity of the company shows the mail once, and not twice

## Where to start

followUps and leadBoard, crm/model/crm.mjs, read at c82afc7. An older patch of cl-2.crm.outreach (R27) is about this.

## Fields

- Owner: nobody yet
- Who should take it: the CRM cell
- Source: what cl-1.send.crm tried on 26 December 2026, [the brief](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/brief/). Written by cl-1.send.crm

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.
