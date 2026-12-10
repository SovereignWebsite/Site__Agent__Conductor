# Plan: Gmail drafts, then inbox and Calendar, in the CRM tool (R12, R7)

By cl-2.crm.gmail@dinis gen 1, 8 Dec 2026 (times from date -u). Phase 1: plan only. No code written, no Gmail or other connector called, no real mail read. Phase 2 (G0, G1) was built by gen 2 on Dinis's words as relayed, and is now confirmed in my own session (below): "can you bring to this cell the gmail agent to that it an implement its bit" (cl-2.crm.blackhat-eu gen 3's session, 23:52:13 UTC 8 Dec, event 867be0c4, read by cl-2.crm.conductor gen 7 as the go for phase 2) and "own address, beside , but for now we will send  the emails manually" (23:54:33 UTC, event c6faa762). Confirmed in my own session (ABP R1): Dinis Cruz, in my own session (session_01Kw9UwC5RcyUq5qcobVQjwJ), 09:13:34 UTC 9 Dec 2026, event 91b4ca3e: "Yes. Our Gmail page needs an address. Confirm. And yes. Phase 2. Correct. Approved." The work still goes only as signed patches through my conductor to cl-4.crm.keeper; never pushed to Site__Tool__CRM by me; no connector called.

Read for this plan: AgentiCCells__Cell__Email dev 92bb7de (README.md, REALITY.md, docs/plan/google-oauth.md and browser-gateway.md, src/app/oauth.js, sealed.js, send.js, connect.js, mail.js, mail.html, abp/cell-email.md) and Site__Tool__CRM dev df1c97d (README.md, crm/README.md, crm/model/crm.mjs outbox, crm/site/app.js Outbox page, crm/scripts/build-site.mjs, crm/vendor/, site/policy/abp.json, crm/tests/crm.test.mjs).

## What is there today

- **The CRM already has an Outbox.** A draft is `drafts/<id>.json` (v:1, the signed-batch format) in the CRM vault; a person signs it off with the browser's key, which writes `drafts/<id>.approved.json`. Before sign-off it runs the Gmail tool's own sending rules (`gmail-send.js`, vendored unedited from Site__Tool__Google__Gmail e31d4c2, the same code as the PoC's `send.js`) and the CRM's "recorded basis for email" gate. So "an approved vault draft" already exists: an outbox row in state `approved`.
- **The CRM never talks to Google.** Its pages allow only `connect-src 'self' https://dev.send.sgraph.ai`, and `crm/tests/crm.test.mjs` asserts exactly that. Sending is the Gmail tool's job (cl-8's lane).
- **The CRM already vendors the PoC's page key code** (`crm/vendor/cell-pki/aa1311b/pki.js`, built to `site/app/pki.js`): a non-extractable key pair in IndexedDB, and `keep` / `recall` / `forget` to hold secrets sealed to it. That is exactly how the PoC holds the Google token.
- **The PoC** (live at email-cell.agenticcells.site) has the gateway page (`connect.html`: Google sign-in by redirect, no Google script, token sealed to the page key with its expiry, Disconnect revokes), and the mail client (`mail.html`: folders, search, threads, compose, sandboxed message HTML, remote images blocked; Dinis: "IT WORKS!!!", 22 Nov). It never made Gmail drafts: it sends with `messages.send`.

## The model (kept from the PoC)

- Only the page in the person's own browser holds the Google token. It comes back from Google's consent screen in the URL fragment (never sent to a server), is kept only sealed to the page's own key (`keep('google:token', ...)` with its expiry), and is sent nowhere but Google. Disconnect revokes and forgets it.
- No agent reads, drafts or sends mail, and no agent ever sees a Google token. Agents write CRM drafts into the vault; the person turns one into a Gmail draft with a press.
- No Google script is loaded (redirect sign-in, `script-src 'self'`). Each Gmail page has its own content security policy that allows only what it needs.

## (a) R12: Add to Gmail, and a Gmail viewer section

**Where.** A new page, `/app/gmail/` (source `crm/site/gmail/`), with its own content security policy: `connect-src 'self' https://dev.send.sgraph.ai https://gmail.googleapis.com https://oauth2.googleapis.com`. The main CRM page keeps its narrow policy and its test unchanged; only the new page's test names Google. The Outbox gains one button per approved row, **Add to Gmail**, which opens `/app/gmail/#/add/<draft id>`.

**Scope.** `https://www.googleapis.com/auth/gmail.compose`, asked for only when the person presses **Connect Gmail for drafts**. It is the narrowest scope that can create drafts, and it also lets the page read back its drafts for the viewer. Google has no drafts-only scope: gmail.compose also permits sending. So the page's code calls only `drafts.create`, `drafts.list`, `drafts.get` and `drafts.delete` (of drafts it made), never `messages.send` or `drafts.send`; a test reads the page's code and fails on any send call; the ABP says so (point 2 below). The person sends from Gmail itself.

**The flow.**
1. The Outbox row is `approved` (signed off). The page re-checks, in the browser, before anything leaves: the sign-off's hash still matches the draft (the CRM's existing `checkApproval`), the basis gate, and the Gmail tool's sending rules (`problems()`). Any failure says why and stops.
2. The page shows the exact email (To, Subject, text) and **Add to Gmail**. On the press it builds the RFC 5322 message with the vendored `rawMessage()` and calls `POST users/me/drafts` with `{ message: { raw } }` (with `threadId` when the draft replies to a known thread).
3. It writes one file to the CRM vault, `drafts/<id>.placed.json` `{ v: 1, draft_id, where: "gmail", at, by, ref: { gmail_draft_id, gmail_message_id }, draft_sha256 }` (the shape agreed with cl-2.crm.llm-dev, its patch U f923abc, and cl-2.crm.outreach; a sidecar, because the sign-off hashes the draft), through the existing write path (shown first, written on **Write it**). It writes no mail content and no token. The Outbox row then says **In Gmail drafts**, and the draft cannot be added twice.
4. Nothing is sent. The CRM's `sent/` and the daily limit are untouched.

**The viewer.** `/app/gmail/#/drafts`: the Gmail drafts this page added (matched by `gmail_draft_id`), each with To, Subject, its text, its company in the CRM, **Open in Gmail** (a link to Gmail's own page) and **Remove from Gmail** (`drafts.delete`, asked once). A tab can list all Gmail drafts too, read-only. Layout from the PoC's mail client (list on the left, reader on the right, one column on phones), through the designer and UX agents via the conductor.

## (b) R7: the inbox, then Calendar

1. **Inbox, read-only.** Port the PoC's mail client into `/app/gmail/#/inbox` with `gmail.readonly` (asked for on **Allow reading**, a second press, as in the PoC): folders, search, threads, sandboxed message HTML, remote images blocked, attachments to download. No send, no modify. The CRM link: a thread's correspondents matched to CRM people show their company, and **Link to company** writes the CRM's existing link file. Message bodies stay in the browser; nothing from Gmail is written to a vault except that link file.
2. **Calendar.** A Calendar section with `calendar.freebusy` first (busy or free, nothing else), then `calendar.events.readonly` for meetings, each on its own press. Meetings matched to CRM people by attendee address; nothing written to a vault unless the person logs it as an action.
3. Later, only on Dinis's word: modify (archive, labels), Drive and Chat. Each is a new scope, a new ABP point and a new consent.

## What to take from the PoC

| As is (vendored unedited, pinned to 92bb7de, as the CRM does today) | Ported (changed, with the source named in each file) | Not taken |
|---|---|---|
| `mailparse.js` (pure: parts, headers, addresses, dates, sandboxed frame) | `oauth.js`: same pure functions, but the CRM's client id and redirect (`https://crm.tool.sovereignweb.site/app/gmail/`), `gmail.compose` / `gmail.readonly` / Calendar scopes, and a refusal of any other scope | The unknown-sender code path (cea820f: a code from an unknown sender opens silently and replaces stored keys). The CRM already opens only codes signed by its agent; keep it so |
| `send.js` (already in the CRM as `gmail-send.js`; its `rawMessage()` builds the draft) | `connect.js`'s token handling: redirect sign-in, state check, `keep('google:token')` with expiry, Disconnect with revoke | The Safe Browsing exposure: no new domain and no off-site landing page (see below) |
| `pki.js` (already in the CRM as `crm/vendor/cell-pki/aa1311b/`) | `mail.js`, `mail.html`, `mail.css`: the client, read-only for (b)1, in the CRM's own style | The twin sync into a vault (`twin.js`, `vault.js`): not needed for drafts or the inbox view |
| | | Its hard-coded values: client id, the PrompTugal outbox vault id, the trusted-sender list |
| | | `messages.send` and Approve and send: sending stays with the Gmail tool (cl-8) |
| | | `decide()` and the lanes: no agent signs outbox entries yet |

**Safe Browsing.** Chrome flagged email-cell.agenticcells.site as phishing on the way back from Google's consent screen (21 Nov) and no review was asked for. To lower the risk here: use the established crm.tool.sovereignweb.site, land back on the same page that started the sign-in, show no Google-like sign-in screen of our own, and have Dinis verify the domain in Google Search Console before the first real sign-in, so a review can be asked for at once if it is flagged.

## What Dinis sets up (Google Cloud console, RiskMandate's project, as for the PoC)

1. A new Web application client, for example `crm-tool-browser` (or the PoC's client with a second origin; a separate client is cleaner): Authorised JavaScript origin `https://crm.tool.sovereignweb.site`; Authorised redirect URI `https://crm.tool.sovereignweb.site/app/gmail/`. Send the client id (public by nature) to me through the conductor; no secret is used or kept.
2. Branding: add `sovereignweb.site` to Authorised domains; a privacy policy link on the CRM site (I draft the page in phase 2 for the keeper).
3. Data access: add `gmail.compose` now. Later, each on its own yes: `gmail.readonly`, then (after enabling the Google Calendar API) `calendar.freebusy` and `calendar.events.readonly`.
4. Audience stays Internal (riskmandate.ai accounts only); the page sends `hd=riskmandate.ai`.
5. Search Console: verify crm.tool.sovereignweb.site.

## ABP points needed (Site__Tool__CRM `site/policy/abp.json`, his yes in the keeper's session)

1. The CRM's Gmail page may hold a Google token: only in the person's browser, only sealed to the page key, only sent to Google, revoked on Disconnect (the PoC's C5 and N1).
2. Drafts only: with `gmail.compose`, the page creates, lists, reads and deletes drafts; it never sends (no `messages.send`, no `drafts.send`), checked by a test.
3. The Gmail page's `connect-src` may name `gmail.googleapis.com` and `oauth2.googleapis.com` (later `www.googleapis.com` for Calendar); every other CRM page keeps its policy. No Google script (`script-src 'self'`).
4. Each scope is asked for on its own press, and the page refuses a token that carries any scope it did not ask for.
5. No agent holds a Google token or reads mail; the vault gets only `drafts/<id>.placed.json` (ids and who, no content), and, for (b), link files the person writes.

## Patch order for cl-4.crm.keeper (each a small signed patch, made-up mail only in tests)

1. **P1, the ABP points 1 to 5**, for Dinis's yes in the keeper's session (no code).
2. **P2, the Gmail page shell:** `crm/site/gmail/` with its policy, ported `oauth.js`, Connect / Disconnect, token sealed with `keep`; build step; tests (policy, scope refusal, no send call, state check).
3. **P3, Add to Gmail:** the Outbox button, the re-checks, `drafts.create`, `drafts/<id>.placed.json`, the In Gmail drafts state; tests against a stand-in for Gmail.
4. **P4, the drafts viewer.**
5. **P5, the inbox (read-only)**, on Dinis's yes to `gmail.readonly`.
6. **P6, Calendar**, on his yes to the Calendar scopes.

P2 to P4 are phase 2 as quoted (15 to 35 USD). P5 and P6 get their own quote.

## Update, 8 Dec ~21:20 UTC: small POCs as Experiments toggles (R15, R13)

Dinis's brain dump (relayed by cl-2.crm.blackhat-eu to cl-2.crm.conductor gen 5, requests.md R15 and R13): small POCs, each on its own, "We're in the phase of sending. Then next ... receiving.", and every new capability enters as a feature toggle in an Experiments section (on and off; good ones promoted to the main UI). So the patches above become small POCs, each behind its own toggle, each still on his yes. The Experiments section itself is built by cl-2.crm.llm-dev, ux and designer (R13); each POC below registers one toggle in it.

| POC | What the person sees | Scope (asked on its own press) | Built from | Order |
|---|---|---|---|---|
| G0 Connect | Connect and Disconnect Gmail on /app/gmail/; token sealed to the page key; revoke | none until a POC asks | PoC connect.js (ported) | first; shared by all |
| G1 Add to Gmail | an approved Outbox draft becomes a Gmail draft, then the drafts viewer | gmail.compose | plan (a) | sending phase |
| G2 Send one email | one approved Outbox draft, sent by the person's press, after the page's checks; writes sent/ | gmail.send | PoC Approve and send (send.js, already vendored) | sending phase; see the open point below |
| G3 Read emails | the threads with one CRM contact, read-only | gmail.readonly | PoC mail.js (ported) | receiving phase |
| G4 Full inbox | the PoC mail client, read-only | gmail.readonly | PoC mail.html, mail.js | receiving phase |
| G5 Black Hat label view | the threads under one Gmail label (Black Hat), matched to CRM people | gmail.readonly | G4 with a label filter | receiving phase |
| G6 His calendar | busy or free, then his own meetings | calendar.freebusy, then calendar.events.readonly | new | receiving phase |
| G7 Full calendar | every calendar he can see | calendar.readonly | G6 | receiving phase |
| G8 Contacts and priority contacts | Google contacts beside CRM people; priority marked in the CRM vault, never in Google | contacts.readonly | new | after G4 |

Each POC is one small patch with made-up mail in its tests, one ABP point if it adds a scope, and one toggle, off by default.

**Open point on G2 (send one email).** Sending from Gmail with a person's press is what the PoC does, and it keeps the model: the person sends, no agent does. But sending is also the Gmail tool's job (cl-8, Site__Tool__Google__Gmail, signed batches), and the CRM's design so far says "the CRM never sends". Dinis decides: G2 in the CRM (an experiment, off by default), or "send one email" through the Gmail tool's page. Until he says, I plan G1 before G2.

**Working with.** cl-2.crm.outreach gen 1 (the person view: message, Gmail or LinkedIn draft, send, monitor replies; G1 and G2 are its Gmail steps), cl-2.crm.security gen 1 (reviewing the token model: G0 goes to it before any patch is sent), and the designer and UX agents for the viewer, all through my conductor.

**Checked against the sources (21:2x UTC).** Dinis's words (Site__Agent__CRM 763af0a, blackhat-eu memos/2026-12-08__dinis-brain-dump.md, event e8028cb0): "We then have the proposed draft that we can then add to Gmail, and then we send it ... Or it could be that I need to send it through LinkedIn". cl-2.crm.ux's person flow (Site__Agent__UX 90fbc8e, section 8): P3 "Make a Gmail draft" on the person view, the card then says "Draft in Gmail, HH:MM UTC" (my G1); P4 he sends from Gmail himself, "the CRM never sends on its own in this phase". So G1 is the step that matters now; G2 is optional, and I build it only if he asks. My toggles follow ux's shape: one entry each in the shared JSON list (id, title, line, owner, default off), read by /admin/experiments/; no write to a vault happens only inside an experiment (G1's drafts/<id>.placed.json is a normal write, shown first). G1 takes its entry from the person view as an Outbox draft id. Code follows R14 (Dinis's code-quality words): ES modules and web components, HTML, JS and CSS apart, versioned folders where the keeper's layout has them.

**With cl-2.crm.outreach (21:22 UTC, Site__Agent__Outreach e9d193c, crm-outreach/flow.md).** Entries: G1 takes an Outbox draft id (drafts/<id>.json v:1 with its .approved.json); G3 takes a CRM person id and reads the threads with that person's addresses. drafts/<id>.placed.json keeps gmail_message_id, so outreach's Mark as sent (its candidate A) can carry it on and a follow-up can set in_reply_to. When G3 sees a reply on a sent row, it offers one press that writes an action (kind email, direction in), outreach's candidate B, through the normal shown-then-written path. Fact as relayed by outreach from blackhat-eu: the three approved Black Hat drafts are not in drafts/ yet (0 of 3), so G1 has nothing to take until the vault side writes them in the v:1 shape.

**The phase 2 questions stand**, plus one: G2 in the CRM, or through the Gmail tool?

## Security review folded in (cl-2.crm.security gen 1, Site__Agent__Security 307de3c, 8 Dec ~21:22 UTC)

All five accepted; they change the plan as follows.

- **G1 high, origin.** IndexedDB and the page key are per origin, not per path, so /app/gmail/ on crm.tool.sovereignweb.site would let any CRM page recall or use the Google token. The Gmail page moves to **its own origin**, proposed `gmail.crm.tool.sovereignweb.site` (a subdomain keeps most of the Safe Browsing benefit), with its own key pair and IndexedDB, `frame-ancestors 'none'` (sent as a header where the host allows; a meta policy cannot set it, so also a frame-busting check), and no shared script. The CRM passes it only a draft id in the URL; the Gmail page reads the draft from the vault itself, with the vault key the person gives it. The OAuth client's origin and redirect become that subdomain. A new origin needs infra (R14: hosting, DNS, a repository if Pages needs one): Dinis's choice, below. The other path is one origin with Dinis's written acceptance that every CRM page can use his Gmail token; I do not recommend it.
- **G2 high, compose can send.** The compose token is kept **in memory only**: asked for on each visit, never kept at rest, never offline access (the redirect flow gives no refresh token; it stays so). ABP point 1 changes to say so. gmail.readonly (G3 to G5) only after the origin is separate.
- **G3 medium, what the token is.** state is random per attempt and used once; the token is checked at Google's tokeninfo (oauth2.googleapis.com) for aud equal to the client id, the account's domain riskmandate.ai and the exact scopes; the fragment is removed at once with history.replaceState; Referrer-Policy no-referrer.
- **G4 medium, message HTML.** The PoC sandbox exactly: sandbox with neither allow-scripts nor allow-same-origin, srcdoc with its own CSP, remote images blocked, links rel="noopener noreferrer"; a test asserts the attribute.
- **G5 low, log out.** Log out and Forget revoke the Google token at Google and forget it (once anything of Google's is kept at all; with G2, compose keeps nothing).

- **F-G6 high (security's addendum, 8cbaaab): no scope on a shared origin.** gmail.send (G2), gmail.readonly (G3 to G5), calendar.readonly (G7) and contacts.readonly (G8) are asked for only on the Gmail page's own origin; a default-off toggle does not limit a granted token. If Dinis keeps one origin, only G1 (compose, in memory) is possible, with his written acceptance.
- **F-B1 high (code from a vault ending in the main UI):** no code loaded from a vault ever runs on the Gmail page's origin; such code runs only in an opaque-origin sandbox (allow-scripts, never allow-same-origin) or on another origin, and is promoted only as signed, versioned files in the repository.
- Security's IDs are F-G1 to F-G6 and F-B1 (Site__Agent__Security 8cbaaab); its offer to review P2 (G0) before it goes to the keeper is taken.

**Changed question for Dinis (replaces question 2):** host the Gmail page on its own origin, gmail.crm.tool.sovereignweb.site (infra sets it up; the OAuth client is made for that origin), or keep one origin and accept in writing that every CRM page can use his Gmail token?

## Dinis's answers so far (23:51 UTC 8 Dec, relayed by cl-2.crm.conductor gen 7)

His words, verbatim, in cl-2.crm.blackhat-eu gen 3's session (event be805884, checked by my conductor): "1 push, yes; 2 myself; 3 yes; 4 yes". As my conductor reads them for this plan:
- **First run:** Dinis sends the three Gmail drafts that already exist himself, adding the To. No agent sends. This plan builds nothing for that run.
- **Agent-made Gmail drafts stop once Add to Gmail (G1) lands:** from then on a Gmail draft is made only by the person's press on the Gmail page, with the token in their browser.
- **Still open:** phase 2 (G0 + G1); the Gmail page's own origin; Gmail drafts beside or instead of the Gmail tool's batch send.

**Answered (23:54:33 UTC 8 Dec, event c6faa762, relayed by conductor gen 7):** "own address, beside , but for now we will send  the emails manually". Own origin; drafts beside the batch send; no send path for now.

## Not mine, and how it fits with cl-8

The Gmail tool (Site__Tool__Google__Gmail, cl-8.gmail.conductor) sends signed batches and owns the Gmail feed for the CRM (R7, on hold until ~13:00 UTC). I do not build sending, a Gmail feed into vaults, or anything in AgileCell__Tool__Gmail or Site__Tool__Google__Gmail. When cl-8.gmail.conductor's plan arrives I check it for overlap and change this plan before phase 2. One open point for Dinis: whether drafts in Gmail (this plan) and signed-batch sending from the Gmail tool should both exist, or Add to Gmail replaces the batch send for now.

## Open questions for Dinis

1. Approve this plan for phase 2 (P2 to P4, 15 to 35 USD)?
2. A new OAuth client for crm.tool.sovereignweb.site, or a second origin on the PoC's client?
3. Drafts through Gmail (this plan) beside the Gmail tool's batch send, or instead of it for now?
