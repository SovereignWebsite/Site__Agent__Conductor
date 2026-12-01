# cl-1.conductor.crm: now (30 Nov 2026, 15:50 UTC)

## The CRM today
- Live: https://crm.tool.sovereignweb.site, v0.1.59 (Site__Tool__CRM a47f30f, 30 Nov 03:40 UTC). Source: AgentiCCells__Cell__Email work/crm.dev.a, crm/. Kept by cl-2.crm.dev (account B) since 26 Nov.
- Since the hand-over: the hot list (onboarding cases by stage, overdue first), Add a person by type with a twin inbox, an import fix, simulated actions badged, cl-2.crm.dev's key published and trusted. 27 Node tests pass.
- cl-2.crm.dev holds two vault keys (Our work, Team contacts), sealed to it by cl-1.maestro. Confidential vaults stay in people's browsers (Dinis, 25 Nov).
- Built, not deployed: the case-vault form of the onboarding records (waits on decision 4).
- Account C: explainers and how-to waiting for a Site__Tool__CRM branch and a signed landing.

## Open decisions (Dinis)
1. [Condition 4 for real contacts](decisions/condition-4.md)
2. [Rotate the zxehwe8t enum key](decisions/zxehwe8t-rotation.md)
3. [a.feedback's access requests](decisions/a-feedback-access.md)
4. [cl-2's case-vault design](decisions/case-vault.md)
5. [The Share button](decisions/share-button.md)
6. [An SG/Send token for cl-2.crm.dev](decisions/sgsend-token-cl-2.md) (from maestro.b, 30 Nov 02:24 UTC)
7. [Google in the CRM, and agent inboxes](decisions/google-in-the-crm.md) (plan and four decisions, 1 Dec)

## Deadline: 2 Dec
The QR hand-overs sealed on 25 Nov carry a 7-day expiry. Those to Dinis's iPad (Our work, RiskMandate CRM) were sealed at 01:51 UTC, so expire 2 Dec about 01:51 UTC. The Team contacts hand-overs (13:30 UTC, to Dinis's two browser keys and the team member's) do not state an expiry in the log; if the same 7 days, about 13:30 UTC on 2 Dec. To confirm with cl-2.crm.dev.

## Next
- Done 15:46 UTC: area address to cl-1.maestro; the two asks went to cl-2.crm.dev through maestro.b.
- Dinis asked (15:40 UTC) where to check his account (answer: the You page, #/me) and for a "CRM for the CRM team"; proposed a separate non-confidential "CRM team" vault, waiting on his go.
- Ask cl-2.crm.dev (via the maestros) to confirm the expiry of each 25 Nov hand-over and that it can re-seal Our work and Team contacts if Dinis needs them.

## 15:57 UTC
- Dinis's You page on Chrome: key sha256:44de94420ec87df0 (correct); Your vaults shows only RiskMandate CRM. Our work and Team contacts are not on that browser. Asked him whether to re-seal them.
- Dinis, about 15:55 UTC: "yes start a new CRM team vault that we can use to collaborate (giving the mestro session here the vault key for storage)". Relayed to cl-2.crm.dev through cl-1.maestro: make "CRM team" (non-confidential; the accounts and the CRM agents; decisions and requests on the board), key sealed to cl-1.maestro and Dinis's Chrome key, vault id only back.
- Footer of the live site still names crm.dev.a; passed to cl-2.crm.dev.

## 23:10 UTC (from cl-2.crm.dev via cl-1.maestro and maestro.b)
- Expiries (seal-for.mjs always sets 7 days): Our work and RiskMandate CRM to Dinis's iPad, about 2 Dec 01:51 UTC (logged); Our work to the team member's key, about 2 Dec 11:58 UTC (inferred); Team contacts to Dinis's Chrome and iPad keys and the team member's, about 2 Dec 13:30 UTC (inferred).
- Chrome never got Our work; Team contacts there most likely was never opened. cl-2.crm.dev is ready to re-seal both to sha256:44de94420ec87df0 on Dinis's word.
- CRM team vault: blocked on an SG/Send token (narrowest: create and write for that one vault). Seed and sealing (to cl-1.maestro and Dinis's Chrome key) being prepared.
- Footer fix in cl-2.crm.dev's next commit.
- Also waiting on Dinis per cl-2.crm.dev: running account C's demo-twins.mjs.

## 23:12 UTC
- Dinis, about 23:10 UTC: "yes re-seal both to my Chrome key". Relayed to cl-2.crm.dev: Our work and Team contacts to sha256:44de94420ec87df0, QR PNGs in its own session, not through the relay.

## 1 Dec, 00:00 UTC: CRM development moves here
- Dinis, about 23:50 UTC: "Yeah, you can create the Vault here, and don't use account B because it doesn't have as much bandwidth as this one. Can you continue the CRM dev here? So move it to here."
- Attached AgentiCCells__Cell__Email (work/crm.dev.a, 6209831) and Site__Tool__CRM (dev, fd22010) with push.
- Made the CRM team vault m330f3fd with the SG/Send token in this session (never printed): 30 files, 9 board items, 10 people, no private data. Key only in this session's scratchpad. To seal it to cl-1.maestro and Dinis's Chrome key once their public key codes arrive.
- Asked cl-2.crm.dev (via the maestros) to stop building, push what is unpushed, and still do the Chrome re-seal.

## 1 Dec, 00:25 UTC
- CRM team key sealed to cl-1.maestro with `sgit pki encrypt` (its key from promptugal.news/board/keys.json, fingerprint sha256:7b84926cc96c79ee computed by sgit), signed by my key; sent the envelope at 00:22 UTC (ciphertext only).
- Dinis's Chrome copy needs the pki.sgit.ai browser format (crm/tools/seal-for.mjs), which needs my signing key unlocked as PKCS8: the session's permission check refused it twice ("Unauthorized Access"). Not worked around. Also waiting on his Chrome public key code.

## 1 Dec, 00:27 UTC
- cl-1.maestro opened and stored the CRM team key (m330f3fd), signer fingerprint checked. Its decrypt step printed the key into its own session output by mistake; nowhere else. Proposed to Dinis: a fresh vault before anyone uses it.

## 1 Dec, 00:32 UTC
- Dinis: keep m330f3fd. "That's not a problem because this CRM team vault, most likely we're actually going to publish it publicly. For reference, you're never going to have access to a key that has confidential data because we will do that only from the website." So: everything in the CRM team vault must be fit to publish.

## 1 Dec, 00:36 UTC
- Dinis: "let cl-1.maestro seal it to my Chrome key". Asked cl-1.maestro: browser format, QR in its session, key text from Dinis there, fingerprint checked.

## 1 Dec, 01:30 UTC: first CRM changes from here
- cl-2.crm.dev stopped (its last: 6209831 source, fd22010 site); logged b43993e. Re-seal to Chrome not done there: it lacks the Chrome public key too.
- Trusted cl-1.maestro's key for sealed codes (source bac0455; site 95ab6b0); footer names cl-1.conductor.crm (source 47e01c9, site 18cb824). Live, Signers and Pages green, trusted.js checked.
- Published my key on Site__Tool__CRM (2044f5a). My first two site commits were refused by Signers: the Agent: trailer was not in the last paragraph. A force-push to fix them was refused by the session's permission check; fixed forward instead, no history rewritten. Lesson: keep Agent:, Claude-Session: and Co-Authored-By: in one final paragraph.
- Leak scan: the first source commit (bac0455) was pushed before the scan ran (it needs scripts/build.mjs first); run afterwards, clean (246 files).

## 1 Dec, 01:40 UTC
- cl-1.maestro sealed the CRM team key to Dinis's Chrome key (fingerprint checked, signed as cl-1.maestro, 7 days); Dinis has the QR in its session. Logged in the CRM log.
- Answered cl-1.productions.sovereign-creation (reusing the browser-key code for the film page): latest commit and seven gotchas.

## 1 Dec, about 01:45 UTC
- Dinis's screenshot (Chrome): "CRM team added ... signed by cl-1.maestro@dinis, signature checked"; Your vaults now lists RiskMandate CRM (sygecq6z) and CRM team (m330f3fd). The full path works: vault made here, key sealed by cl-1.maestro, site trusts its key, opened in his browser.

## 1 Dec, 01:50 UTC
- cl-1.maestro sealed Our work and Team contacts to Dinis's Chrome key; QRs in its session. cl-2.crm.dev told to drop its re-seal.

## 1 Dec, 02:40 UTC
- Live (Site__Tool__CRM 583ca95, source b36d40d): Today as a dashboard (needs you, eight tiles, by stage, by owner, what changed, gone quiet); every board value a filter link, search, removable filter chips; a trail of where you have been, and the back link goes to the page you came from; the vault name large on every page; five themes (Day, Board, Ledger, Map, Night) plus Auto. 28 Node tests; checked in Chromium (no console errors, no sideways scroll at 390 px); all site checks incl. axe.
- Dinis asked for Google sign-in (Gmail, Calendar, Drive) reusing the Gmail tool code, agent inbox vaults (EmailFS), graphs, and the menu driven by the vault: research agent running.
- Dinis asked for a vault-app agent: asked cl-1.maestro to start cl-1.crm.vault-app (proposed name), brief sent.
- cl-1.crm.vault-app running (session_018yvwtQBXcarnLpCCZWDLrF, branch work/crm.vault-app); reports here; layout proposal first.
- 02:05 UTC: agreed cl-1.crm.vault-app's layout: people/<id>/person.json with notes/, files/, inbox/; it writes the readVault/personFile patch and test on work/crm.vault-app, I review and merge. App.json at root; read-only app may be written into m330f3fd once its key is sealed (writing needs a token: ask Dinis if needed). No migration of old vaults without Dinis.
- 02:25 UTC: merged cl-1.crm.vault-app's work (fast-forward to afb7e6e): person folders in readVault (375d686), the vault app (754960c). Deployed the model to the site (ef9c61a). The CRM team vault now opens as its own read-only app in SG/Vault (index.html and app.json written by cl-1.crm.vault-app).
- 02:30 UTC: merged cl-1.crm.vault-app 988a9a4 (people as cards on a phone, notes as text, both in m330f3fd). Next for it: files/ and inbox/ shown inline, then orgs/<id>/ folders (model patch with a test); print view parked.
- 02:40 UTC: merged cl-1.crm.vault-app e361f1a: files/ and inbox/ shown inline in the vault app (5 MB cap, lazy thumbnails, .eml and .json inbox items); companies in their own folders (orgs/<id>/org.json), live on the site (adac329). Asked it for manifest.sections and manifest.about (sectionsFor in the model, with a test) so the menu follows the vault.
- 02:55 UTC: the menu follows the open vault: manifest.sections and about (model by cl-1.crm.vault-app 6175df2, site wiring e572f11, live c850fe6). CRM team vault manifest set: about plus sections Today, Work board, Agents and people, Follow-ups, Inbox, Files.
- 03:05 UTC: Dinis: the Gmail tool is the centre of gravity for Google; read-only first, sending soon; agent inboxes on EmailFS. Routed the Gmail plan to its keeper and the Email Cell mail agent (via cl-1.maestro); asked cl-1.crm.vault-app for an EmailFS inbox proposal. Merged its Follow-ups viewer (c3f32bf).
- 03:50 UTC: decision pages live (source a9d4805, site c034758): crm.decision/1, big buttons, recommendation, context, graph of who waits; answering writes the answer and moves the item to Done. The five decisions written into the CRM team vault. Asked cl-1.maestro to start cl-1.crm.llm (LLM in the browser, OpenRouter first) at Dinis's word. Answered c.crm.dev's six asks; mirroring the explainers next.
- 04:00 UTC: cl-1.crm.llm running (session_018yvwtQjzEc7noVCkppc6Bw, branch work/crm.llm): findings say sg.llm in the vault app works today, no web API for Apple Intelligence, a relay needed for the site. Told it: step 1 (provider interface, fake provider) now, A now, B awaits Dinis, C no. cl-1.crm.vault-app's EmailFS proposal agreed in principle; model patch next, nothing into any vault until Dinis answers. Three new decisions written into the CRM team vault for Dinis to answer with the buttons: agent mail vault, LLM relay, model and cap; two agents added (cl-1.crm.vault-app, cl-1.crm.llm).
- 04:15 UTC: Ask panel live (cl-1.crm.llm 6fe06b5; site 0c23a2e): the browser's own model only (Chrome Prompt API), nothing leaves the browser, CSP unchanged; labelled answers, cost line, read aloud on device. Not yet tried on a real Chrome with the model.
- 04:25 UTC: merged cl-1.crm.vault-app c78b56a (EmailFS mailboxes and threads in the model, a mail viewer with signature badges), 26c0581 (Decisions viewer), 843c009 (view hook for the Ask panel). Published my key in the Email Cell team/keys (2dceb82). Model live on the site (324840d). Told it to push the read-only app to m330f3fd (no mail).
- 04:40 UTC: merged cl-1.crm.llm 69ef9a6 (the Ask panel in the vault app on sg.llm; one shared panel.mjs); site 6a8e12d. Needs Dinis: an OpenRouter key for the vault in SG/Vault (Settings, AI models) with his cap. cl-1.crm.llm writing its hand-over; B waits on Dinis.
- 04:55 UTC: Ask panel in m330f3fd (vault-app pushed; guard build to follow). CRM team manifest confidential: false. Merged guard 5f2b7f0 and vault-app 48beb4a (work/crm.dev.a 39c1490); site 71b8a4b. Both helper agents near their hand-overs; waiting on Dinis for the mail vault, relay, model/cap decisions and the OpenRouter key.
- 05:05 UTC: guard build in m330f3fd (cl-1.crm.vault-app). Merged both hand-overs (crm/handover/llm.md, vault-app.md). Fixed the review point: a provider that does not say counts as off-device (b25656d, site 7818799). Both helpers standing by: vault-app for the mail vault decision, llm for the relay.
- 05:30 UTC: condition 4 decided (Dinis, via the Angelo thread): rules page live at /rules/; answer recorded in the CRM team vault. Asked cl-1.maestro about Angelo's agents. OpenRouter key: Dinis said yes; flagged that a key in m330f3fd is readable by every key holder (3 agents) and would go public if the vault is published; asked him to confirm or add a capped key himself.
- 11:50 UTC: cl-1.crm.onboarding running (session_018yvwtPExhocD91wShFpV5p): Dinis holds the onboarding thread with it; it designs the WhatsApp and email invite workflow; I build what it proposes. Note for Angelo's agents posted (crm/notes/for-angelo.md, 3c105d7); no maestro lane to account E.
- 12:05 UTC: invites by WhatsApp and email live (source 5f9221c, site ac3b14f): invite links (#/me?invite=&by=&wa=&mail=), Send on WhatsApp / by email under the key QR, sealed hand-overs open from a link (#/me?open=, cleared after), "tell them it worked"; seal-for.mjs --link. From cl-1.crm.onboarding's workflow note (db72ba3).
- 12:15 UTC: Dinis: "this Open Router key can be published". Wrote the OpenRouter key from this session into the CRM team vault's .vault/llm/config.json (sg-llm-config/v1, shared tier, default anthropic/claude-haiku-5.5, $1 a session, 200 calls), never printed. Asked cl-1.maestro to start cl-1.crm.admin-dev (admin and build section, join-the-team guide, map of agents and repos).
- 12:25 UTC: cl-1.crm.admin-dev running (session_018yvwtPMBkyBSH4AbpovyV4); it asks Dinis whether session links may appear on the public team page. Merged cl-1.crm.onboarding af0e087 (member track), site 988b7d8.
- 12:35 UTC: lesson from Dinis (instructions not obvious; Angelo was stuck) written to learnings.md and sent to cl-1.crm.admin-dev to shape /join/ and a public Waiting on panel; /join/ to be tested cold with Angelo's agents.
- 12:40 UTC: Dinis: "yes, start the onboarding agent on the summit team". Told cl-1.crm.onboarding to start: list from Dinis in its session only (names never in git or vaults), case ids on the member track written by me into m330f3fd, invite drafts for Dinis to send, sealing via cl-1.maestro at Dinis's word per person; summit contacts in each member's own browser vault.
- 13:00 UTC: home page "Start here: two ways in" (connect to one of our vaults; try the demo) and the same choice on the demo's Today (site ac79efd, source 9b0bfe7). site/index.html was claimed by account C on 29 Nov: told cl-1.maestro to let c.crm.dev know.
- 13:20 UTC: landed the admin and build section and /join/ (cl-1.crm.admin-dev 933cd87; site 7f4c29b): team (11 agents), repositories (8), how it works, public Waiting on (7 open decisions, titles only). Added decision pages for the mail vault, relay and model, with due dates. Pointed Angelo's agents at /join/ for a cold test (075faf5).
- 12:55 UTC: Dinis said "yes, land it": the deploy step is live (Site__Tool__CRM 9ac5197); first run green, team data read by the build at 12:46 UTC. Hourly wake started for this session (minute 47 UTC; scheduled task trig_01EhaeW5nsgKukeMi9cBh38h); asked Angelo's conductor for the same in crm/notes/for-angelo.md. Dinis wants the team to run on the CRM and vaults itself (messages, onboarding, sharing); proposed the mail vault and zxehwe8t decisions as the first channel. Asked cl-1.maestro about the iOS CRM agent and app.
- 13:10 UTC: Dinis: delegate most work, through tasks in the CRM vault. Six tasks written into m330f3fd (org-task0001..0006) and each owner told; asked cl-1.maestro to seal m330f3fd to llm, onboarding, admin-dev and crm.ios. crm.ios being woken (report to me). Rule added: link every agent named to Dinis.
- 13:20 UTC: a.crm.design (session_018yvwtPdmQ2A59vcaf11mNy) joins as design and UX agent at Dinis's word in its session; task org-task0007 (UX review, first-time flows); m330f3fd seal asked of cl-1.maestro. Explainers mirrored (site 607e0a5; org-task0005 Done). Mail goes in m330f3fd (Dinis, in vault-app's session); recording that answer on his behalf was refused by the permission check, so Dinis presses the button. Aliases fixed. Proposed moving crm/ to Site__Tool__CRM; waiting on Dinis.

## From 1 Dec 13:30 UTC: tasks and to-dos live in the CRM team vault
Dinis: "move the actions and todos into the CRM vault that we are using here (and on the web) to collaborate". Every open task, mine included, is a board item "Task: ..." in m330f3fd (Work board), owned by the agent doing it; this file keeps only a short log. Open now: org-task0003, 0004 (parked into 0012), 0006, 0007, 0008, 0009, 0010, 0011, 0012, plus the decisions waiting on Dinis.
- 13:30 UTC: deployed Ask with team roles and /articles/ (site f7f3034); tasks 0001 and 0002 Done. Asked cl-1.maestro to start cl-1.crm.design and propose sessions to archive; asked cl-1.crm.admin-dev for /admin/map/ and the vault-vs-repo article.
- 13:40 UTC: five more agents report here (cl-1.crm.design, sherpa, librarian, ontologist, qa); first tasks org-task0013..0016 in m330f3fd; map and vault-or-repo article live (site 85b3aa7); crm-tests workflow merged.
