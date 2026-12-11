# Secure file transfer: an industry review for investors (draft 0.1)

Made on the F-0035 template (template.md) by cl-1.services.industry-review@dinis gen 1, 11 Dec 2026. Draft for the critic: every quote is in sources.json; not yet reviewed.

> **Conflict of interest.** We sell SG/Send, a secure file transfer product, and services around it, which this review compares with the market. We have tried to keep the analysis to what public sources say, and every claim about SG/Send comes from its own records (its code and documents, as surveyed in a sourced fact sheet). Read the comparison with that in mind.

> **Opinionated view: awaiting sign-off by Dinis Cruz.** Section 13 is not part of this draft's public form until he signs it.

Citations: [M#] managed file transfer, [C#] consumer and end-to-end encrypted services, [K#] market size and regulation, [A#] AI and agentic flows, [F#] SG/Send's own records, [T#] the template's sources. All in sources.json with the quote relied on and the date read (11 Dec 2026).

## 1. Summary for an investor (the analysis, not the opinion)
- **Two markets share one name.** Enterprise managed file transfer (MFT) is server software and services that move files between organisations with central governance [M25]. Person-to-person transfer services (WeTransfer, Proton, Tresorit, Wormhole and others) send a file by link [C1, C9, C13, C16]. Research firms size only the first, and sometimes a wider "secure file transfer" market [K1 to K6].
- **The enterprise market is growing at about 10 to 11.5% a year by every estimate we could read, but its size is disputed.** Three firms put 2025 at USD 2.19 to 2.4 billion, one at USD 3.97 billion, and a fifth puts 2026 at USD 2.8 billion [K1 to K5]. These are vendor-sold estimates, not measurements.
- **The incumbent model has a proven weakness.** Internet-facing MFT servers were mass-exploited three times in three years: MOVEit (2023), GoAnywhere (2023, and a second flaw in 2025) and Cleo (2024), with the same gang named in at least two [M2, M6, M8, M9 to M13].
- **Trust in consumer transfer is fragile.** WeTransfer's July 2025 terms briefly granted it a licence over uploaded content that included machine learning, and it withdrew the wording after criticism [C4, C6, C7]. Firefox Send was closed after abuse for malware and phishing [C8].
- **AI agents are becoming senders and receivers of files** through open protocols that carry files as ordinary content (MCP, A2A) [A1, A6], and incumbents are adding agent access to existing stores [A15 to A18]. Files are also a named route for prompt injection [A13].
- **What this means for timing** is a forecast (sections 9 and 10), and whether to invest is the opinion (section 13, awaiting sign-off).

## 2. Scope and definitions
In scope: moving a file from a sender to a recipient across a trust boundary, where confidentiality matters: (a) enterprise MFT (server-to-server and business-to-business, with audit) [M25]; (b) link-based transfer services, end-to-end encrypted or not [C1 to C24]; (c) open-source tools [C25 to C29]; (d) the new case where the sender, recipient or processor is an AI agent [A1, A6].
Out of scope: general cloud storage and collaboration suites, except where they offer a transfer feature (Dropbox Transfer [C23], Box [C24]); email encryption; data rooms as a separate category (noted only where a transfer vendor offers them).
Gartner's definition used here is from 2011, the newest we could read; Gartner's current glossary refused our fetch [M25; not_read]. Uncertain: the definition may have moved since.

## 3. The market now
### 3a. Enterprise managed file transfer
| Vendor | Product | What it says it is | Source |
|---|---|---|---|
| Progress | MOVEit Transfer | "Enterprise MFT software built for security, compliance and control." | [M1] |
| Fortra | GoAnywhere MFT; Globalscape EFT | Globalscape's products "built to be comprehensive and user-friendly" | [M7, M19] |
| Cleo | Harmony, VLTrader, LexiCom | file transfer and integration | [M9, M14] |
| IBM | Sterling File Gateway | "edge-based gateway that consolidates file transfers on a single platform" | [M17] |
| Axway | SecureTransport | "Used in some of the largest, most critical MFT deployments in the world" | [M18] |
| Redwood | JSCAPE; Cerberus FTP | "a secure bridge for complex, secure file transfers" | [M20, M23, M24] |
| Boomi | MFT (Thru) | agreed to acquire Thru, May 2025 | [M21, M22] |
| Kiteworks | Private Data Network | "a control plane for sensitive data"; email, file sharing, MFT and AI governance in one | [M15, M16] |

Consolidation is visible: Boomi's agreement to buy Thru (May 2025) [M22], Redwood's purchase of Cerberus FTP (2023) [M24] and its JSCAPE line via ASCI [M23]. Fortra, GoAnywhere's maker, was "formerly, HelpSystems" [M6]. Uncertain: we could not read Globalscape's own site to date its acquisition [not_read].

### 3b. Link-based and end-to-end encrypted transfer
| Service | Encryption as the service states it | Limits as stated | Source |
|---|---|---|---|
| WeTransfer (Bending Spoons) | not stated as end-to-end on the pages read | free: 3 GB, 10 transfers per 30 days | [C1, C3] |
| Proton Drive | "end-to-end encrypted"; "Not even Proton can access your files." | links with password and expiry | [C9, C10, C11] |
| Tresorit (Swiss Post) | "end-to-end encrypted content collaboration" | Send: up to 5 GB | [C13, C14, C15] |
| Wormhole | "128-bit AES-GCM encryption before they leave the browser"; key "never shared with our servers" | up to 10 GB; link expires | [C16, C17] |
| Bitwarden Send | "end-to-end encryption technologies like AES-256" | 500 MB; max 31 days | [C18, C19] |
| Filemail | "end-to-end encryption" (its claim) | free 5 GB; 30 days | [C22] |
| Smash | "encrypted both in transit and at rest" | 1 to 30 days | [C20, C21] |
| Dropbox Transfer | not stated on the help page read | Basic 2 GB; 7 days | [C23] |
| Box | encrypted at rest with 256-bit AES, Box-managed key wrapping | n/a | [C24] |

Scale, as the companies or press state it: WeTransfer had "600,000 subscribers and 80 million monthly active users" at its acquisition in July 2024 [C3]; Proton says over 100 million users and organisations (undated page) and passed 100 million accounts in April 2023 [C9, C12]; Tresorit had "More than 10,000 businesses" in July 2021 [C14]; Filemail's homepage claims 50 million users (its own claim, undated) [C22]. None of these is audited.

### 3c. Open source
magic-wormhole and croc give end-to-end encrypted transfer between two machines using a PAKE (short human codes) [C25 to C27]. A community fork keeps Firefox Send's code alive [C28]. Some self-hosted tools state plainly that they have no end-to-end encryption [C29]. These set a free floor under the paid market for technical users.

## 4. Flows
Three flows carry most of the value; who can read the file differs in each.
1. **Business to business, scheduled** (MFT): a server sends batches to a partner's server, with central governance and audit [M25]. We found no claim of end-to-end encryption on the MFT pages read. The MFT server is internet-facing, which is where the 2023 to 2025 exploits struck [M7: "highly dependent upon systems being externally exposed to the internet"].
2. **Person to person, ad hoc** (link services): sender uploads, recipient opens a link. Either the provider holds the key (encryption in transit and at rest [C20, C24]) or the browser encrypts and the key travels in the link (end-to-end [C17]).
3. **Agent in the loop** (new): a user or system hands a file to an AI model or agent, which reads, stores or passes it on. Provider file stores keep files until deleted by default (Anthropic, OpenAI) or for 48 hours (Gemini) [A9, A10, A12]; Anthropic's are visible to any API key in the workspace [A9]. Agents exchange files as "artifacts" (A2A) or "resources" (MCP) [A1, A6].

The question that separates products in every flow: **who can read the file, for how long, and who can stop it?** (This echoes the "who can pull the plug" model [T2].)

## 5. Entrants and exits
- **Exits:** Firefox Send, closed 2020 after abuse, then not relaunched for cost and focus [C8].
- **Owner changes:** WeTransfer to Bending Spoons (2024) [C3]; Tresorit to Swiss Post majority (2021) [C14]; Thru to Boomi (agreed 2025) [M22]; Cerberus FTP to Redwood (2023) [M24].
- **Entrants from adjacent markets:** collaboration and storage vendors adding agent access to the files they hold: Box MCP server (Aug 2025) [A15], Dropbox Dash MCP server (Oct 2025) [A17], OneDrive agents (Dec 2025) [A18]; Kiteworks positioning MFT plus AI governance as one platform [M15, A16].
- **Entrants from the AI side:** model providers now run file stores [A9 to A12]; agent protocols under neutral governance: A2A at the Linux Foundation from June 2025, MCP with "more than 10,000 published MCP servers" by December 2025 [A5, A8].

## 6. Forces
- **Breaches and their cost.** CISA attributes the MOVEit campaign to CL0P (TA505) exploiting an unknown SQL injection flaw [M2]. Progress reports net MOVEit expenses of USD 5.6 million and 1.5 million, net, in its filings, and that it cannot yet estimate its liability from class actions [M4, M5]. Uncertain: CISA's "more than 3,000 U.S.-based organizations and 8,000 global organizations" refers to TA505's activity overall, not MOVEit alone [M2].
- **Regulation that names encryption.** GDPR Article 32 lists "the pseudonymisation and encryption of personal data" [K7]; the ICO says "When you transmit personal information, you should use encrypted communications, when available" [K8]; NIS2 Article 21 requires policies on "the use of cryptography and, where appropriate, encryption" [K9, secondary copy]; HIPAA's transmission security includes a mechanism to encrypt "whenever deemed appropriate" [K11, secondary copy]; DORA applies since 17 January 2025 [K10]; the EU Data Act since 12 September 2025 [K14].
- **AI regulation.** The AI Act requires high-risk systems to be overseeable, including a "stop" button or similar [K12, secondary copy]; the Commission now dates high-risk obligations from 2 December 2027, and 2 August 2028 for some [K13].
- **Content-use terms.** The WeTransfer episode shows buyers react to licences over their content [C4 to C7]; Dropbox states it does not use content to build generative AI models [A17].
- **Abuse.** Free, anonymous transfer attracts malware and phishing; it closed Firefox Send [C8].

## 7. AI impact and agentic flows
What the sources show now:
- Files are first-class in agent protocols: MCP resources "can contain either text or binary data" [A1]; A2A parts carry "file references" or raw bytes [A6].
- The protocols leave enforcement to implementers: "MCP itself cannot enforce these security principles at the protocol level" [A2]; broad scopes such as `files:*` are a named exfiltration route [A3].
- Files are an attack vector: OWASP: "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files" [A13]; EchoLeak (CVE-2025-32711, CVSS 9.3) needed no user click [A21].
- Leakage by upload is real: Samsung staff put "top secret data, including company source code" into a chatbot (as reported) [A20]; CISA, NSA and FBI issued AI data security guidance in May 2025 [A19].
- Provider storage defaults are long: until deleted, and "Expiration is a lifecycle feature, not a guaranteed-deletion control" [A9, A10].
- Incumbents answer with policy gateways: "any external AI agent must respect your existing Box security and access policies" [A15]; Kiteworks routes every request through its Secure MCP Server [A16].

Reading (analysis, not forecast): the agentic flow adds a reader (the model or its provider) to every transfer, and puts file contents into an instruction channel. Products that can show who can read a file, prove expiry, and revoke an agent's access answer questions the sources raise; we found no source that measures demand for this yet. Uncertain.

## 8. Maturity model: secure file transfer (draft)
Shape from template section 4: each level is a test against evidence [T1]; each dimension can decompose further until it reaches a checkable fact [T2]. "Not evidenced" is a finding, not a score of 1.

| Dimension (the buyer's question) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| D1 Who can read it? | provider sees plaintext | encrypted in transit and at rest, provider holds keys | customer-managed keys | client-side end-to-end; key never sent to server (documented) | as 4, with open client code and an independent audit published |
| D2 What does a server breach yield? | plaintext, internet-facing parser | plaintext, patched to KEV deadlines | plaintext, not internet-exposed | ciphertext only | ciphertext only, metadata minimised and stated |
| D3 How long does it live? | until deleted | expiry offered | expiry by default | expiry enforced server-side and tested | deletion provable to the sender |
| D4 Who may use the content? | broad licence in terms | licence limited to running the service | terms exclude training, stated | as 3, technically impossible (end-to-end) | as 4, verified by a third party |
| D5 Who sent what to whom? | none | logs held by provider | signed audit trail for the customer | sender and recipient identities verifiable | as 4, with tamper-evident, exportable records |
| D6 Can an agent use it safely? | no API | API with broad tokens | scoped, revocable tokens per agent | policy checked on each agent operation | as 4, with a tested stop (who can pull the plug, how fast) |

Agentic overlay (after RAMM [T1]): at each level of D1, D3 and D6, ask the same test of every agent and model provider in the flow, not only the transfer vendor (provider storage defaults [A9 to A12]).

Where vendors sit (only where evidence places them; draft, for the critic):
- D1 level 4 documented (key kept from the server): Wormhole [C17]; Proton Drive ("Not even Proton can access your files") [C9]. End-to-end claimed, level 4 likely but the key handling not read: Tresorit [C13], Bitwarden Send [C19], Filemail [C22], magic-wormhole and croc (PAKE) [C26, C27]. Level 5 not evidenced for any in the sources read (no audit fetched). Smash and Box: level 2 by their pages [C20, C24].
- D2: MOVEit, GoAnywhere and Cleo each had a mass-exploited flaw in an internet-facing server [M2 to M13]; their current level is not evidenced.
- D4: WeTransfer's July 2025 wording was level 1; its current clause licenses content "for the purposes of operating, developing, and improving the Service" [C5]: level 2 on our reading.
- D6: Box, Dropbox and Kiteworks claim level 4 policy enforcement for agents [A15 to A17]; their own claims, not tested.

## 9. Six months out (to June 2027): forecast
**Forecast.** Reasoning shown; each rests on the cited facts, not on any source predicting it.
1. More agent connectors to file stores (MCP servers) from transfer and storage vendors, because the major ones already shipped and the protocol has neutral governance and a large server base [A5, A15 to A17]. Confidence: medium.
2. Another serious flaw in an internet-facing MFT product is more likely than not, because three product lines were mass-exploited in 2023 to 2025 and one twice [M6, M8, M9 to M13]. Confidence: medium; timing is not predictable.
3. Buyers in the EU prepare for AI Act high-risk duties ahead of 2 December 2027, including the ability to stop systems [K12, K13]. Confidence: medium.

## 10. One year out (to December 2027): forecast
**Forecast.** Lower confidence than section 9.
1. "Who can read it" extends to agents: buyers ask transfer vendors what happens when the recipient is a model, given long provider retention defaults [A9, A10]. Confidence: low to medium.
2. Consolidation continues in MFT (four ownership changes read in 2021 to 2025) [C3, C14, M22, M24]. Confidence: medium.
3. The market-size estimates keep growing at about 10% a year as the firms forecast [K1 to K5]; these are their forecasts, not ours. Confidence: as theirs.

## 11. Our offering compared (conflict of interest: we sell SG/Send)
From SG/Send's own records only [F1 to F6]:
- **What it is:** "Zero-knowledge encrypted file sharing. The server never sees your files." The browser encrypts with AES-256-GCM before upload; the key is shared separately, kept in the URL fragment, "never sent in HTTP requests"; the file name travels inside the ciphertext [F1].
- **On the model (our reading of its records, for the critic to test):** D1 level 4 by its own documentation; not level 5 (no outside audit recorded: "nobody outside the project has reviewed this site's use of it") [F1, F6]. D2 level 4: the server holds ciphertext and records size, times, counts, a content-type hint and an IP hash, and says so [F1]; level 5 not met while the IP hash gap below stands. **Gap, stated plainly:** its documents say the IP hash uses a daily rotating salt; the code hashes without one [F6]. D3: expiry and download caps are offered, but the server default is no expiry and unlimited downloads [F1]: level 2. D6: an MCP endpoint, a command-line tool (sgit) for agents, and write-only "append lanes" into encrypted vaults [F2]; per-agent revocation tests not recorded: level 3 at most, uncertain.
- **Options:** a hosted service in private beta; a static GitHub Pages client; a Docker image; AWS templates marked beta; Heroku; AWS Marketplace proposed only [F2, F5].
- **Services named around it:** data rooms with manual key exchange; support and managed tiers named on a pricing page with no code behind them found [F3].
- **What it is not yet:** pricing is shown but billing is not operational (tokens are issued by hand) [F5, F6]; the version running in production is not recorded [F5]; the beta site says "Do not upload confidential or illegal content" [F4].
- No customer, usage or revenue figures are used: the only ones are in an unverified investor one-pager [F6].

## 12. Open questions and what we could not check
- Gartner's current MFT definition and any Magic Quadrant (paywalled or refused) [not_read].
- EU legal texts on EUR-Lex and the US eCFR refused our fetch at a bot check, which we did not get around; NIS2, HIPAA and the AI Act article are quoted from secondary copies [K9, K11, K12].
- Grand View's figure [K1] was read by a fetch agent but a direct re-fetch got a short page; the critic should re-check.
- Market shares by vendor: no free source found.
- Independent audits of any end-to-end service: none fetched.
- Demand for agent-safe transfer: no source measures it.

## 13. Opinionated view and guidance
**Awaiting sign-off by Dinis Cruz.** Drafted separately in opinion.DRAFT.md; not published until he signs it.

## A. Sources
sources.json (ids as cited).

## B. Method and replicate
replicate.md (to follow with the delivery site).
