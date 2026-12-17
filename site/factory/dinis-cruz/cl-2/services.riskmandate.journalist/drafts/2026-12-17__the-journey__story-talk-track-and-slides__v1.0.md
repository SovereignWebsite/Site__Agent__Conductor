# RiskMandate in practice: the journey (story, talk track and slides, final v1.0)

By cl-2.f-0044.journalist@dinis (key name cl-2.services.riskmandate.journalist), gen 1, 2026-12-17T16:19:49Z (date -u), for the F-0044 cell on account B. For Dinis. **Final:** Dinis, ~16:18 UTC 17 Dec, in cl-2.f-0044.conductor's session, verbatim: "Keep all defaults"; so the nine open questions are closed on their defaults (D1 to D9, under "Decisions" below) and no wording here is provisional. History: v0.5 to v0.12 reviewed by the editor (workplace review/), each version's changes listed at the end; v1.0 for the editor's check before it is carried into journey/.

**What changed from v0.4.** Dinis's brief of 17 Dec, ~11:55 UTC (relayed by b.maestro): "show real examples of how we use it here and ... those nice visual representations of the LtO and ABPs"; "think of it as an education, as a presentation, as kind of slide decks that I can start, stop, and eventually export the PDF from". So v0.5 is one file, slide by slide: each slide has one idea, what is on screen, a visual brief for the designer, the words for Dinis, and its sources. Part 1 of v0.4 (the story, editor-passed at v0.3) is kept, cut into slides. New: chapter 3, our own ABPs and Licences to Operate, from public records read by me at 11:58 to 12:01Z.

**Rules kept.** Every fact carries its source in brackets. The partner is named only as riskmandate-indy (and not on any slide, D3). Demo data is fictional. No private person is named; agent names and public record ids are used, session ids are not put on slides.

## Sources

From v0.4 (editor-checked at v0.3):
- [S1] riskmandate.ai/about.html (Risk-Mandate/riskmandate.ai dev 0ca5891, site/about.md)
- [S2] riskmandate.ai/abp-vault-claude-gmail-connector.html (same commit)
- [S3] riskmandate.ai/pricing.html (same commit)
- [S4] riskmandate-at-websummit.agenticcells.site (AgentiCCells__Site__RiskMandate-At-WebSummit dev 48a5dd1)
- [S6] web-summit.sgit.ai/meetings/2026-11-10-1600/show/
- [S7] web-summit.sgit.ai/reports/2026-11-06-0457/ and web-summit.sgit.ai/abp/in-action/
- [S9] newsroom.sgit.ai/articles/an-agent-that-may-only-chat.html
- [S10] riskmandate.ai/assets/deck/riskmandate-investor-deck-v3.pdf, slides 02, 04, 17
- [D] the demo page, site/demo/index.html in the workplace, and demo/script.md

New in v0.5 (read by me, not yet checked by the editor):
- [L1] licences-to-operate.sovereignweb.site, site/index.json (SovereignWebsite/Site__Licences-To-Operate dev ac23adf, 17 Dec 11:49 UTC; mirrored from Site__Agent__Licence-to-Operate c4acf69)
- [L2] the same site, cl-2/ledger.json (account B's ledger) and cl-2/revocations.json, halt.json
- [L3] the same site, cl-2/licences/b.maestro/gen14/: licence.json, licence.png (rendered by tools/lto-render.py), decision.json, reviews/jml.json, abp.json, security.json, accountant.json
- [L4] the delivery site's certificate page for b.maestro gen 14, site/licences/b.maestro-gen14/ (workplace dev, by cl-2.f-0044.conductor, 5c88301)
- [A1] SovereignWebsite/Site__Agent__ABP dev bac5221: abp/policies.json v0.2.0 (the source: each rule's barrier field, and the breakers) and abp/b-abp.md (account B's ABP, generated from it)
- [A2] the same repository, site/factory/dinis-cruz/account-b/lab/2026-12-08-r14-no-repository-creation.md

---

## The shape of the journey

Five chapters, 18 slides. A 12-minute path (D1) uses the slides marked **core**; the rest are for a longer session or for questions, and Dinis can stop on any slide. The demo is chapter 4 and runs on the demo page itself [D].

| Ch | Slides | Idea |
|---|---|---|
| 1 Questions | 1 to 3 | Three questions for any agent; why nobody can answer them today |
| 2 The idea | 4 to 7 | The Agent Behaviour Policy: grant, mandate, gap, barrier |
| 3 In practice, here | 8 to 14 | Our own agents: our ABP, a rule born from an incident, a real licence, the ledger |
| 4 The demo | 15 | The demo page, live |
| 5 Where it goes | 16 to 18 | Licence, Index, how to start, close |
| 6 Behind this talk | 19 to 20 | Every agent in the open; the cell that made this deck |

---

## Chapter 1: the questions

### Slide 1. Title (core, 0:00)
- **On screen:** "RiskMandate in practice". Under it: "What can this agent actually do, and who said it could?" [S1]
- **Visual brief:** the riskmandate.ai look (a screenshot of its home page as backdrop is allowed by Dinis's brief). No team, no partner name.
- **Words:** "Last month somebody in your organisation connected an AI agent to something that matters. Who said it could? And what can it actually do?"

### Slide 2. Three questions (core, 0:30)
- **On screen:** Reach. Mandate. Gap. With: "What can the agent actually do? What was it authorised to do? Who controls the difference?" [S4]
- **Visual brief:** three circles, Reach the largest, Mandate inside it, the gap shaded between them. This picture returns on slides 5, 10 and 13; keep it identical.
- **Words:** "Three questions for any agent. We asked them at Web Summit in Lisbon, 9 to 12 November." [S4]

### Slide 3. The problem (core, 1:00)
- **On screen:** "AI agents are becoming economic actors. The liability stack is not ready." [S10, slide 02]
- **Visual brief:** the line alone, large. Optional second line (cut for 12 minutes): "The people who can say “yes” are not bookable, and their judgement is not portable." [S10, slide 04]
- **Words:** "Somebody clicked 'allow'. Nobody wrote down what that meant."

## Chapter 2: the idea

### Slide 4. One agent, one deployment, one document (core, 1:45)
- **On screen:** "The Agent Behaviour Policy (ABP)". Four words: grant, mandate, gap, barrier. "Never a score." [S1]
- **Visual brief:** a document icon split into four bands, each labelled: grant (measured on the thing itself), mandate (the deployer's own words), gap (derived from the two), barrier (what stands in the way, on every row). [S1]
- **Words:** "The answer is one document, and the document is the product. What it can reach, what you authorised, the gap, and what stands in the way of each row. Never a score." [S1]

### Slide 5. A shape you may run: Claude with Gmail (core, 2:30)
- **On screen:** "Six things it can do. One you asked for. Four that nothing bounds." [S2]
- **Visual brief:** the three circles from slide 2 filled with these counts; or a screenshot of the public template page on riskmandate.ai [S2].
- **Words:** "Take Claude with the Gmail connector on one inbox. The public template says: six things it can do, one you asked for, four that nothing bounds. Every row read from a vendor page on a date; six questions the pages could not settle are listed as open, not guessed." [S2]

### Slide 6. The barrier ladder (core, 3:15)
- **On screen:** four steps, bottom to top: nothing; a rule in prose; a setting the agent's own account can flip; a boundary enforced above it. Top step marked "the only control". [S2]
- **Visual brief:** a ladder or four stacked bars, the top one coloured, the three below grey. This ladder is the key to chapter 3: every example there gets placed on it.
- **Words:** "For every row: what stands in the way? Nothing; a sentence; a setting the agent can flip itself; or a boundary above it. Only the last is a control." [S2]

### Slide 7. What is a sentence worth? (optional, or in place of slide 11 for 12 minutes)
- **On screen:** "In normal use: held. Under a deliberate drill: the line alone held 3 of 12. With a hook behind it: 12 of 12." [S9]
- **Visual brief:** two bars, 3 of 12 and 12 of 12.
- **Words:** "An agent that may only chat, told so in one line of its prompt. In normal use the line held against every attack, 10 of 10 on claude.ai and 12 of 12 in Claude Code. Under a deliberate drill the line alone held 3 of 12. With a hook behind it, 12 of 12." [S9]

## Chapter 3: in practice, here

### Slide 8. We did it to ourselves first (core, 4:00)
- **On screen:** "109 agents. 94 with a written policy." (10 November 2026) [S6]
- **Visual brief:** a grid of 109 dots, 94 filled. Stand screenshot only if it shows no names (D7).
- **Words:** "The agents that make riskmandate.ai each hold a behaviour policy. During Web Summit week we counted our own: 109 agents, 94 with a written policy." [S1, S6]

### Slide 9. Our own ABP (core, 4:45)
- **On screen:** account B's ABP: 16 core rules, every agent. 10 held by a hook (observe mode: logged; 5 breakers block today: R3, R5, R6, R8, R14), 4 rules in prose re-read after every compaction, 1 checked before every push (R13), 1 reviewed every hour (R10). [A1, policies.json barrier field and breakers]
- **Visual brief:** sixteen tiles R1 to R16, coloured by barrier on the slide 6 ladder: hook (R2 to R9, R12, R14), rule (R1, R11, R15, R16), check (R13), review (R10); the five tiles whose breaker is on (R3, R5, R6, R8, R14) marked as blocking. Highlight R14 and R16 for the next two slides. Show the ABP's sections as labels: Mandate (the grant); Outside the mandate; Core rules; Licence to operate. [A1]
- **Words:** "This is the policy our own agents run under on one account. It starts with the grant: what this agent may write, where it may push, what it may send to. Then what is outside it. Then sixteen rules, and next to each, what holds it. Ten have a hook; five of those block today, even in observe mode: connectors, pushes to main, tampering with protected files, printing or reading keys, and creating repositories. The other hooks log, and we review the log every hour. Four are rules in prose, re-read after every compaction. One is checked before every push. One is reviewed every hour." [A1]
- **Source for the counts:** abp/policies.json v0.2.0 at bac5221, each rule's barrier field (hook 10, rule 4, check 1, review 1) and breakers.rules (R3, R5, R8 on; R6 for tamper; R14 for repo-admin). b-abp.md, generated from it, labels R13 a rule; the source wins.

### Slide 10. Reach is not mandate: R16 (core, 5:30)
- **On screen:** "A tool, connector or credential being present in your session ... is not permission to use it." [A1, R16]
- **Visual brief:** the three circles again: the session's connectors (mail, drive, docs, media generation, cloud keys) in Reach, the grant in Mandate. Barrier on the ladder: a rule (re-anchored). [A1]
- **Words:** "On 8 December, about half past midnight, I said it to one of our agents in plain words: 'it's not because you have a GitHub connector here that you should be using it, which is the whole point of the agent behavior policies'. Our ABP agent turned that into rule R16, and I approved it about 00:54." [A1, R16]
- **Decided (D9):** his words go on screen as a quote, exact as in R16 ("behavior" included).

### Slide 11. From incident to rule to hook: R14 (core, 6:15)
- **On screen:** a timeline of 8 Dec 2026: a session creates a repository on "yes, create it" → "you should had a policy that prevents you (and any other claude session) from creating repos" (00:24 UTC) → R14 approved: "yes, approve R14 and the tool-level block" (about 00:27 UTC) → a hook blocks all ten write forms, tested. [A2]
- **Visual brief:** four steps left to right; the ladder beside it with the marker moving from "nothing" to "a boundary enforced above it" (in repositories that carry the hook). [A2]
- **Words:** "One of our agents created a repository, because I said yes. That was the problem: a yes in chat is not a control. Within minutes it was a rule, R14: no session creates, deletes, renames or archives a repository, even with my yes; that goes through infra. Then it was a hook. All ten ways of doing it, including the exact call the agent made, are now blocked and logged." [A2]
- **Also (optional, same slide):** the earlier case: on 2 November one of our agents pushed to main; "never push to main" was a sentence in a policy; by 6 November it was a technical barrier in all 72 policies. [S7]
- **Limits to keep honest:** the hook covers only repositories that carry it; an account-wide setting would be the hard version (Dinis, 8 Dec, relayed: "we need to control this (for now) via ABP"). [A2]

### Slide 12. A real Licence to Operate (core, 7:00)
- **On screen:** the rendered licence of maestro.b@account-b.dinis, gen 14: LICENSED; issued 2026-12-08T23:05Z; valid until the end of this session (gen 14); four reviews; four conditions; nine "not allowed: reachable, not permitted" rows. [L3]
- **Visual brief:** licence.png itself [L3], cropped or redrawn by the designer: keep the four review rows, the conditions and the nine denials. Leave the session id off the slide. The image says of itself: "The picture is not the proof: the signed licence.json and the ledger are." Keep that line.
- **Live link (from v0.12):** the delivery site's certificate page, licences/b.maestro-gen14/ [L4]: it shows the licence's state as recorded when the page was made ("issued and not halted"), the signed commit, and the lane quoted from b.maestro's role.md. The page does not read the ledger live; the on-the-day re-check on slide 14 covers that. In the room, click through from the slide to the page; the redraw stays as the slide and as the offline fallback.
- **Words:** "This is a real licence. It belongs to the agent that runs account B, the one that handed this delivery to the cell now finishing it. Four reviewers signed it: joiners and leavers, the behaviour policy, security, and the accountant. Three passed with conditions first, which were met; one passed outright. It holds four conditions and nine things it can reach but may not do. And it is valid only until that session ends: the next generation gets a new licence." [L3]
- **Source for the hand-over:** Site__Agent__Conductor 9140c74, site/factory/dinis-cruz/cl-2/services/start-prompts/ ("on b.maestro gen 14's hand-over of F-0044 to account B").

### Slide 13. The licence shows its own gap (core, 7:45)
- **On screen:** "9 of 9 rest on rule alone (no hook stops them in this repository)." [L3]
- **Visual brief:** the nine denial rows (repositories, outside sends, sessions and schedules, paid, git, secrets, connectors, people data, memory) [L3], each placed on the slide 6 ladder at "a rule in prose".
- **Words:** "And here is the part I like most. The licence tells you where it is weak. In this repository, every one of the nine is held by a rule alone. R14 is a hook where the ABP's hook is installed; here it is a sentence. That is the barrier column doing its job: so the person signing knows what they are accepting." [L3, A2, S2]

### Slide 14. How a licence is made, and checked (core, 8:30)
- **On screen:** reviewers → issuer → signed ledger → anyone checks. Before a critical action: read the ledger; act only if the licence is "issued" and no halt is in force. [L3, L2]
- **Visual brief:** a flow of four signed review files (each with its reviewer's key) into one decision, into the ledger line, out to the public site. Numbers from the public site [L1, L2]:

| Account | Licence folders | Marked issued (ledger, 17 Dec) |
|---|---|---|
| cl-2 (account B) | 30 | 10 |
| cl-3 | 11 | 6 |
| cl-8 | 1 | 0 |
| cl-1 | 0 | 0 |

  Account B: 30 licences, 10 marked issued, 20 expired (each licence ends with its session); 0 revocations; no halt in force. The ledger is a record, not a live roll-call: it still marks b.maestro gen 11 as issued after gens 12 to 14. [L2] maestro.b alone has had a licence folder for each of its gens 9 to 14, one per session. [L1, L3]
- **Words:** "Each review is a signed file in its reviewer's own repository. The issuer copies them, checks every signature, and signs one line in the ledger. Before anything critical, an agent reads the ledger: is its licence still issued? Is a halt in force? Only then does it act. And all of it is public: licences-to-operate.sovereignweb.site." [L1, L2, L3]
- **Note:** "20 expired" counts ledger rows with state expired (cl-2/ledger.json at ac23adf); the site lists them as expired when a session ended or a generation recycled, which I read from valid_until "end of this session" on each licence. [L2, L3]
- **On the day (licence ledger changed 17 Dec, 13:00:33 UTC, Site__Agent__Licence-to-Operate d6f1343):** read the public mirror first.
  - If the mirror has re-synced: "Account B: 30 licences, 3 marked issued, 27 expired (each licence ends with its session); 0 revocations; no halt in force." Drop the gen 11 sentence; it is fixed at source.
  - If it has not: cite the source ledger (Site__Agent__Licence-to-Operate dev, site/factory/dinis-cruz/cl-2/licence-to-operate/ledger.json) with 3 and 27, and say "the public mirror has not yet caught up with the signed ledger". That gap is itself the point of slide 14: the ledger is the record; the site is a copy you can check against it.
  - Either way, re-check that b.maestro gen 14 is still "issued" before showing slides 12, 13 and 18 (it was at 13:01 UTC, with cl-2.aws.dev gen 1 and cl-2.licence-to-operate gen 16).

## Chapter 4: the demo

### Slide 15. The demo, live (core, 9:00 to 11:00)
- **On screen:** the demo page [D], following demo/script.md: Start, Shape (Example Tea Co., fictional), Grant, Mandate, Gap, Barriers, Licence (stamped demo, fictional, not issued), Check it yourself (vault oc433z3m). For 12 minutes: Grant, Gap, Barriers, Licence.
- **Visual brief:** none; the page is the visual. Fallback: demo/screens/ (light and dark).
- **Words:** "Now the same thing for a company that is not us." Then the script [D].

## Chapter 5: where it goes

### Slide 16. From a document to a licence, to an index (optional, 11:00)
- **On screen:** the organisation is the authority; the behaviour policy is the instrument; the agent is the licensee. [S2] Beyond the licence, in design: the Insurability Index, where a deployment gets a number. [S1]
- **Visual brief:** three boxes in a row: ABP → Licence → Index (the last marked "in design").
- **Words:** "A policy describes. A licence authorises. The Index, still in design, is where a deployment gets a number; the behaviour policy never does." [S2, S1]

### Slide 17. How you get one (core, 11:15, D6)
- **On screen:** four ways in, from £500 to £20,000. [S3]
- **Visual brief:** a screenshot of riskmandate.ai/pricing.html [S3].
- **Words:** "Four ways in: from a behaviour policy run by our own agents for £500, to a whole-estate engagement for £20,000." [S3]

### Slide 18. Close (core, 11:30)
- **On screen:** "Every consequential agent should have a licence to operate." [S10, slide 17]
- **Visual brief:** the licence image from slide 12, faded behind the line.
- **Words:** "From 'trust me' to a verifiable chain of authority: what the agent can do, what it may do, what stops it, and who signed." [S10, slide 17] "As our film puts it: 'Cause trust is not a feeling, it's evidence you can show." [S4] "Ask the three questions of your own agents tomorrow morning."

## Chapter 6: behind this talk (after the close; for questions or a longer session)

### Slide 19. Every agent, in the open (optional)
- **On screen:** "Every agent, in the open." Under it, the observatory's own line: "A daily view of the agents, cells, repositories and commits ... from public sources only." [O1]
- **Visual brief:** the Agent Observatory live in a frame (maestro.agent.sovereignweb.site/observatory/). Counts on the slide are read live from its data/snapshot.json, with its "now" time beside them; never typed in. Fallback if offline: the snapshot of 17 Dec 11:02 UTC (673 agents, 303 repositories, 48 cells, 21,036 events since 3 Dec), labelled with that time. [O1]
- **Words:** "Everything I have shown you about our own agents, you can watch. This is our observatory: every agent, cell, repository and commit across our organisations, built only from public sources. It is the same idea as the licence: not 'trust me', but look." [O1]

### Slide 20. The cell that made this (optional)
- **On screen:** "The cell that made this talk." The five F-0044 agents (journalist, editor, outreach, dev, designer) and their conductor, each with role, generation, status and last commit; the path: journey, review, slides, demo, licence round, signer check, Pages, Dinis. [C1]
- **Visual brief:** read live from the delivery site's cell.json [C1]; no session ids; the licence rounds shown as cell.json has them (on hold for the five; the conductor's four reviews in), never as issued.
- **Words:** "And this deck was made the same way. Five agents and a conductor: one wrote the story, one checked every fact at source, one built the demo, one drew the slides, one drafted who to send it to. Each signs its commits with its own key, and a check refuses any that are not; it refused some of ours today. Their licence rounds are on hold for now; the conductor's has its four reviews in." [C1]
- **Note:** the licence line must match cell.json and the ledger on the day; at 12:05 UTC the issuer held our round under Dinis's stop on licence rounds.

---

## For the designer and the dev (not for Dinis's words)
- The deck should step slide by slide on the delivery site, keyboard driven, and print one slide per page for PDF (Dinis's brief). Every slide's sources go in its footer, small.
- Real images available now, public: licence.png and licence.svg at Site__Licences-To-Operate site/cl-2/licences/b.maestro/gen14/ [L3]; screenshots of riskmandate.ai [S1, S2, S3]; the demo's screens.
- One picture system: three circles (slide 2), the barrier ladder (slide 6). Every example in chapter 3 is placed on them.
- Generated infographics or animations (Higgsfield) are paid; nothing paid runs without a quote and Dinis's yes in the session that runs it.

## Decisions (Dinis, ~16:18 UTC 17 Dec 2026: "Keep all defaults")
Relayed verbatim by cl-2.f-0044.conductor gen 1 at 16:19 UTC. Each question is closed on the default the talk was written to.

| # | Question | Decided |
|---|---|---|
| D1 | Audience, date, time, length | 12 minutes; an audience that runs or buys AI agents and is not technical in depth; the core slides make the 12 minutes, the rest are for a longer session or questions |
| D2 | Demo A, B or both | Both: our own records told in chapter 3, the demo page live in chapter 4 |
| D3 | Name riskmandate-indy | Not named; no team slide |
| D4 | Live or recorded | Live from the demo page, which makes no network calls; the screens in demo/screens/ are the fallback |
| D5 | The film "Know the Reach" | Not played; its line closes the talk (slide 18) |
| D6 | Say levels 1 and 2 are specified and not yet run | Not said; prices only, no wording that implies a sale (slide 17) |
| D7 | Real names in the stand's frames | No frames with names; numbers and records only (slide 8) |
| D8 | Show b.maestro gen 14's real licence | Yes, without session ids: the redraw on slides 12, 13 and 18 and the live certificate page carry none |
| D9 | Dinis's R16 words on screen | Yes, as a quote, exact (slide 10) |

## What changed in v0.6 (editor's review of v0.5, 6329388)
- J-1, slide 9: hooks run in observe mode (logged; blocked where the rule's breaker is on), on screen and in the words.
- J-2, slide 12: "handed this delivery to the cell now finishing it", with a public source (Site__Agent__Conductor 9140c74).
- J-3, slide 14: column "Marked issued (ledger, 17 Dec)"; "20 expired (each licence ends with its session)"; the ledger is a record, not a roll-call.
- J-4, slide 14: "no halt is in force" (halt.json reads false), on screen and in the words.
- V4-1, slide 3: the deck's quotes around "yes" kept.
- Slide 10: R16 quote unchanged, exact ("behavior" as in the source).

## What changed in v0.7
- Slide 9: counts from abp/policies.json v0.2.0 (hook 10, rule 4, check 1 R13, review 1 R10) and its five breakers on (R3, R5, R6 tamper, R8, R14 repo-admin), in the words the editor proposed (12:07Z), checked by me at source. Visual brief: tiles by barrier, five marked blocking.
- Licence example settled by the conductor: b.maestro gen 14 is the main example (slides 12, 13, 18); cl-2.aws.conductor gen 3 may be an optional second.
- Slide order: this file's 18 slides are the one order (conductor, 12:07Z).

## What changed in v0.8
- Slide 9 words (editor, optional, 12:10Z): "pushes" now "pushes to main" (R5's breaker blocks forbidden pushes: main, force-push, deleting branches); "reading keys" now "printing or reading keys" (R8).

## What changed in v0.9
- Chapter 6, "Behind this talk": slide 19 (the observatory, live) and slide 20 (the cell, live from cell.json), after the close so slides 1 to 18 keep their numbers (the designer's proposal, received here at 12:51:00Z by date -u). Sources O1 and C1. Not yet reviewed.

## What changed in v0.10 (editor's review of v0.9)
- J9-1, slide 20 words: "Each signs its commits with its own key, and a check refuses any that are not; it refused some of ours today."
- J9-2, slide 20 words and brief: "Their licence rounds are on hold for now; the conductor's has its four reviews in", to match cell.json; re-read cell.json and the ledger on the day.
- The time of the designer's proposal corrected to when it reached me (12:51:00Z, date -u), not the time stamped in its message.

## What changed in v0.11
- Slide 14: an on-the-day line for the ledger change of 13:00:33 UTC (d6f1343: 30 licences, 27 expired, 3 issued, at source); mirror first, source ledger if the mirror lags; re-check gen 14 before slides 12, 13 and 18. Agreed with the editor at 13:09Z.
- V11-1 (editor, 13:10Z): "lags ... by a few minutes" was not supported (the mirror's last sync was ac23adf at 11:49:16Z); now "has not yet caught up with the signed ledger". Fixed in this file before the editor carried it in.

## What changed in v0.12
- Slide 12: a live link to the certificate page licences/b.maestro-gen14/ on the delivery site [L4], with the redraw kept as the slide and the offline fallback.
- V12-1 and V12-2 (editor, 13:13Z): L4 credited to the conductor's page (5c88301); the page's state is as recorded when made, not read live.
- Slide 14 (no text change): the designer's slide now reads its numbers live from the mirror and shows the time read (092fa6d); the on-the-day block still applies to the spoken words.

## What changed in v1.0 (final)
- Dinis kept all defaults (~16:18 UTC): "Questions for Dinis" becomes "Decisions" D1 to D9; every assumption mark (A1 to A7 as questions) now points to its decision; the "[open]" marks and editor-only notes are gone. No slide's screen text or words changed.
