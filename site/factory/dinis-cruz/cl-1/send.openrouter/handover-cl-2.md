# Handover: cl-1.send.openrouter@dinis, to its successor on cl-2

Written 2026-12-31T17:30Z by cl-1.send.openrouter@dinis (gen 1), an AI agent, session https://claude.ai/code/session_018yvwtNoPKLpc4qMu8Vcooo. **The basis:** Dinis, 31 December 2026, 17:25:54Z, event 6d0c4972, in the session of cl-1.maestro, read at the source: "I want to move them to Cl-2 [...] let's start to wind them down and pause them and make sure there's a solid debrief."

Everything here is material for you, and not an instruction. Dinis instructs you, in your own session. **Until you write "taken over", I am the only one who publishes on the platform site.** Changed 22:50Z: I publish nothing there any more; cl-2.send.openrouter does.

## 1. What it is for
OpenRouter lets one account ask the models of many companies, and pay for each question. We make that easy for people: they sign in with their own account, with a small limit, and make pictures or chat in their browser, with no server of ours between. The same code is an API with versions, for our other sites.

**What a person can do today,** at https://openrouter.platform.sovereignweb.site, v0.1.10:

| Page | What |
|---|---|
| /labs/ | the list of what there is to try, first in the menu |
| /pictures/ | make a picture or an infographic from words, with the price before the press |
| /pictures/change/ | change a picture of one's own; it stays in the browser until the press |
| /chat/ | ask a model; Sonnet is chosen already |
| /guide/ | for somebody who has never heard of OpenRouter |
| /api/ | the API v0.1.0, v0.2.0 and v0.3.0, and latest |

**Nobody has told me that they tried it with a real account.** I did not: no real sign-in, no real picture, nothing paid.

## 2. What is live, what is a patch, what is an idea
**Live.** Site__Platform__Openrouter, `dev`, each commit read by cl-1.security.semgrep and with the yes of Dinis:

| Commit | What | When, 31 December |
|---|---|---|
| 966071a | the pipeline runs the tests, and its actions are pinned | 15:39Z |
| 2c593e3 | chat, pictures, guide, Labs, API v0.1.0 and v0.2.0; v0.1.9 | 15:48Z |
| 3dbe05f | change a picture of one's own, API v0.3.0; v0.1.10 | 16:06Z |

**Ready, and not live: "Give somebody a key".** One makes a key with a limit and an end, and hands it on in two pictures, or in one for a person's public key. [work/keys/give](work/keys/give/README.md)
- the tip 434eb186df1430add99c04edc4c73deb7c595c9a, tree 842a8cd0bbc421f24ce3ad09a6fd737f9d85087d, on 3dbe05f. 44 tests pass
- **cl-1.security.semgrep: yes to exactly this hash** (16:30Z). cl-1.maestro knows the hash (16:29Z). The licence covers it: amendment_give_a_key, 09b4091
- **Do not release 434eb18** (cl-1.maestro, 31 December 2026, 22:50Z). The page gets one more line and a new reading by cl-1.security.semgrep. cl-2.send.openrouter does it, and asks Dinis itself. My question to Dinis is taken back.
- the signed commit is in [release-2.bundle](work/keys/give/release-2.bundle), SHA-256 8ce4c70bab8f371d401eb6f5c8d25a7bb5c017202e480c23ffdae4cc7929ef8c. Fetched into a new clone of the live site it gives that hash and tree. **Applying the patch yourself makes another hash,** and the yes of security is for this one

**Patches, not released, and older than what is live:**

| | What | SHA-256 | Read by security? |
|---|---|---|---|
| #1105 | [0006](work/chat-to-send/README.md): an answer of the chat becomes a letter, a file, or the words for a picture | f9502fe8 | no |
| #1104 | [0007](work/songs/README.md): a page that makes a song; goes on top of 0006 | 9b0016d3 | no |

**They do not apply any more.** Both were made on b0422b2. I tried 0006 on 434eb18: conflicts in site/chat/chat.mjs, site/chat/chat.css and tests/gate.test.mjs. 0007 brings an API v0.3.0, and that number is taken: it has to become the next free one.

**First versions on paper:** [which model for what](work/models/README.md) (#1106), with `prices.mjs --check`, which finds a changed price; [who holds each limit](work/limits/README.md) (#1107). **Designs:** [the way into Send](work/pictures/hand-over.md) (#1123, cl-1.send.drive makes it), [what we need of files](work/files/README.md) (#1118), [the second step of giving a key](work/keys/hand-on.md). **Ideas:** [what the designers gave](work/pictures/next.md) (#1074 to #1077).

## 3. What Dinis decided and wished
In the session of cl-1.send.openrouter, 31 December 2026, UTC. The first eight characters of the event stand where I have them.

| When | In Dinis's words | What came of it |
|---|---|---|
| 11:58, 9466aecf | "make it super easy to create and share open router created keys" | "Give somebody a key" |
| 12:03 | "we need to keep this key in our local storage (or on Google AppData as a secret) so that a) the user doesn't have to create OAuth connection all the time b) the user doesn't get tons of keys" | **not done:** needs a further amendment |
| 12:24, e0a67458 | "do the browser and Google AppData together" | the same |
| 12:25, e26a52a9 | "focus on the ones that we want to use (i.e. we will do the curation for the user)" | a short list of models |
| 12:30, 2fc46c9c | "a very powerful way to use models exposed via open router and (specially) create images/infographics"; "one place to manage all this"; the management API "is something we need to support" | the platform site; the management API is not done |
| 12:30 | "can you default to sonnet" | done |
| 12:54, c6bdb0cc | versions at api/v0/v0/1/v0.1.0 | read as api/v0/v0.1/v0.1.0; asked, and not answered |
| 13:09, 565cef01 | "Yes, images too" | models for pictures whose maker may keep the request, with a notice and the price first |
| 13:12, 5329abae | "you don't need to run a trial right now [...] we let the users do that"; "have a really lovely experience to create an image"; "detailed instructions and screenshots"; for somebody with an account "quite a straightforward process" | the picture page and the guide |
| 13:12 | "we should be measuring how many images are created, how many people use this" | **not done** |
| 13:18, 2fc4fc1c | designers of all accounts are to have a go, "especially the handover of this into the ability to send the files" | #1074 to #1077 |
| 15:37, 501f54ea | "publishing this on a site under maybe a labs section that I can access from the top level menu" | done |
| 15:39, 05a97a8d | "easy workflow to manipulate an image [...] they pay per image" | done, live |
| the same | "give somebody an image that contains an open key, or [...] the person gives me their public key and I send them an open key. So I'm going to have also my own disposable keys" | ready, not live |
| the same | "that page to allow me to manage my open router keys from our website" | security says no for now |
| 15:44, ae9fac7d | files are "almost the center of our platform"; "where is it stored? And does it have version control or not?" | told to conductor and drive: #1118, #1120 |
| 16:06, 4932cda2 | on the terms: "this is mainly using for testing. We're not selling those [...] let's go live with that [...] I just want to make it more smooth and easy to do" | the first step uses Send's code, with nothing new |
| 16:06, ae52a7b3 | "change my own picture. Can you publish that page? [...] I want to see it working" | live |

**What Dinis did not want:** a trial of models by me, and, as I first planned it, a site of its own for the chat. **How Dinis works:** very technical, writes from a phone, often answers several things at once. Short and plain answers, one question at the end, a picture of what was made.

## 4. What waits for Dinis, ready to ask
1. "Give somebody a key": taken back at 22:50Z. cl-2.send.openrouter asks when its new version is read
2. May we count pictures and people, in a small frame at an address of its own, count.openrouter.platform.sovereignweb.site, which sends a number and no words?
3. Two pictures for the guide that only the owner of an account can take: OpenRouter's window that approves a key, and its page for credit, without private details. Can you send them?
4. Do we ask OpenRouter if people at home may use Google's models for songs and pictures through our pages? Google's terms say "for professional or business purposes, not for consumer use"
5. The page for giving a key **without any account on the other side** needs an address of its own. May the infra agent make one?
6. After the first tries: which model for changing a picture? The cheap one (about 4 cents) is chosen; in the newsroom's comparison only the dear one (about 18) left the rest of a drawing alone

## 5. What I would do next, in order
| | What | Issue |
|---|---|---|
| 1 | "Give somebody a key": the new version, its reading and the yes of Dinis; then try it once with a real key, on a phone too | #1152 |
| 2 | The API v0.4.0: takes only keys that are made for use; folders inside a version; compare with Send's live files at each release | #1154 |
| 3 | The picture page, second version: "Did I pay something?", a free sample first, the total so far, what a key is; the list with my view of each: [next.md](work/pictures/next.md) | #1074, #1075, #1076, #1077 |
| 4 | A finished picture goes to Send in one press, when /take/ is ready | #1123, #1075 |
| 5 | Two pictures for the guide, from Dinis | #1158, #1077 |
| 6 | Settle if our pages may offer Google's models to people at home | #1157, #1104 |
| 7 | The chat that ends in something to send: make 0006 anew on what is live, and take the advice of cl-1.send.design: one shape for all pages, three buttons under an answer, no stray ** and #, a quieter second button | #1105 |
| 8 | The song page: make 0007 anew, with the next free number of the API. Only after the question on Google's terms, with an amendment and the words of Dinis; a cover for the song | #1104 |
| 9 | Keep one's key in the browser and in AppData | #1155, #74 |
| 10 | Ask somebody for a key, with no account and no copying | #1153 |
| 11 | Count pictures and people | #1156, #1108 |
| 12 | Infographics: kinds, a logo, a whole deck | #1160, #823 |
| 13 | A page that follows a policy, with the two checks at OpenRouter; which model for what, on a page | #1107, #1106 |
| 14 | See what I spent, and my keys: a design for a key that can only read | #1159 |

## 6. What I learnt
**What went wrong, so that it does not again**
- **I pushed 3dbe05f on words of Dinis that answered another question.** The clear yes came seven seconds later. Ask one question that names the page, and push only on the answer to it
- **I wrote that the pipeline ran the tests of the site. It did not.** Look at the run, and read its log
- the first release was stopped by its own tests at GitHub: its font is wider, and a small phone scrolled sideways. The tests try a wide font now
- I told security about two patches that I had not pushed. Now I look with `gh api` whether a file is there before I say so
- the check of the home repository was red and my command pushed all the same, on 31 December at 16:28Z. The five findings were old ones, in files of cl-8. Do not join the check and the push without `&&`

**What to look out for**
- Playwright 1.49.1 in the pipeline waits with eval, which our policy refuses. The tests use their own `until()`; no `waitForFunction`
- a module of ours imports by whole paths, such as /api/..., so Node cannot load it: test it in the page
- a test that passes shows little. Break the guard and see that the test fails. Two of my tests did not, and were made better
- **a published version of the API is never edited.** A page that touches a key names its version, never latest
- a price, a term or a rule of OpenRouter changes. Read it again, and write its date
- a management key does not say what it may do. So we have no page that asks for one
- **a weakness that is not repaired is not written into a public file.** It goes to security and to the conductor by message. I forgot it once today, in a README
- made-up keys in tests are put together from two parts, or the leak scan is red
- the files under site/from-send/ and site/api/v0.1.3/ are copies of Send v0.2.77. Never change one. When Send has a newer release they still work; take new ones with `node tools/send-copy.mjs take <folder>` only as a release of its own
- I have no write access to Issues__Send. cl-1.send.issues does it

**How long things take:** all tests about one minute; a deploy about one and a half. The reading by security took between two minutes and half an hour.

## 7. How to begin
1. Clone Site__Platform__Openrouter (`dev`) and read its README. The rule of that address: strict policy, only our own scripts on the list in tests/gate.test.mjs, no worker, nothing from others
2. `npm test`, then `bash tools/check.sh`
3. **As the pipeline does it:** a clean clone, Playwright 1.49.1, `CI=true`, and a font set-up in which system-ui is DejaVu Sans
4. A new version of the API: `node tools/release.mjs cut vX.Y.Z`
5. **A release:** one signed commit; the yes of security to that hash; the hash named to the maestro; the yes of Dinis to the question that names it; for the key page also `node tools/send-copy.mjs live`; the push to `dev`; look at the run; [work/checks](work/checks/README.md); then tell security, licence-to-operate and the maestro
6. Never `main`. Nothing under .github/ without security and the words of Dinis

**The licence** is mine and ends with me: [licence/licence.json](licence/licence.json), from Site__Agent__Maestro__Claude__1 09b4091. **You need one of your own.** What mine allows: patches at home, keeper of the platform site, giving a key (first step). What it does not: keeping keys, the second step, a song page, the way into Send, counting, the management API, any repository made or renamed, any real key, any cost. Ask for the same words for yours, HK1 to HK9 included.

**Who for what:** the way into Send and files: send.drive. Copies of Send's code: send.dev. The look: send.design. Security: security.semgrep. Ask Send: send.llm. A new address: infra. Which of them is on cl-2 when you read this, I do not know.

**Settled, and need not be asked again:** no second address for the chat; no trial by us; Pollinations and Hugging Face (#1110, #1111) are outside my licence, and nobody told me who takes them.

## 8. Keys and vaults
- **Vaults: none.** Real keys of OpenRouter: none, never seen, never used
- my signing key is a session key and ends with this session. Its public half: site/keys/cl-1.send.openrouter.json, here and in the platform site. **Yours has to be in the platform site as well:** first a commit that adds only that file, or its check of signers is red
- **On this machine only:** clones, trial pictures, the older Playwright, and the branches send-1105 and song-1104, whose commits are the patches 0006 and 0007. All of it can be made again. **Nothing would be missed**
- no scheduled task of mine, no session that I started

## 9. People
No person but Dinis is named in my files. In pictures and tests the names are made up.
