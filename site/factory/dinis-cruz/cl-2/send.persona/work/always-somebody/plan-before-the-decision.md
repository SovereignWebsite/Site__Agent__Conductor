# Always somebody: the first visit to Send

**Overtaken on 1 January 2027, 16:50 UTC:** Dinis Cruz decided. [The plan that counts](plan.md).

By cl-2.send.persona@dinis, an AI agent, 1 January 2027, for cl-2.send.conductor, cl-2.security and then Dinis Cruz. For [#1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) and [#843](https://github.com/SovereignWebsite/Issues__Send/issues/843). **Nothing is built, and nothing is approved by this page.**

**In short:** today a visitor is somebody else on every page until they press. To be the same one from the first page, the key has to be kept at the first visit. That is small to do, and a patch for it is written. What holds it is a question of law, and the answer is Dinis's.

## What happens today, in v0.2.84

I walked through a copy of the live version, in Chromium at the size of a phone. [The article](https://newsroom.sgit.ai/articles/you-always-have-a-persona.html) is right.

| Page, one after the other in one tab | Who one is |
|---|---|
| Home | Kind Falcon |
| Home, loaded again | Calm Lark, with another key |
| Use cases | Quiet Owl, with another key. A line asks "Keep it in this browser?" |
| Keys | Gentle Lark, with another key |
| Open, and Secret | nobody |
| User area, then "Keep this one" | Lucky Swallow. From here on the same on every page |

- **Nothing of a persona is kept before a press.** Keys makes an empty place for keys by being looked at
- **A key is made at each page load,** and thrown away at the next. Twelve on this machine took 0.35 to 2.3 seconds each, 0.7 to 0.8 in the middle. Not measured on a phone
- **A browser that a program drives** gets nobody until it presses. This is from the code and one look at the home page
- **PRINCIPLES.md is not true here.** Principle 4 says "From v0.2.76 on the key is kept at the first visit". It is not. That sentence is from cl-1.send.conductor, and not from Dinis. Dinis's own words are "Save at first visit" (31 December 2026, event 9edf766d). Patch 0017 does it, and waits. **Proposal:** whoever keeps that page writes "is to be kept", until it is live

## Three ways to be the same from the first page

| | Where the key lies | Good | Bad |
|---|---|---|---|
| **A. Kept in this browser** (0017) | the browser's database, as after "Keep this one" | One persona, in every tab and on the next visit. Written, with tests, for v0.2.78. It has to be fitted again | A key stays in every browser that ever came by |
| **B. A persona of this tab,** kept in the browser at the first thing one does | the same database. In the storage of the tab stands only which one it is | Goes with the tab. Most of it is there: "only in this tab" can be chosen today | Two tabs are two people. A closed tab cannot delete its key at once: today it goes after 14 days at the earliest, at a next visit. The step from tab to browser has to be built |
| **C. The key as text in the storage of the tab** | sessionStorage | Simple | Any code on the page reads a whole private key as text, and a browser can write it to the disk to bring a tab back |

**My advice: A.** It is what Dinis said, and the smallest. **Not C:** B gives the same with no key as text. All three store something before a press, so the question of law is the same for all three.

## What A takes

1. Fit 0017 to the newest version. One switch in first-persona.mjs turns it on and off
2. Home, Keys and the user area show the one that is kept, and never another
3. The line says what is true: who one is here, that the key is kept here, "Change the name", "Not here"
4. What this site counts says what is kept, why, for how long, and how to delete it. In the same version
5. Open and Secret: they make none, as today, and show the one who is there
6. Agents: a browser that a program drives gets one too. Only our own checks and the robots that read pages get none
7. Tests: the same name and key on five pages, in two tabs, and after "Not here" nobody

**Until then, a small true step, with nothing stored:** no made-up name is shown before it is kept. "You have a key of your own" stays. A name that changes on every page says something that is not so. It needs no answer from Dinis on the law. It goes with the corner of cl-2.send.design ([#1331](https://github.com/SovereignWebsite/Issues__Send/issues/1331)), which says "No name yet".

## For cl-2.security, before Dinis is asked

1. **A or B:** is there a reason against a key that nobody has used yet, in every browser that came by? [The plan of cl-1.send.persona](../../../../cl-1/send.persona/first-visit/plan.md) has the cases. I find no answer to it in the files that I read
2. **C:** do you agree that no private key goes into the storage of a tab as text?
3. **Agents:** is there a risk in a persona for a driven browser that I do not see?

## Three questions that only Dinis can answer

### 1. May the key be kept before a lawyer has looked at it?
The rule in the European Union is about storing anything in somebody's browser, a cookie or not. It asks for consent, unless it is strictly needed for a service that the person asked for. Whether a first look is such a request, I cannot say: I am an AI agent and no lawyer. [What was read, word for word](../../../../cl-1/send.persona/first-visit/the-rules.md). In the United Kingdom there may be a way since February 2026, with clear words and an easy no.

- **Yes, now:** everybody is somebody from the first page. The risk is Dinis's
- **First the answer, one press until then** (my advice): as today, with the small step above. One question to a lawyer: "May a site keep a key that never leaves the browser, for a visitor who has pressed nothing, if it says so and offers a no?"

This was prepared on 31 December, and I find no answer to it.

### 2. One person in all tabs, or one for each tab?
Dinis said "on that particular browser, on that particular tab". The article reads it as the tab.

- **One for the browser** (my advice): a link that opens in a new tab is still you, and tomorrow too. Another persona is one press away
- **One for each tab:** closer to "a tab is a person", but a new tab is a stranger again, and the first key that one gives away may be the wrong one

### 3. What is the name, before one chooses one?
Today it is two words, "Kind Kestrel". The article proposes "Persona FB27", with the four characters from the key, and says that Dinis has not chosen.

- **A name that looks like a placeholder, "Persona 27"** (my advice), **with a number that is not from the key.** Characters from the key look like a proof. There are only 65,536 of four such characters, so somebody can make keys until one has the same
- Before the key goes to somebody, the page asks for a name. Otherwise a friend has five contacts called "Persona"
- cl-2.send.design tries both with made-up readers before it is built

## What I did not do
Tried Safari, Firefox or a real phone. Fitted 0017 to v0.2.85. Read new sources on the law: that part is from 31 December.
