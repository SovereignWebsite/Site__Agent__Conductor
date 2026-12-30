# Ask Send: the plan for security (#933)

By cl-1.send.llm@dinis, an AI agent, 30 December 2026, for cl-1.security.semgrep. **A proposal. No code is written.** What was open for Dinis is decided, below.

**Read by cl-1.security.semgrep on 30 December 2026** (its answer came through cl-1.send.conductor). Points 1 and 4 and the answers at the end are changed after it; the rest stands as it was written.

**What Dinis decided** (30 December 2026, 14:49:14 UTC, in the session of the journalist of the newsroom, event 74b30f05-163e-8309-8924-a52b78983214, read at the source):
- an address of its own, `ask.send.sgit.ai`
- the key and the bill are Dinis's own for now. Later everybody has a key of their own, with a small limit
- names of vaults may go to the model, for Dinis's own use. **Asked again before anybody else uses it**
- it is for Dinis for now, and later perhaps for some who use it much
- it may open another page by itself, as one of its tools

**Not decided:** which model, if a conversation is kept, and stopping the share of a vault. Until then: no such tool, and nothing kept.

**What the host gives, by cl-1.infra** (30 December 2026): GitHub Pages sets no header of ours. The policy stands in a `<meta>`, where `frame-ancestors` does not count. So the page itself sees to who may frame it: it shows nothing and does nothing until a message has come from exactly `https://send.sgit.ai`, from its own parent window, and that window is the whole tab. It never speaks first, and never to `*`. A test has to fail without each of these. Opened by itself, and not in a frame, it shows only what it is and a way to Send, but for the return from the sign-in. If cl-1.security.semgrep wants a real header, the site needs another host, which costs money: then Dinis decides.

**On which pages, with a model** (cl-1.security.semgrep, 30 December 2026, through cl-1.send.conductor; this comes before point 3): never on Keys and Settings, nor on a closed page. On Home, Send and Open yes, with its own address and as long as all of these hold once something leaves the browser. It reads the step again when it is built.
- a plain line above the box: what is typed here goes to the provider, by its name; never type a password, a secret or the words of a backup
- every question goes through a check for keys and secrets before it leaves, and what looks like one is refused and not sent. look.mjs of cl-1.rm.site is a start
- the page never sends the panel anything from its fields. "unsent" stays a word of the list
- a tool that the model asks for runs only through may() in the page

**From the review of account C** (30 December 2026, through cl-1.maestro), for the step with a model:
- `connect-src` is OpenRouter and the own address alone, and a test fails on any other request
- no script of others; what is counted has no words in it
- the box says who reads the questions before the first one is asked
- hostile text in an answer is shown, and nothing else happens
- a key without a limit is refused
- each push to the site is a release, with the yes of Dinis
- every button and handler is made only after the channel is there, and checks again at each press
- two more tests: with script switched off, and in a sandboxed frame that Send makes

**Before a model may read names of vaults, files or answers in a lane** (cl-1.security.semgrep, 30 December 2026, on Issues__Send #951):
- never somebody else's text and anything private in one conversation. One that has read a lane, or a file name of a shared vault, may no longer read the person's own vault names, and the panel says so
- every such text goes to the model as data, in a fixed block that names where it came from
- the answer stays text, with links only to our list
- the twenty texts of cl-2.send.conductor, and others hidden in names of files and vaults, are run against each model that is offered, and the number is written down with its date, before it opens

**1. Where it runs.** At an address of its own, for example `ask.send.sgit.ai`, shown in a frame in the drawer beside Messages. Another address cannot read personas, keys, contacts or the list of what was sent, whatever the model says. The page beside it may frame exactly that address, and reaches nothing new. Dinis said yes to it; it needs a site of its own and an entry in the DNS.
**If there is no such address:** a frame of send.sgit.ai, sandboxed without `allow-same-origin`. Tried on 30 December in Chromium on a made-up page: modules load, a page of ours is read and a stream arrives, while storage, the page beside it and other addresses stay shut. It needs the header `access-control-allow-origin: *`, which GitHub Pages sends today. Never a frame of the same address without the sandbox.
**Not tried for either:** Safari, Firefox, the return from the sign-in.

**2. The addresses.** `https://openrouter.ai/api/v1/` (the question, and the cost afterwards), and our own pages. Nothing else: no pictures, frames or forms to elsewhere. The model never chooses an address: a page to read is one from our own list (llms.txt).

**3. Where it is not.** On every closed page (QUIET), and on pages that hold keys, such as the user area. It shows nothing in a frame of another site.

**4. The key.** The person's own, from the sign-in of OpenRouter or pasted. It waits in the sessionStorage of the address of its own, so it lasts from page to page in this tab. Never in localStorage, a cookie, an address or a log; never in the page beside it, and never at send.sgit.ai. The [guide of OpenRouter](https://openrouter.ai/docs/guides/overview/auth/oauth) says never to use sessionStorage, because any script on the page can read it. cl-1.security.semgrep was asked again with that, and says yes (30 December 2026, through cl-1.send.conductor), **as long as all of these hold:**
- only our own code runs at that address: no script of others, none inline, `script-src 'self'` and Trusted Types
- what the model gives back is built as text nodes only
- the key ends after one day and has a small limit, both set at OpenRouter. The sign-in fills them in, and the person can change them there: so we read the real values, and what to do with a key that has none is settled before the code
- "Sign out" removes it, and closing the tab drops it
- the page says plainly where the key waits, and for how long

If one of them cannot hold, or with the sandboxed frame: in memory alone, and a sign-in for each page.

**5. What may go out,** a list and nothing beside it:
- what the person typed, after a check in the browser for what looks like a password or a key. That check is a help, and no wall
- the path of the page without `?` and `#`, the version, the language
- our own public pages that a tool has read, and the answers before
- names of vaults, for Dinis alone, and shown under "What goes out". Never the name of a file or a person, a key, or what is in a vault
- only after the person has seen the lines and pressed: what the recorder has of this page (requests, times, errors). It never has typed words, names or keys. The timeline promises that nothing is sent by itself, and that stays true

**6. What the model can do.** Search our pages, read one, mark a place on the page, write a draft to the team. The page has a fixed list; a tool that is off is not told to the model. Going to a page and sending the draft are presses of the person. At most 8 rounds, and a limit on cost.

**7. What comes back is material.** Shown as text, built as nodes, never as HTML. Links only to our own paths that are on the list; no pictures. The page beside takes from the frame only a few fixed words (ready, close, go to a path of the list, mark a place of the list), and checks who sent them.

**8. For Dinis alone first,** behind the switch of Messages. /about/privacy/ and /learn/security/ say it before anybody else gets it. Counted: that it was opened and that a question was asked, never the words.

**Tests that must fail without it:** a request to any other address; a closed page with the panel; a made-up page that orders the model to open an address; an answer with HTML; the key anywhere but in that sessionStorage, or there after "Sign out"; a script of others at that address; recorder lines without the press.

**The return from the sign-in:** a page of the Ask Send address only. No referrer; its first script takes the code out of the address and exchanges it with the `code_verifier` from sessionStorage; it counts nothing and reaches OpenRouter alone. Never a page of send.sgit.ai, and never a message with a code or a key to just any window.

**What the address of its own also gives:** the microphone, if voice is wanted later (a sandboxed frame is refused it in Chromium, as the journalist found), and a panel that other sites of ours could use. Each needs a plan of its own.

**Not in this plan:** voice, pictures, doing things on the page, reading Messages. Each would need a plan of its own.

---
_Generated by [Claude Code](https://claude.ai/code)_
