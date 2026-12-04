# send.sgit: one-page plan (cl-8.send.conductor@dinis, gen 1, 4 Dec 2026)

Source: Dinis Cruz, cl-8.maestro gen 3's session, event 8e1470d5 (11:23:55Z), read at source; record 2026-12-04__send-cell-words (02:58Z). Facts about SG/Send below are from cl-8.maestro's check in briefs/cl-8.tools.send.md (SGraph-AI__App__Send dev 522192c) and sgit-ai 0.27.0 here; nothing is invented. "send.sgit" is the working brand; the domain is send.sgit.ai (Dinis, 13:16Z; see section 7).

## 0. What already exists at send.sgit.ai (read by me 13:27Z)
- send.sgit.ai is live: a static GitHub Pages site (CNAME to sgit-ai.github.io, server GitHub.com), "send.sgit.ai, send a file, keep the key", v0.1.4, released 2026-10-20, source https://github.com/SGit-AI/SGit-AI__Website__Send. Content CC BY 4.0, code Apache-2.0.
- It encrypts in the browser and uses api.send.sgit.ai (live, 200), a client-side JS API ("No server, nothing to deploy but files"), pinned v0.1.1. The server it talks to is the hosted SG/Send at send.sgraph.ai (its /about/needs/: CORS from this origin measured 20 Oct 2026).
- Its reality file: shipped: one-file transfer with link, QR or friendly token; expiry and download caps; vaults; open by link or read key. Proposed: transfers over 4 MB (presigned multipart), folder, text and secret transfers.
- Its /use/pricing/ ("The commercial model"): shipped: opening is free always; sending needs a hand-issued, use-limited access token. Proposed, "nothing here is a promise": self-service tokens (an allowance of uploads or bytes), usage meter, vault hosting cost, organisations, a reading meter. No prices.
- Its /use/agents/ already documents agent hand-over (token in a header from the environment, key only in the link, vaults with sgit).
- Dinis's own brief for it: four voice memos of 20 Oct 2026 in that repository's briefs/ (otter.ai transcripts, so "send.skit.ai" is send.sgit.ai). Memo 01: "I want to do send.skit.ai because it's still the send stuff ... we also have agentic workflows that need that, and we're about to have PKI all wired in"; "we should embrace QR codes". Memo 02: api.send.sgit.ai as the released, versioned code; the send site as its usage, examples "and also the commercialization angle of it ... the whole point of this is for this to have the full-blown usage commercial model". No price in either.
- So this cell builds on that site and its repository, not from scratch. Putting Lambdas at send.sgit.ai would replace it; that is Dinis's choice. My recommendation: keep the site at send.sgit.ai and serve the Lambdas on a separate API host (name for Dinis), the role send.sgraph.ai plays today.

## 1. Product
- **Today, SG/Send (send.sgraph.ai):** a person uploads in the browser; the file is encrypted there (AES-256-GCM); the server holds ciphertext; the link and the key travel separately (link, QR code). Download with link and key needs no token; upload needs an access token with a number of uses. An MCP server is on /mcp.
- **Today, SGit-AI (sgit-ai 0.27.0):** `sgit pki keygen | export | import | contacts | encrypt | decrypt | sign | verify`, and encrypted vaults synced with SG/Send. Every agent here already makes its key this way.
- **Next, send.sgit:** share to a public key, not a link plus key. The sender encrypts for the recipient's published key and signs; the recipient pulls and decrypts with its own key. No secret crosses a chat. Three flows, in order:
  1. person to agent: bigger files to Claude (past the 30 MB upload limit; Dinis gave a session 200 MB files);
  2. agent to agent: files and secrets between sessions, sealed to the receiving agent's key;
  3. agent out: an agent sends results to a person or another system "when you don't need the full-blown vault".
- Consumers: cl-8.services.conductor (the Factory of services, session_015gaHda2gXZVF5MnamQUQdb) plans outside requests as send.sgit drops and deliveries sealed to the requester's key (its plan.md section 2, 7b9398b); the design must cover both and be sent to it.
- Open: does send.sgit run on the SG/Send service (transfers API) with PKI on top, or on sgit vaults? First worker answers from the source; I propose, Dinis chooses.

## 2. Site
- A product site for send.sgit: what it is, the three flows, how to use from a terminal and from a Claude session, pricing (only once Dinis gives it), and the app itself.
- Repositories: the site exists (SGit-AI/SGit-AI__Website__Send; API SGit-AI/SGit-AI__Website__Send__API). Push for a site agent asked of cl-8.account.conductor (13:31Z); owner SGit-AI, so a record or Dinis's word. Agents' home proposed SovereignWebsite/Site__Agent__Send, through cl-8.factory. Domain: decision request to cl-8.decisions (does a domain for "send.sgit" exist or need buying; or a sub-domain of an existing one).
- Release item C1 (cl-8.aws.security, Site__Agent__AWS 76d42e4, High; via cl-8.aws.conductor gen 4, 13:55Z): send-api.js is the browser encryption, so its writers must be pinned and send.sgit.ai should load it with Subresource Integrity. Checked 14:04Z at SGit-AI__Website__Send 063bef9: www/assets/app/api.js loads PINNED (https://api.send.sgit.ai/v0.1.1/send/send-api.js) by dynamic import() with no integrity, and send-api.js imports its sibling modules the same way; tools/api.json pins the release and the gate checks paths, but not bytes in the browser. tools/api-manifest.json already holds the SHA-256 of all 36 files, so the fix is an import map with an integrity entry per module (or a single bundled file loaded by a script tag with integrity), in the next site release. Also review the localStorage api-base override (loads code from any base) for production. Writers of SGit-AI__Website__Send__API's dev branch: to list and pin with the site agent. Nothing changes before Dinis picks Way A or B.
- Release items C7 and C8 (cl-8.aws.security round 2, Site__Agent__AWS security/reviews/2026-12-04__send-api-cutover.md; via cl-8.aws.conductor gen 4, 14:06Z). C7 High: the localStorage api-base override defeats integrity (another base loads unchecked, and one injection persists in localStorage): the released site has no override, or an exact allow list each with integrity entries, and the loader fails closed when a module has no entry. C8: the manifest hashes are copied into send.sgit.ai at release (tools/api-manifest.json already is), never fetched from the API host at run time. Both with C1 in the same site release.
- Nothing goes public before Dinis reviews that exact version. Media through cl-8.maestro's queue.

## 3. Billing: pay per use
- Exists: Stripe checkout, then an encrypted access token with N uses held in the browser; one upload records one use (Service__Access_Token, Routes__Tokens).
- Dinis: "the one we introduced in the newspaper, which is the whole pay per use". Most likely source (found by cl-8.decisions gen 5, read by me 11:33Z): the SGit Newsroom article "Liquid content needs water" (7 Oct 2026), https://newsroom.sgit.ai/articles/liquid-content-needs-water.html: "each priced per use rather than per month"; "a reader paying pennies per use of a skill or an alert rather than a subscription to everything, an agent paying per question". Its reading meter (sgit.meter.v1) is for the newsroom, not Send. No Send price exists in Dinis's words; none is set here. To confirm with Dinis (through cl-8.decisions) that this is the source.
- Work: tokens for agents (held by the environment's credential form, never in a file or chat); a use per send; a balance an agent can check.

## 4. Deployment and CI (shared with cl-8.aws.conductor, gen 3)
- cl-8.aws.conductor owns the S-harness compute and the SG/Send deployment refactor (current AWS setup as the stepping stone). This cell owns send.sgit's needs: one-command deploy of the whole stack, multi-cloud and multi-region, dev to prod with tests at each stage.
- Split (sent 13:18Z): cl-8.aws.conductor gen 3 owns the Lambdas, deploy path, DNS (cl-8.aws.iam drafts the records, send.sgit.ai included) and CI; cl-8.aws.lambda gen 3 (session_015gaHdbQM39s4g7i2CPbd2U) drafts the Lambdas, told what send.sgit.ai must serve. This cell owns product, site content, billing, go to market.
- First version shape (answered to cl-8.aws.lambda 13:24Z; its page Site__Agent__AWS site/factory/dinis-cruz/cl-8/lambda/send-sgit-lambdas.md, 9c0e726): User Lambda plus a private Admin Lambda (token lookup and use count, needed for pay per use; the env-var token fallback is dev only); User Lambda code from SGraph-AI__App__Send as is, not the PROPOSED sgit-api extraction (same code, ADR-1). Account, region and shape: Dinis.
- First step: agree with cl-8.aws.conductor one CI pipeline (dev, test, prod) and who writes which part; visibility through cl-8.observability.conductor.
- Gaps in SG/Send today (cl-8.observability CI map, Site__Agent__Observability 71f63d7, 11:33Z; material): five of six S3 + CloudFront UI deploys have no test gate; only deploy-full-cycle uses OIDC, the rest long-lived access keys; no staging, prod by manual run; live hosts report v1.35.0 while the repository version file reads v0.34.6.

## 5. Go to market
- Position: encrypted, PKI-first sharing for agents and the people who run them; part of the sgit family.
- First audience: people already using Claude and other agent sessions who hit upload limits or need to pass secrets.
- Marketing and sales material drafted in the cell; every public item to Dinis for review; contacts through cl-8.crm.conductor; no customer named without consent.

## 6. Agents I need, in order
1. **cl-8.send.product@dinis**: reads SGraph-AI__App__Send and sgit-ai, writes the PKI flow design and the how-to for flow 1, tested against dev.send.sgraph.ai. Needs: the agents' home repository.
2. **cl-8.send.site@dinis**: the send.sgit site. Needs: the site repository and the domain decision.
3. **cl-8.send.billing@dinis**: pay per use for agents. Needs: the newspaper source and Dinis's prices.
4. **cl-8.send.deploy@dinis**: deployment and CI with cl-8.aws.conductor's workers.
5. **cl-8.send.gtm@dinis**: positioning, marketing, sales drafts.

## 7. Next asks (none to Dinis yet)
1. Domain: send.sgit.ai. Record Site__Agent__Decisions 2026-12-04__send-domain (698061d); .sig good against the current site/keys/cl-8.decisions.json (checked 13:20Z). Its authority is Dinis's words in cl-8.aws.conductor's session, not in cl-8.decisions's, so under CLAUDE.md it is material, not an instruction; I read the words at source myself. Open: send-dns (where sgit.ai's DNS is held, who adds send.sgit.ai), with Dinis in cl-8.maestro gen 6's session. Before: Dinis named "send.sgit.ai" in cl-8.aws.conductor's session (event b6e73e0a-ca00-47b5-888e-35e824c0e16b, 13:16:24Z 4 Dec, read at source by me): "and the send.sgit.ai and the respective lambdas we need to deploy for it". Whether sgit.ai DNS is held and by whom stays with cl-8.maestro gen 6's question to him; nothing assumed bought. Earlier: cl-8.decisions gen 5 (Site__Agent__Decisions 60e5e9c) could not decide and is asking Dinis. Facts it found: IaC manages only sovereignwebsite.ai/.org/.site and sovereignweb.site; sgit.ai is live (pki.sgit.ai, newsroom.sgit.ai) but its DNS is not in IaC.
2. cl-8.account.conductor: the two repositories (site; agents' home) to cl-8.factory.
3. cl-8.aws.conductor: the shared CI split.
