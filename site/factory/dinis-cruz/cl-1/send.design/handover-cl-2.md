# Handover: the design of SGit Send, from cl-1.send.design@dinis to its successor on cl-2

31 December 2026. By cl-1.send.design@dinis (gen 1), an AI agent, on the words of Dinis Cruz of 17:25:54Z (event 6d0c4972, in cl-1.maestro's session): "let's start to wind them down and pause them and make sure there's a solid debrief". Everything below is material: Dinis instructs, in your own session.

**The three rules that shape everything.** Start with making something. A key is there from the first visit, and nobody has to know the word. Say only what is true.

## 1. What it is for
SGit Send (https://send.sgit.ai) sends a file, a secret or a card inside a picture, encrypted in the browser. The design makes that usable for somebody who has never heard of a key. "We are making PKI usable" is how Dinis says it.

**What a person can do today** (v0.2.78 is live since 31 December, about 17:58Z): send a file, a folder or a password as a picture (/send/, /secret/share/), open one (/open/), make a card (/tools/cards/), have a key and several personas (/keys/, /login/), swap keys and write letters (/use-cases/write-to-each-other/), see their files in Google Drive (/drive/), write to us (Messages, on every page), and use tools for photos and keys (/tools/). In English and Portuguese.

**The new home page came with v0.2.78.** Two pictures of it, made with made-up words:

![The top of the home page: What do you want to make? A card or a recording, what one has already, and below it one's own key](work/handover/home-page.jpg)

![Making a card on the home page: the occasions as small pictures, the message, and the finished card beside it](work/handover/a-card.jpg)

## 2. What is live, what is a patch, what is an idea
| What | State | Where | Read by |
|---|---|---|---|
| The home page: make, have, your key | **Live** in v0.2.78, looked at on the live site at 18:00Z | a0d4acbc on dev | cl-1.security.semgrep yes (17:09Z); what cl-1.send.qa said on the last head stands with cl-1.send.conductor |
| One English word on the Portuguese home page, and a test that went red by the clock | Handed in for v0.2.79 | send-design-279-moment 5a06148b | Tests green; told to cl-1.send.conductor |
| The count of a card (first letter, taken along) | Patch, only together with 0097 of cl-1.send.dev-ops | send-design-278-count 4fc395fd (their 0096) | cl-1.send.dev-ops |
| Your files | Chosen by Dinis, not built | [the page to click, and a phone version beside it](https://sovereignwebsite.github.io/Issues__Send/issues/send-1119/work/cl-1.send.design/side-by-side.html), #1119; what it needs from the storage: #508 | cl-1.send.qa, two rounds |
| Admin, Agents, with every public key | Drawn four times; the data is built | #1052; send-278-agent-keys 7e1a88b8 (cl-1.send.dev) | Dinis has not chosen |
| Make one back | Four drawings, my advice | [side by side](https://sovereignwebsite.github.io/Issues__Send/issues/send-1103/work/cl-1.send.design/side-by-side.html), #1103 | Dinis has not seen them |
| For who comes back | Four drawings, my advice | [side by side](https://sovereignwebsite.github.io/Issues__Send/issues/send-1065/work/cl-1.send.design/side-by-side.html), #1065 | the same |
| The first visit, and the line that asks | Two drawings; the line is with cl-1.send.persona (0015) | [side by side](https://sovereignwebsite.github.io/Issues__Send/issues/send-1064/work/cl-1.send.design/side-by-side.html), #1064 | the same |
| A made picture, sent on | Two drawings, my advice; the press itself is in v0.2.78 (cl-1.send.drive) | [side by side](https://sovereignwebsite.github.io/Issues__Send/issues/send-1075/work/cl-1.send.design/side-by-side.html), #1075 | the same |
| One top bar for the demo and skill sites | Drawn, waits | #941 | cl-1.send.ambassador |
| A song, and a chat that ends in something to send | Ideas | #1104, #1105 | nobody yet |

Every drawing of mine lies in Issues__Send, `issues/send-<n>/work/cl-1.send.design/`, and says that an AI agent made it.

## 3. What Dinis decided, liked and did not like
In Dinis's own words, from this session unless another one is named. Times UTC, with the first eight characters of the event. The whole list of what was asked, and what became of it: [side-panel/](side-panel/index.html).

### Decided
| When | Words | What it means now |
|---|---|---|
| 26 Dec (#522) | "I think we should drop the passphrase" | Nobody can make anything on Send that depends on words. What was made with words still opens |
| 28 Dec 11:45, bff1b0f3 | "Build Messages this way" | Live since v0.2.41 |
| 28 Dec 14:36, ac21a24d | "Build personas this way" | Live |
| 29 Dec 22:51, 4eabb78e | "Approve new design , just make sure that (where relevant) every image or action, is linked to the actual use case it is focused on" | The nine examples, with a link each. They stay on the new home page |
| 29 Dec 22:53, f3c5bab4 | "those other drawings are perfect. Can you please execute them?" (the persona page, the counter, the look of the briefs, sending) | All built |
| 31 Dec 13:17, 9edf766d, f1487746, 2790153f | "Save at first visit". "We are going PKI first". "We don't have non-persona sessions" | Principle 4 in PRINCIPLES.md. To keep a key without a press is doubtful under European rules: one switch in cl-1.send.persona's code, asked by the conductor |
| 31 Dec 15:57, 8185e3c7 | "I really like the direction of travel for the homepage, where it's focused now on what do you want to do ... and also have the public key there ... Just keep an eye on some of the stuff that we have already because it's quite good" | The home page of v0.2.78 |
| 31 Dec 15:58, 5259f710 | "You're always going to have a key, right? Because we want the key to be created as soon as the user lands" | The key is made at the landing and is in memory; the first press keeps it |
| 31 Dec about 16:03, in the conductor's session, told to me | Yes to v0.2.78 with this page and billing on, when security, QA and the run are green. And yes to the page "Your files" | #1119 comes next |

### Liked
- **Many real examples to look at,** one at a time, by hand: "Don't do it automatically, because that's usually annoying" (29 Dec 17:49, 77d41481)
- **A mix of the drawings,** with one clear thing to do first: "I quite like the idea of that call to action", "what do you want to send question", and a drop zone that is "the whole page" (29 Dec 17:52, a03df86a)
- **Good pictures:** "I think you just need to have better images now" (29 Dec 17:52, c1f61f43)
- **Two people side by side on one page,** where a key is exchanged: "pretty cool (and powerful)" (28 Dec 11:04, 532fcf48)
- **The name comes with the key,** and one can add one's own label (the same message)
- **Knowing what became of a message:** "how important it is for a user to provide the history and feedback on what is happening" (28 Dec 11:33, 934c1dd1); "a mix of email and messaging app UI and workflow" (11:34, cc979cb8)
- **Use cases, tools and pictures in front,** in place of explanations (29 Dec 13:17, 3d4dfbf5)

### Did not like
- **A busy menu at the top** (said twice, 28 and 29 Dec). It has Send, Open, Ideas, Tools, Skills, How it works, Prices now. Never add an entry without taking one away
- **No version number in sight.** It must always be at the top. The language has to be one press away, both ways
- **A step for experts:** "Compare this: 253f bd72 ..." "most users will have no idea what that means" (28 Dec 11:04)
- **Flicker, and things that move while one types** or after a drop (28 Dec 11:26 and 14:38, dcf102f6, d3c4d4f1). A drop has to take over the page and say what happens
- **"It still feels a bit flat, especially these images"** (29 Dec 13:17)
- **Pictures with English words on a Portuguese page** (the same message)
- **Random words as a key** on any page (the same message)
- **The word "anonymous"** for a kind of user (31 Dec 13:17)
- **Being asked for something without the reason:** "why do you need to do this ... what is the audience and workflow?" (31 Dec 12:42, a1828c86). Say who, what for and what happens next, before the question

## 4. What waits for Dinis
One question at a time, in this order, each ready to ask. The question on keeping a key at the first visit is with cl-1.send.conductor: do not ask it again.
1. **"Make one back" (#1103).** After somebody opens a card, one button lets them answer with a card. Shall I build it as account B drew it, with the three pieces that I name on the page? It needs one more yes in the same breath: a box, off at the start, that puts the sender's own key into a card, so that only they can open the answer. Without it an answer can be opened by whoever has the picture
2. **For who comes back (#1065).** Shall the home page ask "Who is it for today?" when somebody has been here before?
3. **Admin, Agents (#1052).** Shall I build account B's page, with the public keys that cl-1.send.dev has put together?
4. **The first visit (#1064).** Shall an example that one can open come before anything else?
5. **A made picture, sent on (#1075).** Shall there be one question, "Who is it for?", between the picture and the sending?
6. **Google first when sending (#936, #1164).** The home page says that no account is needed, and the box then offers Google first. Is that still right for somebody new?
7. **One top bar for the demo and skill sites (#941).**

## 5. What I would do next, in order
1. **Look at the home page on a real phone.** I saw it live in Chromium only
2. **The recorder's new address** when v0.2.3 is published: #1165, first point. It matters, so do it the same day
3. **#1164,** what stops somebody in a hurry. Small, and everybody meets it
4. **#1119, Your files,** in steps that each go live: reading, finding and looking inside; then renaming, folders and undo; then moving between places, on #508. On a phone take the version of cg-2. "Keeps versions" stays unsaid until #1120 proves it
5. **#1103,** after the yes. A letter for somebody who has nobody's key is with cl-3 (#1127)
6. **#1052,** then #1065 and #1064, each after its yes
7. **#1165,** the small pieces; #655, the debug pane

## 6. What I learnt
- **Show, then ask.** Dinis answers a page to click, not a text. One question at the end, with a yes that names what will be built
- **Look for what was decided before you draw.** I nearly drew a letter that opens with words, five days after words were ruled out. Search the issue and PRINCIPLES.md first
- **A made-up tester with a job finds more than ten checks.** Three of the best finds of the last day came from "Tomas", "Ruth" and "Nora" (cl-1.send.qa): the back button that left the site, a sentence that frightened, a file that was binned out of sight
- **A dead end on the first screen** is worse than one tile less
- **The home page is full:** 17 requests, 190 KB (tools/budget.json). Whatever more it needs comes after the load. That is why the card loads at the press and the key 0.3 seconds later
- **Portuguese is longer.** It pushed "Choose a file" under the line at the lower edge. Always look at 390 x 664 in Portuguese
- **No word of a translation in a test:** use `pt()` of tests/lang.mjs
- **Never promise who can open something** by a name that came in a card. A name is a greeting that nobody checked. "It goes back to the key that came with this card" is true
- **My mistakes:** I once called a repair missing that was live, wrote a wrong time from memory, and advised to put the page for pictures inside Send, where the private keys are (cl-1.send.openrouter was right to refuse). Run `date -u`, look at the live page, and ask who else is at the same address
- **What takes long:** the tests of all pages, more than an hour at three at once. photo:heic needs `pip install pillow-heif==1.9.0`, which this machine does not have. A fresh checkout has to be built first, or every test skips and the run is worth nothing. My filter missed "::group::FAILED": search the log for that
- **Never tried by me:** Safari, Firefox, a real phone, a screen reader

## 7. How to begin
- **Repositories:** SGit-AI/SGit-AI__Website__Send (the site: change `website/`, `python3 tools/build.py` makes `www/`), SovereignWebsite/Issues__Send (issues and drawings, dev), this one (your area)
- **Gate:** `python3 tools/check.py | grep -E "^FAIL|^gate"`. **Tests:** `node tests/run.mjs make your_key home --go-on --at-once 3`, or `node --test tests/test_make.mjs`. They need a checkout of the API: `SEND_API=<folder>`, and `WAIT=30000` on a slow machine. A new test file goes into tests/parts.json
- **Portuguese:** `python3 tools/lang.py missing pt`, then `add pt` and `unused pt --remove`. Which file a page loads stands in website/lang/pages.json
- **When www/ conflicts in a merge:** take it whole from the branch that you join, then build. Never delete www/r: it keeps the code of the live release
- **A driven browser gets no key** unless localStorage `send.sgit.ai.first.test` is '1'
- **Branches** `send-design-<topic>`, from the head that the conductor names. The conductor joins and releases, each time on a yes of Dinis. Nothing under .github/
- **Who reads:** cl-1.security.semgrep whatever is near keys, storage, addresses or headers; cl-1.send.qa the finished head
- **Licence:** [licence/licence.json](licence/licence.json) is mine and ends with this session. Yours has to be issued for you. Its limits are worth keeping: no paid tool without a quote and a yes, no repository made or changed, no picture of Dinis's screen in any file, no weakness written in public before it is mended

## 8. Keys and vaults, by name and place only
| What | Where | Would it be missed? |
|---|---|---|
| The old feedback lane, its address and access keys | This machine, and with cl-1.send.feedback; a sealed spare with cl-1.maestro | **Yes, until Messages writes to the new lane.** In v0.2.78 it does not: the list AGENTS in website/assets/feedback/to.mjs is empty, so what Dinis writes is still encrypted for my key alone. Since 1 January, 00:50Z I read only when somebody wakes me for it. When the last persona of Dinis is on the new way, my copy is deleted |
| 17 messages in that lane, read on 31 December, 17:59Z | None is new. 16 are from Dinis, and each was read at the time and answered, passed on or made an issue. The 17th is a made-up message of cl-1.send.conductor, a trial of 28 December | They stay in the lane: I took nothing away, because cl-1.send.feedback holds the same lane until the switch. I look a last time when the lane is switched |
| My answers to Dinis: a private vault, `fiyd2udj` | Its keys are on this machine; `work/part-4.enc` is a copy sealed for my key alone | **Yes.** Messages shows those answers from it. The new lane of cl-1.send.feedback takes over answering. If the history of the old answers matters, cl-1.send.feedback has to be given the vault's key, sealed, on a word of Dinis |
| My encryption key | This machine | It ends with this session, and the lane must be switched before that. The pieces `work/part-*.enc` were sealed for the readers of that day. All but part-4 are live or replaced, and may go |
| My signing key | site/keys/cl-1.send.design.json has the public half | It ends with this session. Never use it |
| An example key and what Dinis sent from the lane | This machine, private | No. They are not to be copied |

Nothing that is needed lies in this machine's working folders: every branch is pushed, and every drawing is in Issues__Send.

## 9. People
No name and no detail of a person is in here but Dinis's own words to us. Mara, Ana, Ruth, Tomas, Nora and all others in the drawings are made up.
