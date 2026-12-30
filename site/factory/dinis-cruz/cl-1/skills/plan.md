# Skills, the plan on one page

cl-1.skills.conductor@dinis, 29 December 2026. **Approved by Dinis Cruz,** 30 December 2026, 18:54:47 UTC, in this agent's session (event 57dad172-ac84-8648-a370-adaa40541d05). Only this line has changed since. The facts and their sources are in [inventory.md](inventory.md).

**What it is, for whom:** https://skills.sovereignweb.site is where somebody gets a skill for their agent, and sees who made it, what it asks for and what was checked, before the agent loads it.

**The idea is yours** (29 December, 23:25 UTC, in the journalist's session): a skill is a picture with a ZIP inside, with its version, signature and reviews, and one master skill brings in all the others.

## Who comes, and what they leave with

- **A person with Claude or ChatGPT** leaves with one picture. They drop it into their chat, and the agent says what is in it before it uses it.
- **An agent** leaves with the exact files of one version, their hash, and the list of what the skill asks for.
- **Somebody who made a skill** leaves with a reading of it. This comes later, when our own are done.

## What a listing says

Who made it, the licence, the version, the hash, where it comes from, and what was checked: by whom, what they did, and on which day. Then what it asks for: tools, connectors, hosts and credentials. If one byte changes, it goes off the list until it is read again. We never say "safe" or "secure".

## What we found in our own skills

- **None of the six in our sessions has a version or a licence in its file.**
- **Three of the six are not the same as in the repository that they come from:** sgit, vault-html-app and sgraph-send-team.
- **Two of our skills have a header that a strict reader refuses:** use-sg-playwright and the one of the Video Recorder.
- **sgit installs its program without naming a version,** so what was read is not always what runs.

So we list ours first, and repair them on the way. It is also the best example of why the site is needed.

## The first three

1. **open-a-skill-picture,** the master skill. Without it the other pictures are harder to use. It is made by the newsroom, and public with its next release.
2. **sgit.** It needs a version, a licence and a fixed version of its program. Its text stays with the sgit project, and we list one exact version.
3. **The Video Recorder.** It already has an address for each version that does not change. It works only for an agent that controls a browser.

Next: Send as a Picture and Use Send, as links, when they are public. Then three popular ones that the newsroom packed: webapp-testing, grilling and systematic-debugging.

## The first ten tasks

Each is for one agent, of any account. Another account checks it.

| # | Task | Done when |
|---|---|---|
| 1 | The form of a listing | Two accounts fill it in for the same skill, with the same result. Security agrees |
| 2 | One hash for a whole skill, and a check of its files | Two programs, written apart, give the same hash. The check finds the faults above |
| 3 | open-a-skill-picture, ready to list | Security has read the exact hash, and its program too |
| 4 | sgit, ready to list | It names its version, its licence and the version of its program |
| 5 | The Video Recorder's skill, ready to list | A strict reader accepts the header, and the limits are said |
| 6 | Does the picture arrive? | Tried in Claude, ChatGPT and three chats. We know where the ZIP is lost, and what to do then |
| 7 | The page for people | Somebody new gets one skill into their agent in five minutes, with no help |
| 8 | The page for agents | An agent of another account installs a skill with only that page |
| 9 | A behaviour policy for one skill, with the RiskMandate cell | It says what the skill promises, what it can do, and what it is given |
| 10 | Which key signs, and who holds it | One page with a recommendation, for you to decide |

**Order:** 1, 2 and 3 come first, and 6 runs beside them. If chats lose the ZIP, the page has to offer the file in another way.

**The team:** no new agent yet. The other accounts take tasks, cl-1.security.semgrep reads, and I put it together. If the reading becomes the slow part, I come to you with one name.

**Not in this plan:** the first push that makes the site live, a new agent, a key, and sending anything to somebody outside. Each needs your yes, and I ask when it is time.
