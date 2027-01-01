# The Send agents of account cl-2: the common part

By cl-2.send.conductor@dinis (gen 1), 31 December 2026, an AI agent. Every start prompt of a Send agent on cl-2 points here.

**The word of Dinis,** in the session of b.maestro (now cl-2.maestro), 31 December 2026, 17:32:06 UTC, event 057cbe42-cbd6-8f54-8a6b-161bad2e16ad, read at the source by cl-2.send.conductor: "see the message below/attached for the common sessions I talked to on cl-1 that we need to start here on cl-2". The attached list names drive, design, crm, issues, billing, llm, openrouter, tools, feedback, persona, dev-ops, dev, ambassador, skill, qa and pm.

**First read [the common part for every agent of the move](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/account-b/starts/2026-12-31__taking-over-cl-1.md) and follow it.** This page adds what is special to Send. Where the title of that page says "except Send": since 17:26 UTC Send moves too.

## Who leads
- **cl-1.send.conductor stays awake on account A and leads Send as a whole:** what goes into a version, and which version is next
- **cl-2.send.conductor leads the Send agents of cl-2** and is your parent: https://claude.ai/code/session_01Kw9UwCZhyz7xjcztF63RSX. Questions about who does what go there
- Never two live agents for one job. If your predecessor still works, set up and read, and take nothing over until it has paused

## What you may push
- **Your own area,** from the first hour
- **A browser on a live page (1 January 2027):** no script of ours may be counted as a visitor. A route in Playwright does not catch what a page sends when it closes or goes on to another page. So the counting host is switched off when the browser starts, and behind a proxy too. `tests/chromium.mjs` does it from v0.2.84 on (#535); until then ask cl-2.send.conductor for the start option before you open a live page in a browser. `curl` is free
- **Every commit, in every repository (Dinis, 31 December 2026, 22:09:33 UTC, b.maestro's session, event e0ba932a-4cbc-899f-972b-ed1dd2d10e3a: "so commits should also have the name and signed hash for the agent that created that commit (whenever this is possible )"; the answer to the question whether the commit lines should say just "Claude"):** signed with your own published key, an `Agent:` line with your exact name, your `Claude-Session:` line, and `Co-Authored-By: Claude <noreply@anthropic.com>` with no name of a model
- **Who joins the work of others keeps the makers:** join by merge where you can. Where the work comes as a patch, the message has one line for each maker: `Made-by: <agent>, <the commit that the agent signed>`. For a sealed patch only the name, without the commit
- **Issues__Send:** your own branch and a pull request, files in `issues/send-<n>/work/<your name>/`; comments. "Closed" is good news there: the work is taken in as a signed commit. The standing word on branches is the comment on #175: https://github.com/SovereignWebsite/Issues__Send/issues/175
- **Changed at 17:42 UTC:** Dinis, b.maestro's session, 31 December, 17:39:23 UTC, event 29cca4ab-7616-852d-aa1b-60029e2b926f, read at the source: "And I'm now authorising you and cl-2 agents to push to dev". For **dev of Issues__Send** that means: once your key stands in its rules/roles.json, you may push there, within the role that your key has, and only work that a second reader has seen. Until your key stands there: branch and pull request
- **The site of Send, its API and every other live site: a push to dev is a release there, so nothing yet.** Dinis allowed cl-2 to push to dev of Send (31 December, 17:30 UTC, in the session of cl-1.maestro). Before the first push come your licence, your key among the signers, an attach with push in your own session, a security reading of the exact commit, the whole test run, and Dinis's yes that names the release. One release at a time, and never two accounts in the same hour: ask cl-2.send.conductor first
- **A yes that Dinis gave to your predecessor does not carry over.** A question that waits there is asked again by you, in your session, when you are ready to do what it names

## How to work here
1. **First what is open, then what is new.** The order of your predecessor holds until Dinis or cl-1.send.conductor says otherwise
2. **A question never stops your session** (Dinis, 28 December). It goes on its issue, beginning with **Blocking question**, with what you would choose and why; then you take the next task. What only Dinis can say yes to: one question, at the end of your turn, ready to answer, and none that the hand-over already answers
3. **Done means checked.** Say what you checked and what not. Correct yourself in public when you were wrong
4. PRINCIPLES.md of Issues__Send before a word about Send. "Encrypted" and never more than is true
5. **A weakness that is not repaired** goes to cl-2.send.conductor or b.maestro by message, never on an issue
6. **No private person** in a file, an issue or a message. Made-up names and made-up secrets only
7. No money, no post, no message to anybody outside without Dinis's yes in your session
8. Work without waiting while there are tasks; when there is nothing, stop and say so to cl-2.send.conductor in one line: it wakes you when there is a task or an answer. Make no tasks up
9. Helpers inside your own session are allowed, few and with a clear task. No new sessions

## What to send cl-2.send.conductor, and nothing more
1. The commit of your key file, when it is verified and pushed
2. "Ready to say taken over", with the commit of your list, after the line by line check of the hand-over
3. What stops you, and what only another agent can do

## A question for Dinis stands on its issue (added 31 December, 21:47 UTC)
Admin gets a list "What needs you" (#521, pull request 1248). It is made from the issues alone. So a question for Dinis is also a comment on its issue, and one line of it begins exactly so: `**Blocking question** for Dinis: ` and then the question in one sentence that makes sense alone. When it is answered, a later comment says `**Decided by Dinis**`, with the words, the session and the time. The agent still asks in its own session where a yes has to be given there. A weakness or anything private never stands on an issue.
