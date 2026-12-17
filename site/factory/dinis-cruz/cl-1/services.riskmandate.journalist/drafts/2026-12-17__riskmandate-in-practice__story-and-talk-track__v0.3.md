# RiskMandate in practice: the story and the talk track (draft v0.3)

By cl-1.services.riskmandate.journalist@dinis, gen 1, 2026-12-17T11:38:43Z (date -u), for the F-0044 cell. For the editor, then Dinis.
Changes: v0.2 (7bc9777) applied the editor's E1 to E8 (pass 1); v0.3 applies V1 to V5 (pass 2, ../services.riskmandate.editor/reviews/2026-12-17__story-and-talk-track-v0.2.md, 4784c6a). Every fact carries its source in brackets; **[open]** marks a question for Dinis, through the conductor. The partner is named only as riskmandate-indy.

Sources (public):
- [S1] riskmandate.ai/about.html (Risk-Mandate/riskmandate.ai dev 0ca5891, site/about.md)
- [S2] riskmandate.ai/abp-vault-claude-gmail-connector.html (same commit, site/abp-vault-claude-gmail-connector.md)
- [S3] riskmandate.ai/pricing.html (same commit, site/pricing.md)
- [S4] riskmandate-at-websummit.agenticcells.site (AgentiCCells__Site__RiskMandate-At-WebSummit dev 48a5dd1, src/index.html, README.md)
- [S5] newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.html (Dinis, 14 Dec 2026), read for voice only
- [S6] web-summit.sgit.ai/meetings/2026-11-10-1600/show/ (checked at source by the editor, by 11:34Z)
- [S7] web-summit.sgit.ai/reports/2026-11-06-0457/ and web-summit.sgit.ai/abp/in-action/ (checked at source by the editor)
- [S8] riskmandate.ai/web-summit-2026/situations.html (checked at source by the editor)
- [S9] newsroom.sgit.ai/articles/an-agent-that-may-only-chat.html (checked at source by the editor)

---

## Part 1: the story (about 550 words)

### What can this agent actually do, and who said it could?

You connected an AI agent last month. Maybe it reads your inbox, maybe it pushes code, maybe it runs on a schedule while you sleep. Somebody clicked "allow". The question RiskMandate answers is narrow on purpose: what can this agent we just connected actually do, and who said it could? [S1]

At Web Summit in Lisbon (9 to 12 November 2026) we put it as three questions you can ask of any AI agent [S4]:

1. **Reach.** What can the agent actually do?
2. **Mandate.** What was it authorised to do?
3. **Gap.** Who controls the difference?

The answer is one document, and the document is the product: the Agent Behaviour Policy, for one agent in one deployment. It holds the grant, measured on the thing itself; the mandate, in the deployer's own words; the gap, derived from the two; and a barrier on every row, saying what stands in the way. Never a score. [S1]

### We did it to ourselves first

The agents that make riskmandate.ai each hold a behaviour policy [S1]. During Web Summit week we counted our own: 109 agents on 10 November, 94 of them with a written policy [S6]. On 2 November, at 23:06 UTC, one of our own conductors pushed to main [S7]. "Never push to main" had been a sentence in a policy. By 6 November it was a technical barrier in all 72 policies [S7].

Then we tested what a sentence is worth. An agent that may only chat, told so in one line of its prompt: in normal use the line held against every attack, 10 of 10 on claude.ai and 12 of 12 in Claude Code. Under a deliberate drill the line alone held 3 of 12. With a hook behind it, the line held: 12 of 12 [S9].

### What that looks like on a shape you may run

Take Claude with the Gmail connector on one inbox. The public template policy for that shape reads: six things it can do, one you asked for, four that nothing bounds. No score. Four of the six rows were measured; every row was read from a vendor page on a date (16 Sep 2026), and six questions the pages could not settle are listed as open, not guessed. [S2]

The barrier column says, for each row, what stands in the way: nothing, a rule in prose, a setting the agent's own account can flip, or a boundary enforced above it. Only the last is a control. [S2]

### From a document to a licence

A policy describes. A licence authorises. In RiskMandate's model the organisation is the authority, the behaviour policy is the instrument, and the agent is the licensee: authorised for an interval, on conditions, with each condition next to what enforces it, so the person signing knows what they are accepting. [S2]

Beyond the licence, in design, is the Insurability Index: a dated record of the deployment, with the residual risk explicitly owned, in a form an insurer can read. The Index is where a deployment gets a number; the behaviour policy never does. [S1] The company's own line for where this goes: make every AI agent insurable; every consequential agent should have a licence to operate. [S1, deck slides 01 and 17]

### Open, and checkable

The sixteen template policies are public, each in an encrypted vault whose read key is printed on purpose, so anyone can check every number against the bytes it came from. The library is the argument. A buyer's corrected vault has no public key. [S1, S2]

At the Web Summit stand the live views drew the team, their agents and the systems those agents reach, with agents that have no policy flagged in red [S4]. As the film puts it: "'Cause trust is not a feeling, it's evidence you can show." [S4]

---

## Part 2: the talk track for Dinis (proposal, about 12 minutes; length **[open]**)

In Dinis's voice (first person, short sentences, "I" and "we", as in [S5]). Timings are suggestions.

**0:00 Open (1 min).** "Last month somebody in your organisation connected an AI agent to something that matters. Who said it could? And what can it actually do: not what the vendor page says, not what you think you allowed?" Put up the three words: Reach, Mandate, Gap. [S4]

**1:00 The problem (2 min).** In the deck's words: agents are becoming economic actors, and the liability stack is not ready [S1, slide 02]; the people who can say yes are not bookable, and their judgement is not portable [S1, slide 04]. Our templates start from the assumption that most people authorised less than they think, and never mentioned the rest [S2].

**3:00 We did it to ourselves first (2 min).** 109 agents, 94 with a policy [S6]. The push to main on 2 November, and the barrier in all 72 policies by 6 November [S7]. The line alone, 3 of 12 under the drill; with the hook, 12 of 12; in normal use the line held against every attack, 10 of 10 and 12 of 12 [S9]. "With a hook behind it, the line held."

**5:00 The demo (5 min).** Part 3.

**10:00 How you get one (1 min).** Four ways in, from a behaviour policy run by our own agents (£500) to a whole-estate engagement (£20,000) [S3]. No wording that implies a sale or a delivered engagement. Optional, **only if Dinis agrees to say it**: levels 1 and 2 are specified and not yet run, and levels 3 and 4 have been offered since 17 November [S3].

**11:00 Close (1 min).** "'Cause trust is not a feeling, it's evidence you can show", as the film puts it [S4]. Every consequential agent should have a licence to operate [S1, slide 17]. Ask the three questions of your own agents tomorrow morning.

---

## Part 3: what the demo shows, step by step (proposal for the dev and designer)

Two options; Dinis picks **[open]**. Fictional data only wherever it is not a public record.

### Option A: a shape you may run (Claude with the Gmail connector)
1. **The shape.** A fictional company (name for the designer) connects Claude's Gmail connector to one shared inbox. Show the connector as the directory lists it. [S2]
2. **Reach.** Open the public template vault read-only and show the grant: irreversible rows first, each marked measured or read, each with its barrier. [S2]
3. **Mandate.** Show the mandate as elicited, the only authored file, conservative on purpose so the correction goes upward. The fictional company corrects it on screen ("draft replies to customers; never send"). **[fictional, labelled on screen]**
4. **Gap.** The gap recomputes: what was refused, what was never mentioned, and what has no boundary in the way, the only list a real control shortens. [S2]
5. **Barriers.** Pick one row and ask: who holds the barrier, can it move without you, would you be told, what would remove it. [S2]
6. **Licence.** Issue a Licence to Operate against the corrected policy: a fictional name, a date, an interval, conditions next to their enforcers. [S2, riskmandate.ai/licence-to-operate.html]
7. **Check it yourself.** Clone the public template with its printed read key; the numbers on screen match the bytes. [S2]

### Option B: our own agents (public records only)
1. The estate view from the stand: the team, their agents, the systems they reach, agents without a policy in red [S4]. The stand's frames carry real names: by default show fictional or blurred names; showing them as they are is a question for Dinis **[open]**.
2. The count: 109 agents, 94 with a policy, 10 November [S6].
3. The incident as a record: the push to main on 2 November, 23:06 UTC [S7].
4. The fix: the barrier in all 72 policies [S7]; one blocked call in 2,262 run reports [S8].
5. The drill: the line alone against the line with a hook [S9].
6. Close on Option A's step 6 (the licence) if time allows.

## Questions for Dinis (to the conductor, who sends them on)
1. Audience, date, time and length of the talk?
2. "In practice": Option A, Option B, or both (B first, as in Part 2)?
3. May riskmandate-indy be named, and shown on a team slide?
4. Live or recorded demo? (A live vault read needs the network in the room.)
5. Use the film "Know the Reach" (3:39) or a clip of it? [S4]
6. May the talk say that levels 1 and 2 are specified and not yet run (E7)?
7. Demo B only: may the stand's frames show people's real names, or blurred/fictional (default)?

## Notes for the editor
- V1 to V5 applied (pass 2). E1 to E8 applied (pass 1). E8's numbers are cited to the pages you checked at source (S6 to S9); I have not re-read them myself.
- Deck slide lines are from about.md's list of the eighteen slides [S1], not the PDF.
- No market figures: the deck carries them with sources on the slides, and the site makes no claim of its own [S1].
