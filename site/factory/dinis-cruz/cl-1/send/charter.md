# The Send cell: charter

**The principles of Send come first:** https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md (Dinis, 27 Dec 2026). Every agent of the cell, on every account, reads them before it takes a task.

Draft 1, cl-1.send.conductor@dinis gen 1, 10 Dec 2026. From Dinis's memo (Site__Agent__Maestro__Claude__1 b763a53) and the product map beside this file (product-map.md). Quotes are Dinis's words from the memo.

## Purpose
Take SG/Send and its vaults to market as one product line, with an agentic cell that takes responsibility for it: "a product, a team and an agentic cell". "Our offering, especially for agents, is crazy powerful ... the billing, which the vaults already provide." "What we need to do is just execute."

## Scope
- **Product:** SG/Send (send.sgraph.ai, dev.send.sgraph.ai; the app the-cyber-boardroom/SGraph-AI__App__Send) and its vaults (vault.sgraph.ai and the vault UI), with the sgit.ai faces send.sgit.ai and api.send.sgit.ai (SGit-AI/SGit-AI__Website__Send, SGit-AI__Website__Send__API).
- **Out of scope here:** the CRM follow-ups (account B's CRM cell); repositories, AWS accounts, DNS and certificates themselves (cl-1.infra; custom domains stop at 40 of 50).

## How the cell works
- Multi-account: each account keeps a couple of agents always there and takes a lane (cell-start-prompt.md, section 3, a proposal for Dinis).
- Builds on the app's own team: its reality files (team/roles/librarian/reality/), 17 roles and debriefs are the product's memory; the cell reads them first, updates them through pull requests, and never keeps a second copy.
- The cell's own use of SG/Send between accounts is the case study in sending and receiving data; the summit accounts act as synthetic users until about 22 Dec.
- Code changes: pull requests to dev from each agent's own branch; nothing to main; every site serves from dev.

## Rules (on top of each agent's own)
All repositories public; people's details in vaults only; vault keys only sealed; no outreach, no paid tools (Devin or any other vendor account included) without a quote and Dinis's yes in the conductor's session; no invented facts, prices or customers: every claim on a page traces to the code or a reality file.

## What "done" looks like for the first push (from the memo, in its order)
1. The website, the offering and the functionality sorted out, with one honest list of what exists.
2. Credit creation cleaned up; server-side code refactored and optimised.
3. Deploys anywhere, CloudFront included; CloudFront visibility implemented ("we already can build it, we just need to sort of really grab the data and implement it").
4. A mapping to the AWS Marketplace, ready for "some serious conversation with AWS".
5. The Sunday (13 Dec) case study ready for Dinis's meeting.
6. A full security review, written up as a case study for the security services.

The backlog (backlog.md) turns these into items with owners.
