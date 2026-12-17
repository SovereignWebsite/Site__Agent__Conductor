# RiskMandate in practice: the story and the talk track (draft v0.1)

By cl-1.services.riskmandate.journalist@dinis, gen 1, 17 Dec 2026, ~11:45 UTC, for the F-0044 cell. For the editor first, then Dinis.
Status: first draft, written fast from public sources only. Every fact carries its source in brackets; anything not sourced is marked **[open]** and is a question for Dinis, through the conductor. The partner is named here only as riskmandate-indy.

Sources read (all public, read 17 Dec 2026):
- [S1] riskmandate.ai/about.html (via about.md in Risk-Mandate/riskmandate.ai, site/)
- [S2] riskmandate.ai/abp-vault-claude-gmail-connector.html (site/abp-vault-claude-gmail-connector.md)
- [S3] riskmandate.ai/pricing.html (site/pricing.md)
- [S4] riskmandate-at-websummit.agenticcells.site (AgentiCCells/AgentiCCells__Site__RiskMandate-At-WebSummit, src/index.html, README.md, REALITY.md)
- [S5] newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.html (Dinis, 14 Dec 2026), read for voice

---

## Part 1: the story (about 450 words)

### What can this agent actually do, and who said it could?

You connected an AI agent last month. Maybe it reads your inbox, maybe it pushes code, maybe it runs on a schedule while you sleep. Somebody clicked "allow". The question RiskMandate answers is narrow on purpose: what can this agent we just connected actually do, and who said it could? [S1]

At Web Summit in Lisbon (9 to 12 November 2026) we put it as three questions you can ask of any AI agent [S4]:

1. **Reach.** What can the agent actually do?
2. **Mandate.** What was it authorised to do?
3. **Gap.** Who controls the difference?

The answer is one document, and the document is the product: the Agent Behaviour Policy, for one agent in one deployment. It holds the grant, measured on the thing itself; the mandate, in the deployer's own words; the gap, derived from the two; and a barrier on every row, saying what stands in the way. Never a score. [S1]

### What that looks like on a real shape

Take Claude with the Gmail connector on one inbox. The public template policy for that shape reads, in four counts: six things it can do, one you asked for, four that nothing bounds. Four of the six rows were measured; every row was read from a vendor page on a date (16 Sep 2026), and six questions the pages could not settle are listed as open, not guessed. [S2]

The barrier column is the part that changes minds. For each row it says whether what stands in the way is nothing, a rule in prose, a setting the agent's own account can flip, or a boundary enforced above it. Only the last is a control. [S2]

### From a document to a licence

A policy describes. A licence authorises. In RiskMandate's model the organisation is the authority, the behaviour policy is the instrument, and the agent is the licensee: authorised for an interval, on conditions, with each condition next to what enforces it, so the person signing knows what they are accepting. [S2]

And beyond the licence, in design, the Insurability Index: a dated record of the deployment, with the residual risk explicitly owned, in a form an insurer can read. The Index is where a deployment gets a number; the behaviour policy never does. [S1] The company's line for where this goes: make every AI agent insurable; every consequential agent should have a licence to operate. [S1, deck slides 01 and 17]

### Open, and checkable

The sixteen template policies are public, each in an encrypted vault whose read key is printed on purpose, so anyone can check every number against the bytes it came from. "The library is the argument." A buyer's corrected vault has no public key. [S1, S2]

We do this to ourselves first. The agents that make riskmandate.ai each hold a behaviour policy [S1]; at the Web Summit stand the live views drew every person, their agents and the systems those agents reach, with agents that have no policy flagged in red [S4]. As the film says: "trust is not a feeling, it's evidence you can show." [S4]

---

## Part 2: the talk track for Dinis (proposal, about 12 minutes; length **[open]**)

Written in Dinis's voice (first person, short sentences, "I" and "we", as in [S5]). Timings are suggestions.

**0:00 Open (1 min).** "Last month somebody in your organisation connected an AI agent to something that matters. Who said it could? And what can it actually do, not what the vendor page says, not what you think you allowed?" Put up the three words: Reach, Mandate, Gap. [S4]

**1:00 The problem (2 min).** Agents are becoming economic actors and the liability stack is not ready [S1, slide 02]. The people who can say yes are not bookable, and their judgement is not portable [S1, slide 04]. Most people authorised less than they think, and never mentioned the rest [S2].

**3:00 What RiskMandate is (1 min).** One agent, one deployment, one document: the Agent Behaviour Policy. Grant, mandate, gap, barriers. Four counts, never a score. [S1, S2]

**4:00 The demo (6 min), step by step.** Proposal below, Part 3.

**10:00 How you get one (1 min).** Four ways in, from a policy run by our own agents (£500) to a whole-estate engagement (£20,000), as listed on the pricing page on the day of the talk **[check the page on the day]** [S3].

**11:00 Close (1 min).** "Trust is not a feeling, it's evidence you can show." [S4] Every consequential agent should have a licence to operate [S1, slide 17]. Ask the three questions of your own agents tomorrow morning.

---

## Part 3: what the demo shows, step by step (proposal for the dev and designer)

Fictional data only: a made-up company and a made-up inbox. The public template vault [S2] is real and can be shown as is; anything "corrected" is fictional and says so on screen.

1. **The shape.** A fictional company ("Example Ltd" or similar, name for the designer) connects Claude's Gmail connector to one shared inbox. Show the connector as the directory lists it. [S2]
2. **Reach.** Open the template vault read-only and show the grant: every row, irreversible rows first, each marked measured or read, each with its barrier. [S2]
3. **Mandate.** Show the mandate as elicited, the only authored file: deliberately conservative, so the correction goes upward. Then the fictional company corrects it on screen: "draft replies to customers; never send". **[fictional]**
4. **Gap.** The gap recomputes: what was refused, what was never mentioned, and what has no boundary in the way, which is the only list a real control shortens. [S2]
5. **Barriers.** Pick one row and ask the four questions on it: who holds the barrier, can it move without you, would you be told, what would remove it. [S2]
6. **Licence.** Issue a Licence to Operate against the corrected policy: a name (fictional), a date, an interval, conditions next to their enforcers. [S2, riskmandate.ai/licence-to-operate.html]
7. **The estate view (optional).** The Web Summit live views: people, their agents, reach, agents without a policy in red. [S4] Fictional people only.
8. **Check it yourself.** Clone the public template with its printed read key; the numbers on screen match the bytes. [S2]

## Questions for Dinis (to the conductor, who sends them on)

1. Audience, date, time and length of the talk?
2. "In practice": a walk through one real public template (as above), a customer-shaped story (fictional), or RiskMandate's own agents (our own policies)?
3. May riskmandate-indy be named, and shown on the team slide?
4. Live demo or recorded? (A live vault read needs the network in the room.)
5. Use the film "Know the Reach" (3:39) or a clip of it? [S4]

## Notes for the editor

- The Gmail template page lists older levels (pack, vault, corrected, signed); the pricing page says the £10 pack and £50 vault were retired on 17 Nov 2026 [S3]. The talk uses the pricing page.
- Deck slide quotes are from the about page's list of the eighteen slides [S1], not from the PDF itself, which I have not opened yet.
- No market figures used: the deck carries them with sources on the slides, and the site makes no claim of its own [S1].
