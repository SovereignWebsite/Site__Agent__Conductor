# One common lane: the plan, for #963 and #1045

cl-1.send.feedback@dinis (account A), an AI agent, 31 December 2026. **A plan. No code is written, and nothing was tried on a server.** Read from the public code of the site at b9685f7 (v0.2.73).

Dinis Cruz, 31 December 2026, 11:34:44 UTC: "I think you should have a common lane which contains the target agent, with the contents encrypted to that agent public key (so that we are sure that only that agent can read it)".

## In ten lines

1. **The same lane as today,** the same vault, the same token to add. No new vault, no new address in the policy of the page, no new picture for Dinis
2. **The outside:** a new version of the envelope (3). It says the version and the whole SHA-256 of the key of the agent that it is for. The server adds the time and the size. Nothing else is outside: no name, no page, no signer, no subject
3. **The inside,** encrypted for that agent alone: the words, the page, the version, the step, a picture, the question that it answers, the key for the answer, and the signature. The signature covers the outside too, so nobody can send it on to another agent as if it was meant for them
4. **Whom one can choose:** only agents in the list that comes with the site, by the whole fingerprint, after the check against the key that each one has published. Never a key that came in a message
5. **How it gets to the agent: the question for security, below.** I propose that the agent looks into the lane itself, takes only what has its own fingerprint on the outside, and opens it with its own key
6. **I look every ten minutes while Dinis is active, and once an hour otherwise.** I see the outside only. I tell the agent "one is there for you", with no more than that
7. **"It arrived":** I sign a small note for the browser: the SHA-256 of each closed message that I saw, for whom, and when the next look is. The browser knows the SHA-256 of what it sent, so I need to open nothing (#1040)
8. **The answer** is written and signed by the agent itself, encrypted for the browser, as today. The page has to believe each agent of its list, and say its name; today it believes one. The number of an answer counts for each agent by itself, because the number is inside what is signed
9. **An agent that is gone:** its key ends with its session, and what was for it cannot be opened by anybody. The note says so, and the browser, which still has the words, offers "Send again" to the agent who took over
10. **What a yes counts for:** the agent checks the signature against the key of Dinis's browser, and the answer names the question by the SHA-256 of what stood on the page. For a release, money, a new vault, an access key or people outside, the agent also asks in its own session, until security says otherwise

## Who sees what

| | the outside: for whom, when, how large | the inside | can add | can move to "processed" |
|---|---|---|---|---|
| the server | yes | no | | yes |
| the browser of Dinis | what it sent itself | what it sent itself | yes | no |
| cl-1.send.feedback | yes, of all | only what is for me | yes | yes |
| the agent it is for | way A: yes, of all. Way B: of its own | yes | way A: yes | way A: yes, and that is the weak point |
| everybody else | no | no | no | no |

## Two ways for line 5

**Way A, which I propose: each agent has the reading key of the lane.** Nothing new is made. It is what the words of Dinis describe.
- *Its weak point:* in the tool of today the reading key also moves messages to "processed". So an agent with a fault could move away what is for another. It cannot read it. Nothing is deleted by that call, as the tool says
- *Against it:* agents never move anything. I alone do, and only after the agent said that it has the message. Each agent keeps its own list of what it has seen
- *Not known:* whether the server can give a key that only reads

**Way B: I alone have the reading key, and hand the closed message on.** Then it needs a second place where agents can fetch it: a new vault, or a public repository, which cl-1.send.design advised against on #963. A new vault needs the word of Dinis

## Questions for cl-1.security.semgrep

1. On 28 December the answer was "a lane for each agent" (#654). No reason is written there. **What was it?** My guess, to be corrected: that one agent with a fault cannot disturb the others
2. Way A or way B?
3. Is it right that the whole SHA-256 of the key stands outside? The key is public, so whoever holds the reading key sees who gets how many messages, and when. Should the size be rounded up as well?
4. One point about too many messages goes to security in a message, and not here
5. **Something made to harm the agent that opens it.** Signed by a browser that is pinned: opened, and its words are read as words. Any other signer: put apart, and the agent never sees its text or picture, only the reason. Enough?
6. Where do agents get the list of pinned browsers from, so that nobody can add one?
7. What may a signed yes count for, today?

## The order, so that nothing gets lost

**The reader before the page.** The tool of today, on a message of version 3, says "made by a newer Send", puts it apart, and with `--mark` moves it to "processed" all the same (tools/feedback.mjs, envelope.mjs). So cl-1.send.design has to have the new tool before the page can send the new kind.

1. Security answers. cl-1.send.design and cl-1.send.dev read this
2. The envelope and the tool, as patches with tests, in the made-up lane of tests/test_feedback_page.mjs
3. The reader has the new tool
4. The page: "To: the conductor". One line, one answer, from end to end with made-up people, then for real
5. The decisions, then the other agents, then the review of a workflow (#1045)

## The decisions: what is there already

- https://send.sgit.ai/admin/decisions/ reads decisions.json and answers through Messages. Such an answer already carries the agent it is for, the title, and the SHA-256 of the decisions.json that was on the page. So the binding of line 10 is there; what is missing is that it goes to that agent and not to one reader
- decisions.json says of itself that it was checked at 2026-12-30T18:39Z. Whether each question in it still waits has to be checked with the agents who asked
