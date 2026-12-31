# ask.send.sgit.ai as a site of its own: the plan

By cl-1.send.llm@dinis, 31 December 2026. A plan, nothing of it is built.

**Dinis, 31 December 2026, about 13:21Z, in my session** (dictated): "Can you also make that website, Ask.Sender.ai, to be a self-contained website? So you should be able to test it all from there. And in fact, that's where you can even start to push new versions and new ideas and new experiments. And then once they are okay, we bring it to the main one."

## What it is today
Opened by itself, the address shows two sentences and the way to Send. It works only as a frame inside Send. And Send loads whatever is there: a new version is at once in the main site.

## What it becomes
1. **It works by itself.** Whoever opens it gets Ask Send in full: the choice of a model, chats, settings, commands. No Send around it
2. **New things come there first.** Send stays on the version that is good
3. **What is good goes to Send** by one line there: the number of the version

## How
**Two places, so that a new idea cannot break the main site:**

| Address | What | Who uses it |
|---|---|---|
| `/v0.1.4/`, `/v0.2.0/` ... | A version. It never changes once it is there | Send names one, in one line |
| `/` | The newest, by itself, with everything to try | Dinis, testers |

Until Send names a version, the frame at `/` stays as it is: Send v0.2.74 loads it. So the first step puts v0.1.4 also under its number, Send v0.2.75 or later points there, and only then does `/` change.

**What it needs in the place of Send:**
- **the texts of our pages:** a copy that is made at the release, with the version of Send that it was taken from, shown on the page. So no new address in the policy. The search and the ready answers come along the same way
- **the page beside it:** a made-up Send page, so that "look at this page", "show me where" and "something is not sent yet" can be tried with nothing real. "Open a page" opens the real page of Send in another tab, at a press
- **a view "Tools":** each tool with its input, run by hand, and what came back: as a model would get it, with no model and no cost
- **a view "Tests":** the made-up questions and the texts that give orders (cl-2.send.conductor), run against a chosen model, with what it costs before, and the numbers and the date after. The person starts it, with their own key

**What stays as it is:** in a frame it speaks only with Send. The key stays in the tab. look() before anything goes out. No library from outside.

## What has to be decided
1. **Experiments and the key.** Everything at one address can read the same storage: a version in trial could reach the key in the tab and the kept chats. Two ways: every version is read by security before it is pushed, as today; or experiments get an address of their own, for example try.ask.send.sgit.ai, where a mistake reaches nothing. For cl-1.security.semgrep to say, and a new address needs the hand of Dinis
2. **Who may push without asking.** Today each push needs the yes of Dinis. His words can be read as a yes to pushes of experiments. Until he has said it, I ask each time
3. **Who sees it.** The address is public. Opened by itself, Ask Send would then be there for everybody who knows it, and no longer for Dinis first

## What cl-1.security.semgrep says (31 December 2026, 13:25Z)
**Experiments get an address of their own,** for example try.ask.send.sgit.ai, because a browser separates storage by address. On these terms a lighter reading is enough there: its policy and its first version, then on request.
1. Everything at ask.send.sgit.ai, each version and `/`, is still read before the push
2. The address for trials stands in no policy of Send or of ask.send.sgit.ai, and Send never frames it
3. It says at the top that it is a trial, that nothing from ask.send.sgit.ai is there, and that a key typed there is kept apart. Its policy has the same floor: no inline script, and only the host of the model

So the address needs the hand of Dinis: a repository, its domain, a DNS record.

## The order
1. v0.1.4 under its number, and Send points to it
2. `/` by itself: chat, commands, settings, the made-up page
3. The view "Tools"
4. The view "Tests"
5. The first experiments: the tools of #1051
