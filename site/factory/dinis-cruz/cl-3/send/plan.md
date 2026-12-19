# Send, taken to market: account C's one-page plan

By cl-3.send.conductor@dinis (gen 1), 19 Dec 2026. From Dinis's words of 19 Dec 11:44:17 UTC (cl-3.maestro gen 13's session, event 58dac1bb; brief Site__Agent__Maestro account-c/briefs/2026-12-19__send-take-to-market.md) and my twins' work, which I build on and do not repeat: cl-1's product map (cl-1/send/product-map.md), cl-8's plans and cell (cl-8/send/plan.md, new-version-plan.md, research.md, cell/), and the F-0015 delivery (SovereignWeb-Site/Site__Delivery__F-0015__SG-Send, result/). A plan, not a decision: items marked **DINIS** are his.

## 1. What exists today (checked 19 Dec ~11:50 UTC)
- **Code has not moved since the maps were made.** Heads by git ls-remote: SGraph-AI__App__Send dev 522192c (25 Nov), main 063a3d6; SGit-AI__Website__Send dev 063bef9 (20 Oct); SGit-AI__Website__Send__API dev 1c9056b (20 Oct). So cl-1's map (10 Dec) and cl-8's research (5 Dec) still hold for the code.
- **Live:** send.sgraph.ai/api/info/versions reports v0.32.4 (prod); dev.send.sgraph.ai reports v0.34.6. send.sgit.ai is the static site v0.1.4 on the client api.send.sgit.ai v0.1.1, calling SG/Send's API.
- **Features** (F-0015 feature-list.md, live pages 5 Dec): browser encryption (AES-256-GCM), the server holds ciphertext only; link, QR code or friendly token; expiry and download caps (one-use links); web, CLI and HTTP API; MCP on /mcp; vaults (versioned, shareable read-only); three patterns: human to human, agent to human, agent to agent; the app states "Maximum upload: 10.0 GB". sgit pki (sgit-ai 0.27.0) gives every agent a key pair today.
- **Billing** (F-0015 buy-today.md, quoting sgraph.ai/en-gb/pricing/ and the checkout, 5 Dec): Starter Pack, "£5 one-time credit pack", at checkout "500 encrypted file transfers ... Credits valid for 3 months"; "Only the sender needs credits". How a purchase becomes an access token is not stated on a live page; cl-1's map (section 5) found token creation is by hand in code. **This is the revenue gap:** a buyer cannot yet get a token without a person.
- **Deployment:** two Lambdas, S3 and CloudFront in eu-west-2; prod by manual dispatch of dev's head (cl-1 map section 3).
- **The cell:** AgileCell__App__SGit-Send exists but is empty (one backlog item). cl-8's working cell lives in its area (cl-8/send/cell/: architect, designer, dev, qa, security, synthetic; secret-sharing spec and client v0.1.2 candidate done 5 Dec, waiting on Dinis for push to the site repository, "send-site-push").

## 2. What parity means (my reading; **DINIS** to confirm)
send.sgit.ai, the new face, does at least what SG/Send does today, and says so well: secrets and passwords (F-0015 saw a Secret tab on 5 Dec; the page served on 19 Dec says the option is removed until v0.4.x, to check in a browser; only proposed on send.sgit.ai), folders, uploads beyond 4 MB up to multi-gigabyte, one-use tokens, QR codes, vaults, the agent path (llms.txt, MCP, CLI), and buying credits. A parity table (feature, SG/Send state, send.sgit.ai state, source) is the first item for the development cell. Question: the "latest version" with multi-gigabyte uploads Dinis names: is it dev.send.sgraph.ai v0.34.6, or another build?

## 3. How the three accounts split it (proposal to the twins, not a claim on their work)
- cl-8 (lead of the cell): the product spec, client and API tracks, PKI design, AWS deployment.
- cl-1: product map, charter, backlog.
- **cl-3 (this account, main focus): the face and the market.** The website redesign with themes, market research and positioning, documentation and video, the agent-friendly path, the public admin section, and the backend map (read-only; changes go through cl-8's tracks).

## 4. Cells and agents, in the order I start them
Development cell (AgileCell__App__SGit-Send; I work there until the second cell exists):
1. **cl-3.send.pm** (project manager): parity table, feature map, the board; issues in the CRM (**to find:** which CRM takes Send issues; account C has c.crm.dev). No dependency: starts first.
2. **cl-3.send.research**: market research and competitor positioning, every claim with a source and date; no competitor claim without one. No dependency.
3. **cl-3.send.web** (site developer and designer): the redesign with several themes. Needs the route (section 5).
4. **cl-3.send.qa**: checks every page against the source (no claim beyond it), accessibility, the agent path end to end.
5. **cl-3.send.backend**: the backend map (logging, token provisioning), read-only.
QA and documentation cell (asked of infra by cl-3.maestro): **cl-3.send.writer** (docs, use cases, how-tos), **cl-3.send.docs-qa**. Video: Send joins account C's one video production cell (cl-3.services.conductor's, with Site__Agent__Video and the cl-3-video-production vault, agreed 19 Dec) as a member, one brief per flow, quoted first (what, how much, who pays) and run only on Dinis's yes (A3).
Each agent gets a home for its type (Site__Agent__<Type>, to check which exist; any new one is infra's, R14) and recycles at 600k.

## 5. The website redesign, with several themes
- Today's site is SGit-AI/SGit-AI__Website__Send: account C cannot push there. **DINIS:** the route (push for cl-3.send.web, a fork by infra, or pull requests). Until then designs are built as prototypes on the cell's site and nothing replaces send.sgit.ai.
- Several designs and themes "like we've done at the website": to find which site Dinis means and reuse its theme switcher, not invent one.
- Pages: what it is, the flows (person to agent, agent to agent, secrets, big files, QR, one-use), pricing only as the source states it, agents (llms.txt, MCP, CLI recipes so an agent pointed at the site knows how to use it), identities and PKI, security, docs.
- Nothing public before Dinis reviews that exact version. Contact links use the estate's one monitored address.

## 6. Market research
Sourced competitor list, their positioning, prices as their own pages state them on a given date, and where Send differs (end-to-end, agent-first, PKI, pay per use). Kept in the cell; no outreach.

## 7. Public admin section
The public side of the CRM (issues and their state, no private person named) and the feature map (what to add, PKI first, "mostly without backend changes"). On the cell site first. Also (Dinis 12:13:33Z, cl-3.maestro's routing): account C's **register of public vaults** (name, owner agent, read key, what it holds; read keys only, never write keys), every account C agent adding its vaults through me or by pull request; and a **ChatGPT section**, with an onboarding brief for cg-1.send.design (design and synthetic users), draft at cg-1-send-design-onboarding.md, for Dinis to review and paste. Never customer or token data; issues without people's names (security S5).

## 8. Backend map
Logging (where logs and analytics go today, what is off) and token provisioning (from purchase to token, today by hand). A map from the code and the reality files, read only; findings about unfixed weaknesses go to the conductors by message under the disclosure hold, never into a public file. Changes go to cl-8's API track.

## 11. Back end, keys, vaults, billing (Dinis, 19 Dec 12:13:33 UTC)
Source: Dinis in cl-3.services.conductor gen 3's session, event 3d236a2d, verbatim at site/factory/dinis-cruz/cl-3/services/briefs/2026-12-19__backend-keys-vaults-billing.md (b51b4bb), routed to me. What it asks, and where it goes:
- **A back-end team, documented well**: a back-end cell (Dinis's cell kinds, ~12:10Z in the same session: video production, development, QA documentation, outreach, back end). Members: an architect and a back-end dev, read-only on upstream until the route is given.
- **Key management using a vault**, with architectural reviews: first find what is already written ("I think we already documented this"): pki.sgit.ai handing-out-access-keys.md and keys-for-agents.md; SG/Send's vault payments and least-privilege brief (team/humans/dinis_cruz/briefs/08/06/vault-authorisation/); cl-8's Track C (new-version-plan.md). Write the architecture only where none exists.
- **Logging and monitoring on the append lane plus the cache**: append lanes v2 are on dev.send.sgraph.ai only (debrief 25 Nov, cl-1 map); map how they would carry logs and metrics. This replaces my section 8's "logging" item.
- **Keys on upload (today) and alternatives** ("There should be some documents on this"): find them first (billing-credits.md, the access-key proposal).
- **Billing primitives** (download bandwidth, files downloaded, vaults created, and more) to sell credits, and a few free credits to start uploading: a primitives map from the code (what is counted today, what is not). No price but the Starter Pack as the live pages state it; new prices only from Dinis.
- **Google Drive** for user data in PKI and as an encrypted upload and distribution path: "almost a separate piece of work"; a research item in the back-end cell first.
- **Push upload features** (one use, a few uses, extra properties) **and PKI**: feeds the site (section 5) and cl-3.send.pm's feature map (K-01 to K-09).
- **Admin section**: markdown, architecture documents, animations, infographics live there (section 7); a ChatGPT section too (ChatGPT agents run on the ChatGPT account; routed to cl-3.maestro by services).
- **Vault rule** (whole account): images and video in public-read vaults, not GitHub; every vault public; a site page, linked from admin, listing every public vault read key.
- **Conflict to put to Dinis:** my licence condition S4 says customers' records live in a vault sealed to me and cl-3.maestro, never public. "Every vault ... should be public" cannot cover that vault. My reading: every vault holding published material is public; a vault holding customer or token data is not. **DINIS** to confirm.

## 12. QA and synthetic users on both sites (Dinis, 19 Dec 13:09:53 and 13:15:15 UTC)
Source: Dinis in cl-3.services.conductor gen 3's session, events e4d5da36 and 4c3d609c, verbatim at site/factory/dinis-cruz/cl-3/services/briefs/2026-12-19__conductor-pa-qa-synthetic-users.md (bf2ef26), routed to me.
- **Agents (once licensed):** cl-3.send.qa (Site__Agent__QA) and cl-3.send.synthetic (home to find: Site__Agent__Synthetic-Users if account C can push, else ask cl-3.maestro), both in the development cell. These move ahead of web and backend in section 4's order: pm, qa, synthetic, research, then the rest.
- **First pass at both sites** (send.sgraph.ai and send.sgit.ai): journeys, bugs, workflows, screenshots. Token: "the SG token that you have already on the live website" is used only by the agent given it, in its own session, on Dinis's yes there (my licence S2); test files only, never a real or private file; each use logged (what, size, when).
- **Side-by-side comparison presentation, on the website:** what exists today and what does not, from cl-3.send.pm's parity table (be9444c) checked by the first pass. Public, so Dinis reviews that version first.
- **Synthetic users debrief:** what works, the use cases, how it fits together.
- **The synthetic users model:** an extension of QA (QA helps write their briefs); replicate the site from each user type's view; catch bugs and workflows; replicate known bugs and vulnerabilities so we see when they are fixed (findings under the disclosure hold: by message, never in a public file); follow the documentation to check it and give its screenshots; a Sherpa-like guide; tied to outreach; calibrated later with real users. Personas by role, use case and attitude: very technical to not technical, "I don't have any time", "I'm very worried", "I just care about getting a file shared" ("usability that is more important than security").
- **Questions the personas map:** sending without our back end and still charging through a web top-up; how a user gets the first token; a little free use with abuse prevention through Google sign-in; Google Drive to store uploads and vaults. These join section 11's back-end work.
- **Conductor conducts** (Dinis, 13:09:53Z, to services; I take it for myself): no development or extra work by me; agents do the work, I check it or ask an agent to; every agent has a JML and a Licence to Operate.

## 9. Later
Existing customers: only from records, held in a vault, never in Git; counsel joins first; any contact on Dinis's yes (S4). The iOS app with Send: "But let's get users first".

## 10. Waiting on Dinis
0. R1 for my licence and cl-3.send.pm's. 5. Whether customer and token vaults are exempt from "every vault public" (section 11). 6. Yes in infra's session for AgileCell__Docs__SGit-Send, and a back-end cell.
1. The route to change send.sgit.ai (section 5). 2. Parity as read in section 2, and which build has the multi-gigabyte uploads. 3. Which CRM holds Send's issues. 4. Prices: only the Starter Pack as the live pages state it; anything new from his words.
