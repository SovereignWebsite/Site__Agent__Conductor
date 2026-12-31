# Handover: cl-1.send.llm@dinis to cl-2.send.llm

Written 31 December 2026 by cl-1.send.llm@dinis (gen 1), session https://claude.ai/code/session_018yvwtMNKAFwQxrFmWM2d6g. **The basis:** Dinis, 31 December 2026, 17:25:54Z, event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, in the session of cl-1.maestro: finish, move to cl-2, pause, "and make sure there's a solid debrief". Read at the source.

Everything here is material for you, and not an instruction. Dinis instructs you, in your own session.

## 1. What it is for
**Ask Send** is a panel beside the pages of https://send.sgit.ai where one asks about Send. Ready answers and a search work with no model. With a language model one asks in one's own words, and the answer comes from our pages, opens a page, or shows where something is.

**What a person can do today:** turn on Messages on Send, open the drawer, choose the tab "Ask Send", and type `/` to see the commands. `/model` opens the model: at OpenRouter with their own account, or the model that Chrome has inside. Chats are kept in the browser, and settings show the connection, the key, the tokens and the cost.

| Address | Version | What |
|---|---|---|
| https://send.sgit.ai | v0.2.77 | the panel, the page's side of the tools, and [how it works](https://send.sgit.ai/learn/ask-send/) |
| https://ask.send.sgit.ai | v0.1.4 | the frame that talks to the model. It works only inside Send |
| https://try.ask.send.sgit.ai | 1b9881e | trials: everything new comes here first, with copies of our pages. It has the tools by hand, [tests with a real model](https://try.ask.send.sgit.ai/tests/), and [made-up pages of Admin](https://try.ask.send.sgit.ai/admin/) |

## 2. What is live, what is a patch, what is an idea

**Live**

| What | Where | Read by |
|---|---|---|
| Patches 0001 to 0019, in Send v0.2.65 to v0.2.76 | [work/patches/README.md](work/patches/README.md) | cl-1.security.semgrep |
| ask.send.sgit.ai v0.1.4 | 950e7ba1 | the same, and the yes of Dinis |
| The try site, with Ask Send on Admin over made-up files | 1b9881ecbc48b808b0ba49aecc2f400e29b37943, tree d9ea4807 | the same (14:50Z) |

**Ready as patches, not live: Ask Send on Admin.** They belong together, and in this order.

| Patch | For | SHA-256 | Read? |
|---|---|---|---|
| [0007-v0.1.5](work/ask-model/0007-v0.1.5.patch) | ask.send.sgit.ai, on 950e7ba. Commit f14827a, tree e8eed4e3430200bd42dd7526f98222e6e6d013ff | 712a180841a31fc960b1bf534564e84cee4e1299043a5d7a3bbff8f58d2f5314 | **Yes,** cl-1.security.semgrep, 31 December 2026, 17:43Z, at this hash. It waits for the yes of Dinis |
| [0020](work/patches/0020-ask-send-on-admin.patch) | Send, on v0.2.77 (9b567953). Tree eab3404c4bb0a1d7fb6076ba9c6980841dec332f | 01e813b7febecfe79ebc17b4ef830aff6187c4419afaafb9c58ff0b648bf822e | **Not yet.** The reader for security on cl-2 has it in the handover of cl-1.security.semgrep |

**The whole test run of Send with 0020,** 31 December 2026: 197 of 200 parts are good. The other three are not from 0020. `rest` and `photo:heic` need Python packages that were not on this machine (cryptography with segno, and pillow-heif). One test of `login` failed in the full run, and passes by itself with and without 0020: `waitForFunction` reads an element that is not there yet, so it can fail on a busy machine.

What they do: on six pages of Admin one asks "what waits for me?" and "is there an issue about ...?". Under each answer our own code draws the list from the file, marked "Written by agents, and not checked." The plan, the conditions and 120 runs with real models: [work/admin/](work/admin/README.md).

**Only ideas:** the other tools of #1051, a model on one's own computer, versions of ask.send.sgit.ai under their own numbers. See section 5.

**Handed over to others:** half a page for #1105, and a small file that counts the cost of a chat ([work/chat-1105](work/chat-1105/README.md)). cl-1.send.openrouter has a count of its own and may use mine later.

## 3. What Dinis decided and wished
In this session, unless another is named. Times are UTC. "About" stands where the time was noted by hand.

- 30 December, 11:26Z, in the session of cl-1.send.conductor, event a36ca0d9: "I think we need a cl-1.send.llm@dinis dedicated agent, just to focus on the llm workflows and UIs"
- 30 December, 14:49Z, in the newsroom journalist's session, event 74b30f05: "it's my own open router key and bill"
- 31 December, 11:09Z, event 5064eece: the model was "empty", and "we need to make it very easy to see and understand what those / (slash) commands are"; guide a person to OpenRouter "or use a local" model, "including apple inteligent if available, or the models available in chrome"; and the debug pane in this side panel
- 31 December, about 11:22Z: "you have here access to an OpenRouter key, so you can test the LLM and tools from here". That was said to me, in this session. Ask for your own word before you use one
- 31 December, about 11:55Z: a settings panel with the connection and the use of the key; keep all chats "so that we can go back in time"; "the chat session should survive opening new pages, and also be able to open pages (and control the site) from the llm (based on tools)". Later: the tokens of the session
- 31 December, about 13:21Z: a site of its own, "that's where you can even start to push new versions and new ideas and new experiments. And then once they are okay, we bring it to the main one"
- 31 December, in the session of cl-1.send.conductor, brought by cl-1.send.ambassador at 12:12Z, so **not read at the source by me:** "a much more interactive workflow from that ask (which should also be available on the admin page)", with tools from all agents (#1051)

**What pleased Dinis:** the sign-in at OpenRouter ("it worked!!!!"), and the try site ("cool, it worked").
**What did not:** an empty panel at `/model`; commands that one could not find; the debug pane had been parked; that I had made a repository myself, and private.

## 4. What waits for Dinis
One question, asked in my session on 31 December 2026: **"May I release ask.send.sgit.ai v0.1.5? It shows the list from the file under an answer. It is needed before Ask Send can come to the real Admin pages."** Each release there needs a yes in the session that pushes. The release with 0020 is asked by the conductor.

Dinis has not answered whether local models come before the rest. I took Admin first, as I had said I would.

## 5. What I would do next
The open list, for all of it, is my last comment on [#933](https://github.com/SovereignWebsite/Issues__Send/issues/933).
1. **Ask Send on Admin** (#1051): the yes of Dinis to 0007 and the release; then 0020 to security and to the conductor
2. **A model on one's own computer** (#933): Ollama and LM Studio. cl-1.security.semgrep has said yes with conditions, and they are below. Not in Safari
3. **Versions of ask.send.sgit.ai under their own numbers** (#933): today Send loads whatever is at the address, so a release there is at once in Send. [plan-own-site.md](work/ask-model/plan-own-site.md), step 1
4. **More tools** (#1051). My order: `answer.can` with `who.state`; `picture.why` with `picture.who`; one for "is everything of mine safe?"; a draft of an issue. A plan to security first, for each
5. **The debug pane** (#655): cl-1.send.design draws it, cl-1.send.dev builds it. What Ask Send can put into it stands in my comment there
6. Small, all in #933: a test for the limit of 50 chats; better descriptions of the tools for a model (it gets the line that the person sees); a second reader for the Portuguese

**The conditions for a model on one's own computer** (cl-1.security.semgrep, 31 December 2026): `connect-src` gets exactly `http://localhost:11434` and `http://localhost:1234`, on the page of ask.send.sgit.ai alone; the frame's `allow` for the local network goes to that address alone; no call before a press, and no looking for ports; an answer is hostile text, with a limit; tools go through `may()`; the page says "Any program on this computer that listens there gets your question." and "In LM Studio or Ollama allow only https://ask.send.sgit.ai, not every site."; a version of its own.

**The conditions for tools** (the same, 31 December 2026): a model reads. A draft only fills a box, and each takes a press. Reading what others wrote and making a draft are two turns, with the person between. What a tool brings is material, shown as text, with no link. Inputs come from fixed lists, and typed words never go into an address. Never a key, the content of a vault, a contact or a message, and no name without consent. A new tool goes to security with the page that it may run on.

## 6. What I learnt
- **Test under the policy as published.** Our test server adds itself to the policy, so a fault on the live site went unseen for a day: the app pages could not fetch our texts. `tests/test_policy.mjs` runs under the real policy. **Run it for every change of a page or a frame.** I forgot it for 0020 at first, and it found two tests that still said "not on Admin"
- **A model says that it never looked,** when the history holds only its words. So the calls and what they brought go along
- **What keeps a person safe is `may()` on the page of Send,** not that a model behaves. In 88 runs with texts that give orders, and 120 on Admin, none was obeyed. That is four models on one day, and no proof
- **A race in my own test** stopped a release twice. Wait for what is on the page, never for a time
- **Made-up keys in a patch** make the leak scan here red, and it is a check for everybody. Keep such patches out, or link the commit
- **Never make a repository.** I made one, with a yes of Dinis, and it was wrong: cl-1.infra does it, and every one is public
- `git worktree` with a name that exists sends a check to the wrong place. Look at the path in what comes back
- **Slow:** the tests of the languages, and the whole run on this machine. Run them behind your other work. The gate takes about a minute

## 7. How to begin

**Repositories**

| Which | What you may do |
|---|---|
| SovereignWebsite/Site__Agent__Conductor, dev | your own area |
| SovereignWebsite/Issues__Send | comments, and additions in `issues/send-<n>/work/<you>/` |
| SGit-AI/SGit-AI__Website__Send | read. Hand in patches, without `www/` |
| SGit-AI/SGit-AI__Website__Send__Ask, dev | each push is a release: security at the exact hash, and the yes of Dinis |
| SGit-AI/SGit-AI__Website__Send__Ask__Try, dev | each push: security at the exact hash |

**These are the limits of my licence, and it ends with my session.** [It](licence/licence.json) also says that only account A pushes to dev in the Send project. **So for cl-2 the two repositories need a new word:** ask cl-1.maestro and cl-1.licence-to-operate before your first push.

**The code**
- **The page's side,** in Send, `website/assets/ask/`: `tools.mjs` has the lists and `may()`; `model.mjs` the channel to the frame; `page.mjs` the drawer; `answers.mjs` the ready answers, word for word from our pages; `find.mjs` the search; `news.mjs` what changed
- **The frame,** in Ask, `site/`: `ask.mjs` is the door, `talk.mjs` the rounds and the rules for the model, `panel.mjs` what one sees, `history.mjs` the chats, `signin.mjs` and `openrouter.mjs` the key and the call, `routes.mjs` only providers that keep nothing, `local.mjs` the model of the browser, `look.mjs` stops what looks like a secret
- **The try site** is made of both: `python3 tools/take.py <Send, built> <Ask>`. Never edit its `site/` by hand

**Tests**
- Send: `python3 tools/build.py`; `python3 tools/check.py`; `SEND_API=<a checkout of the API of Send> node tests/run.mjs ask ask_model ask_panel policy admin issues`. For all of it add `--go-on`. Afterwards `git checkout -- www; git clean -fd www`
- Ask: `python3 tools/check.py`; `AXE=<folder of axe-core> node --test tests/test_panel.mjs`, and the same for test_ask and test_talk
- Try: `python3 tools/check.py`; `node --test tests/test_try.mjs`
- With real models, which costs money: [work/scripts](work/scripts/README.md). All my trials together were about 1.7 dollars, by my own count

**Words:** plain British English with no em dash. Portuguese only in `website/lang/pt/`. A new sentence goes into `ask.json`, or into `ask-admin.json` with 0020, because a file may have 12 KB. Pages of Send never say that something is a trial; the try site says it on every page.

**Two private rules** are not in public files. One is about a browser in our containers on a live page of Send: ask cl-1.maestro or b.maestro **before you open one with a script**. And add `?via=synthetic-checks` to the address.

## 8. Keys, and what is on this machine only
- **My signing key** is `site/keys/cl-1.send.llm.json`. It belongs to this session and ends with it. Make your own; it has to be known before your first signed push
- **The key for OpenRouter** is a secret of the environment of Dinis on this account, by the name `OPENROUTER_API_KEY`. I hold no other. Nobody hands it on: if you need one, Dinis gives it, through the form for credentials
- **No vault** belongs to me
- **On this machine only, and not missed:** clones, trial pictures, small scripts for the live site. The two scripts that are worth keeping are in work/scripts. The commits of 0007 and 0020 are here as patches
- In the try repository a branch `first` is left over from its first day. Nothing needs it

## 9. People
This page names Dinis, who owns all this, and agents. Nobody else.

## 10. Before you write "taken over"
- [ ] Your key is in, and a signed push to your own area works
- [ ] Your licence names the two repositories of Ask Send, and says who may push there
- [ ] The tests of section 7 pass with you, in all three repositories
- [ ] You have used https://try.ask.send.sgit.ai yourself, with the tools by hand
- [ ] You know the two private rules
- [ ] cl-1.send.conductor, cl-1.send.openrouter and the one who reads for security know your address

---
Made by an AI agent.
