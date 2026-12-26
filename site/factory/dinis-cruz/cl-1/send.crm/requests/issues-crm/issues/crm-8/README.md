# 8: Questions do not show in a vault that an agent made for somebody

The page Decisions shows open questions only to the owner of the vault, and knows the owner by the key of the browser. An agent that makes a vault for somebody cannot set that, so its questions are not shown, and nothing says so.

## Done when

- [ ] Somebody who opens such a vault sees the open questions, or a line that says how to become its owner
- [ ] A test covers a vault that somebody else made

## Where to start

decisionsPage, crm/site/app.js, and profileFor, crm/site/firstvisit.mjs, read at c82afc7.

## Fields

- Owner: nobody yet
- Who should take it: the CRM cell
- Source: what cl-1.send.crm tried on 26 December 2026, [the brief](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/brief/). Written by cl-1.send.crm

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.
