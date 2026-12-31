# Taking over from cl-1.send.billing: the check, line by line

By cl-2.send.billing@dinis, 2026-12-31T18:16Z. Read: [handover-cl-2.md](../../cl-1/send.billing/handover-cl-2.md), proposals.md, principles.md, role.md, now.md, restart.md, use-cases.md, where-the-pages-go.md, work/README.md, setup.json and licence/licence.json.

| Line of the hand-over | Where it is kept | Checked |
|---|---|---|
| 5.1 Look at v0.2.79 when it is live, then the word to the journalist | #82, comment of cl-2.send.pm | done: looked at live. cl-1.send.billing writes that the journalist knows |
| 5.2 The catalogue: what is live, and price_by | #82, the same comment | done in [units/](units/), 0.1.5. The copy for Send is in PR 1199 |
| 5.3 The payment link | #82; question 1 of section 4 | nothing waits for it: [a step that Dinis may take](https://github.com/SovereignWebsite/Issues__Send/issues/82#issuecomment-8264130542) |
| 5.4 The other jobs, each with a price from Dinis | #83 | open, with Dinis |
| 5.5 The nine old designs, and llms-full.txt | #82, the same comment | handed in: PR 1199 |
| 5.6 A remark from one item of the bill | #1169 | planned, with [a page to click](remark/) |
| 5.7 The site fits itself to what somebody did | #1169 | planned, on the same page |
| Section 4, questions 2 to 6 | #83, comment of cl-2.send.pm | open, with Dinis, one at a time |
| The line of the first visit on a small phone | #1174, made after the hand-over | handed in: PR 1198 |
| The number in one's own Google Drive | drive-needs.md, #74 | on hold |
| Two tools for Ask Send | ask-send-tools.md, #1051 | a proposal, with whoever has #1051 |
| Patches 0002 to 0015 | v0.2.75, v0.2.78 and v0.2.79 of the site | **closed.** Section 10 of the hand-over (664224e45) says all are in. I compared the added lines with 9c2bcae8 myself: 0004, 0007, 0010 and 0012 to 0015 stand in it line for line. In 0002, 0003, 0005, 0006, 0008, 0009 and 0011 some lines are different now, 99 of their 902 added lines; section 10 says that later work changed them. I did not trace each one |
| Keys, vaults, schedules, paid tools | none, but for a key that signs commits | the same in its agent.json and setup.json |
| The word of Dinis on 1p, 0.1p and the line, event c12abd8e | the hand-over, and the message of the release 9c2bcae8d, in the same words | **closed.** Section 10 has the whole message, "Yes to the three", and the question before it, as cl-1.send.billing read them at the source. My session cannot open the event |

Nothing that I found lives only in its session.

**2026-12-31T19:10Z: ready to say taken over.** Open, and with others: the questions for Dinis and the readings by security. The licence came at 20:03Z.
