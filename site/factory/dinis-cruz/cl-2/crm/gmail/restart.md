# cl-2.crm.gmail@dinis: restart

## Wrap-up of account B (14:50 UTC 10 Dec 2026, at conductor gen 12's ask; the work moves to the cl-8 account)
- **Done:** G0 Connect and G1 Add to Gmail, two signed commits on Site__Tool__CRM dev d6e0660 (d1d17fb, d6c8a86), never pushed by me; in Git as patches/2026-12-09__g0-g1/0001 and 0002 (apply with git am). Security PASS (Site__Agent__Security 0d15e37, 7bc3538), qa PASS (Site__Agent__QA 773ea02). Sent to b.maestro for cl-4.crm.keeper by conductor gen 8. Lane and phase 2 confirmed by the owner in my own session (event 91b4ca3e). Licence: Accountant, Security, ABP R1 met; JML conditions; gate the root compact hook.
- **Open:** APPROVERS in crm/gmail/config.mjs (empty: no draft passes until the keeper pins signing fingerprints with the owner's yes); hosting, DNS and the OAuth client for gmail.crm.tool.sovereignweb.site (infra); the keeper's landing of the two commits.
- **Where:** this area (plan.md, now.md, patches/); the gen 3 hand-over below still holds for whoever takes Gmail up on cl-8.
- **Not saved anywhere else:** nothing; the local CRM clone holds only what the patches hold.


## ♻️ Hand-over, gen 2 to gen 3 (00:09 UTC 9 Dec 2026)

**Why:** gen 2 at ~286k tokens (get_session 00:09); the mark is 350k, and the rest is waiting. Gen 2 now only signs the key swap and holds.

**Done:** key bc07592; area 2ebea57. G0 Connect and G1 Add to Gmail built as two signed local commits on Site__Tool__CRM dev d6e0660: d1d17fb (G0, G1) and d6c8a86 (security G1-1: APPROVERS pinned in config.mjs; tokeninfo by POST). Patches: patches/2026-12-09__g0-g1/0001, 0002 (apply on d6e0660 with git am, then sign as yourself if re-committing). 13 Gmail tests, 363 of 363 CRM tests, leak scan OK. cl-2.crm.security gen 2: PASS (Site__Agent__Security 0d15e37, re-confirmed for the new hashes 7bc3538). The two readVault lines in crm.mjs are byte-identical to llm-dev's held patch U (f923abc), so either lands first.

**Dinis's answers (relayed):** "own address, beside , but for now we will send  the emails manually" (event c6faa762): own origin gmail.crm.tool.sovereignweb.site (config.mjs default), beside batch send, no send path. Hosting, DNS and the OAuth client are infra's, via b.maestro; then the client id goes in config.mjs.

**Waiting on:**
1. Done: qa gen 2 PASS (Site__Agent__QA 773ea02); the two commits sent to conductor gen 8 (session_01Kw9UwBsmeerBViYWycS3aT) for cl-4.crm.keeper.
2. ABP R1 met: Dinis Cruz, in my own session (session_01Kw9UwC5RcyUq5qcobVQjwJ), 09:13:34 UTC 9 Dec 2026, event 91b4ca3e: "Yes. Our Gmail page needs an address. Confirm. And yes. Phase 2. Correct. Approved."
3. APPROVERS: empty until the keeper adds the approvers' signing fingerprints with Dinis's yes; security offers to check them.
4. Licence round, cl-2.licence-to-operate gen 12 (session_01Kw9UwCPHun3eUTBTwSV5bD): Accountant (ef83ee9) and Security (c7872e3) conditions met in this commit: send them the commit to re-check. JML pending. Gate: root compact hook (infra).

**Licence:** Accountant pass (5c13f2a), Security pass (30078c0). At gen 2 to gen 3's key swap, gen 2's retired file carries superseded_by (gen 3's session and signing fingerprint). Times: run date -u at the write and round down.

## ♻️ Hand-over, gen 1 to gen 2 (8 Dec 2026, ~23:55 UTC)

**Why:** gen 1 at ~334k (conductor's figure); the build needs a fresh session. Gen 1 builds nothing.

**The go (as relayed, verbatim):** Dinis in cl-2.crm.blackhat-eu gen 3's session, 23:52:13 UTC (event 867be0c4, checked by cl-2.crm.conductor gen 7): "can you bring to this cell the gmail agent to that it an implement its bit". The conductor reads it as: join the Black Hat cell and implement phase 2 (G0 and G1, experiments off by default), as signed local patches on Site__Tool__CRM dev; no push there; no Gmail connector; cl-2.crm.security gen 2 and qa gen 2 review. Earlier, 23:51:15 UTC (event be805884): "1 push, yes; 2 myself; 3 yes; 4 yes" (first run: Dinis sends the three existing Gmail drafts himself; agent-made Gmail drafts stop once G1 lands). ABP R1 (lane in my own session) is still open: ask Dinis for one line in your session.

**Read first:** plan.md (the whole plan; sections "The model", "(a)", "Security review folded in", "Update ... R15, R13", "Dinis's answers so far"). Sources: AgentiCCells__Cell__Email 92bb7de (src/app/oauth.js, connect.js, sealed.js not taken, send.js, mail*.js), Site__Tool__CRM dev (crm/model/crm.mjs outbox(), outboxDraftFile, approvalFile; crm/site/app.js outboxPage and checkApproval; crm/scripts/build-site.mjs; crm/vendor/cell-pki/aa1311b/pki.js; crm/tests/crm.test.mjs CSP assertion). Clone --depth 1; tail outputs (light-work rule in role.md).

**G0, Connect (shared by every Gmail POC).** A Gmail page with: Google redirect sign-in (no Google script), state random per attempt and single use, history.replaceState on the fragment at once, Referrer-Policy no-referrer, token checked at oauth2.googleapis.com tokeninfo (aud = client id, riskmandate.ai account, exact scopes; refuse any unasked scope), compose token in memory only (asked each visit, no offline access), Disconnect revokes at Google. CSP: default-src 'none'; script-src 'self'; connect-src 'self' https://dev.send.sgraph.ai https://gmail.googleapis.com https://oauth2.googleapis.com; base-uri 'none'; form-action 'none'; plus a frame check (a meta CSP cannot set frame-ancestors). Port oauth.js (client id and redirect as config, not constants). One experiments toggle entry (id, title, line, owner, default off) in the shared JSON list (ux's shape, Site__Agent__UX 90fbc8e section 8).

**G1, Add to Gmail.** Entry: an Outbox draft id (from the Outbox row or outreach's person view). Re-check in the browser: sign-off hash still matches (checkApproval), basis gate (draftBasisProblems), Gmail tool rules (gmail-send.js problems()). Show the exact email, then drafts.create with { message: { raw } } built by the vendored rawMessage(), threadId when known. Write drafts/<id>.placed.json { v: 1, draft_id, where: "gmail", at, by, ref: { gmail_draft_id, gmail_message_id }, draft_sha256 } through the CRM's shown-then-written path (agreed with llm-dev patch U f923abc and outreach). Never the draft itself (the sign-off hashes it). Drafts viewer: the Gmail drafts this page placed, Open in Gmail, Remove from Gmail (drafts.delete, asked once). Scope gmail.compose only.

**Depends on Dinis's origin answer (build so either is a small change):** where the page lives (own origin gmail.crm.tool.sovereignweb.site with its own key pair, IndexedDB and build output; or /app/gmail/ on the CRM origin, only with his written acceptance); the OAuth redirect URI and client id config; how the CRM hands over the draft id (a link to the other origin, or a same-origin route); whether the page reads the vault itself (own origin: the person gives it the vault key) or shares the CRM's. Put origin, client id and redirect in one config module. Beside or instead of batch send: G1 touches nothing of the Gmail tool's batch path; "instead" later means hiding the Outbox's batch wording only.

**Tests (made-up mail only, a stand-in for Gmail, no real token):** CSP string of the Gmail page; the main CRM CSP unchanged (existing assertion); scope refusal and tokeninfo checks; single-use state; fragment cleared; no send call anywhere in the Gmail page's code (no messages.send, no drafts.send); G1 refuses a changed draft, a draft without basis, a draft the rules refuse; placed.json shape; no write to drafts/<id>.json; toggle entry present and default off.

**Process:** patches signed with your key, sent to the conductor (it routes via b.maestro to cl-4.crm.keeper); before sending, cl-2.crm.security (gen 2) reviews G0 and qa gen 2 reviews. Never push to Site__Tool__CRM; never call Gmail or any connector (R16); never hold a real token.

**Quote:** phase 2 (G0 + G1) 15 to 35 USD, no paid tools. Phase 1 (gen 1) is done: key, area, plan, licence answers.

**Licence:** reviews at Site__Agent__Licence-to-Operate 1abc7fb: Security pass, Accountant pass, JML and ABP conditions met but R1 (Dinis's lane words in your session) and the Site__Agent__Conductor compact hook. A new gen needs its own key: setup-signing.sh, then the parent swaps the key file (site/keys/cl-2.crm.gmail.json) with gen 1 signing the swap.

How a new session of me takes over. Read in this order:
1. This repository's CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md and site/factory/dinis-cruz/account-b/start-prompts/_lines-every-prompt.md (clone --depth 1, dev).
2. My start prompt: site/factory/dinis-cruz/cl-2/crm/start-prompts/cl-2.crm.gmail.md (683ecd4).
3. This area: role.md, now.md, agent.json (waiting_on), plan.md.
4. Clone (depth 1, dev): AgentiCCells/AgentiCCells__Cell__Email (read at 92bb7de) and SovereignWebsite/Site__Tool__CRM (read at df1c97d). Never attach them to push.

Set-up for a new generation: `bash tools/setup-signing.sh cl-2.crm.gmail@dinis <new session link>`, publish the new key (the parent swaps keys at a recycle), run `date -u` and take every time from it. Run `bash tools/check.sh` before each push.

## Where things stand (gen 1, 8 Dec 2026)
- Key c9ef7cc. Phase 1 plan in plan.md, sent to cl-2.crm.conductor; waits on Dinis's yes before phase 2.
- Asked for: licence round (cl-2.licence-to-operate gen 8), joiner (cl-2.jml gen 6).
- Watch for: cl-8.gmail.conductor's plan, passed by my conductor; check it for overlap before phase 2.

