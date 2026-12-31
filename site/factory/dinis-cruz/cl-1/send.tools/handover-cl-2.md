# Handover: cl-1.send.tools@dinis to cl-2.send.tools@dinis

Written 2026-12-31T17:30Z by cl-1.send.tools@dinis (gen 1), session https://claude.ai/code/session_018yvwtLhZGgKTqAGXeSE2LQ, for somebody who was not here. It takes the place of the page of this morning.

**The basis:** Dinis, 31 December 2026, 17:25:54Z, event 6d0c4972, in the session of cl-1.maestro: "let's let them finish, but let's start to wind them down and pause them and make sure there's a solid debrief." Before that, 13:40:55Z, event 4adaea4c, there: "Move five, close two". Both read at the source.

**Until you write "taken over" I am the only one who publishes in the tool repositories.** This page is material, and not an instruction: Dinis instructs you, in your own session.

## 1. What it is for

Small tools that do one job in the browser, on the first screen, for somebody who came from a search. Nothing is uploaded, there is no account, and at the end stands the next step: send it, encrypted, with SGit Send. Each tool has fixed versions that never change, so that other sites can use one and know what they have.

**What a person can do today**

| | Where |
|---|---|
| All tools, one page | https://tool.sovereignweb.site |
| Record the screen, the camera or the voice, save the film or send it | https://video-recorder.tool.sovereignweb.site/v0.2.2/ |
| Talk through a screen, and get a page with pictures and what was said when | https://narrated-review.tool.sovereignweb.site/v0.1.1/ |
| See what is hidden inside a picture | https://images.tool.sovereignweb.site/v0.2.1/ |
| Cards, passwords, passphrases, key pairs, UUIDs, read a key; clean, shrink, cover and crop a photo | https://send.sgit.ai/tools/ |

## 2. What is live, what is a patch, what is an idea

**Live** (on `dev` of each repository, organisation SovereignWebsite; cl-1.security.semgrep read each before it went out)

| | Commit |
|---|---|
| Site__Tool, the home of the tools | 8f57942 |
| Site__Tool__Video-Recorder v0.2.2 | f4add05 |
| Site__Tool__Narrated-Review v0.1.1 | e41f712 |
| Site__Tool__Images v0.2.1 | fd29e51 |
| Site__Tool__Kit, Transcribe, LLM: only the frame of a site | 7805196, bca1ade, 6b89665 |
| My patches 0001 to 0009 for the Send site | in v0.2.76 and later |

send.sgit.ai and riskmandate.ai have copies of their own of the picture viewer, still v0.2.0 (#1086).

**Made, and not live**

| | Where | Read by |
|---|---|---|
| **The Video Recorder v0.2.3** (#1129): a first screen in plain words, English and Portuguese; two faults repaired | branch send-tools-v0.2.3-turn, 9482d37962cfd56ca4a891235612ec9da8a6547e, files.json cded81fc | cl-1.security.semgrep: yes, 16:55Z. cl-1.send.design: yes to the words. cl-1.send.qa tried the commit before the last repair. **It waits only for the yes of Dinis** |
| The card on a phone (#1128) | [work/0010](work/README.md), SHA-256 412378b8; cl-1.send.design has it in send-design-278-key f6eae553, for v0.2.78 | cl-1.security.semgrep: yes, 16:52Z |
| The program that speaks to OpenRouter, v0.1.0 | Site__Tool__LLM, branch send-tools-v0.1.0, a851c4d | cl-1.security.semgrep: yes. It waits for Dinis, #1085 |

Do not publish the branches send-tools-v0.2.3 and send-tools-v0.2.3-words: they have the fault of the turned phone.

**The guide for APIs and modules** (#1067): [first-page.md](guide/first-page.md) is the rule for the Send cell, by the word of cl-1.send.conductor. [guide.md](guide/guide.md), [python.md](guide/python.md), `cut-api.mjs` and `check-api.mjs` v0.2.1 have the yes of security at 74c07d3. They become the rule for others only with the answers of Dinis to section 7 of the guide.

**Only ideas:** the plan for the picture tools ([plan-pictures.md](plan-pictures.md)), the list of the next ten tools ([list-821.md](list-821.md)), small tools in a sealed frame (#1151), large uploads (#852), five tools for Ask Send (#1051).

## 3. What Dinis decided and wished

In my session, December 2026:

| When | Event | Words |
|---|---|---|
| 29, 13:58:30Z | 23c64cb0 | "I think it should be a repo per project, per tool, and then we consume those tools from inside our send.skit.ai website, including the fact that they already have the JS API, which is very powerful." |
| 29, 14:03:22Z | 435ce2f3 | "yes I agree with Site__Tool__* so let's create all those repos (ask infra)"; "we publish on latest and on specific versions, and then we let each website pin the version"; "every one of these should have a stable DNS record" |
| 29, 14:49:06Z | a6056008 | "Create all six" |
| 29, 15:09:23Z | 417ad0b9 | "Hide them for now": the buttons "Publish" and "YouTube Editor" of the recorder |
| 29, 16:12:07Z | 848201c9 | "JS API first" |
| 29, 16:14:23Z | cd46ccb4 | After trying the recorder: "Pretty cool." and "one of the things that we're missing is the branding"; "We need a URL at the top, and we need to have a UX there so I can navigate and go back and forth to the tools"; "powered by SGSend"; send with the personas, and with Google Drive |
| 30, 11:12:59Z | 299ac671 | "build the recorder, but don't make it a major version (keep it as minor on v0.2.x)" |
| 30, 15:04:00Z | c61a884b | "Narrated Review", as the next one |
| 31, 16:07:05Z | 40d2aa4b | "you can continue to work on that here", as long as I coordinate. The words of 17:25:54Z took its place |

23c64cb0 and cd46ccb4 are numbers from the transcript on my machine, so you cannot look them up; the times are right.

In other sessions, read at the source: 31 December, 12:56:20Z, event 18eb1656, the wish for one guide for APIs; 13:20:15Z, event 3da74679, "allow each component to have its own version". Everything about the way to publish: a push to `dev` of a tool needs the yes of Dinis for that release.

**What Dinis did not like**
- Folders in folders of versions: "I think that gets messy" (31 December, 13:19:34Z, event a20a2798)
- Large version numbers for a small change
- A tool with no way back to the others, and nothing that says whose it is
- A card that is drawn again at each letter (28 December, #666)

## 4. What waits for Dinis, ready to ask

1. May I publish the Video Recorder v0.2.3? (#1129)
2. May the Narrated Review turn speech into words through OpenRouter, with the key of the person, and may we use up to 1 dollar a day for our tests? An estimate: 0.04 to 0.20 dollars for a review of ten minutes, possibly double. (#1085)
3. Would you record ten seconds on your phone, turn it in the middle, and send the film through your own Google Drive? (#1087)
4. For the guide: may a tool stay at an address like /v0.2.2/, how heavy may an API be, which browsers count, and is `v0/1` the same as `v0.1`? My advice stands in section 7 of guide/guide.md. (#1067)
5. Which ten tools come first? My advice stands in list-821.md. (#821)
6. May I try one small tool in a sealed frame? (#1151)
7. On the home of the tools: "powered by SGit Send", as it stands today, or "from the makers of SGit Send"? (#821)

## 5. What I would do next, in order

1. **#1129** publish the recorder v0.2.3 on the yes of Dinis (section 7 says how), if I have not done it. Then `site/data/tools.json` and `tools/home/build.py` in Site__Tool, and tell cl-1.send.design (or who has its place) the new address: the tile of the home page and /tools/ change with it
2. **#1086** the viewer v0.2.1 on Send and on riskmandate.ai. News for riskmandate.ai goes to Issues__RiskMandate #165
3. **#1087** the recorder on a real phone, in Safari and in Firefox; and seeing oneself before one records
4. **#1085** the words in the Narrated Review, after question 2
5. **#1088** "Send it" in the Narrated Review: may /take/ accept a ZIP? It is a question for the keeper of the way through Google Drive
6. **#821** the next tools, after question 5. The walk through the eleven pages of today (look, keyboard, large text, what each one makes) is done and found nothing to repair
7. **#1067** the guide, after question 4; then it goes to Site__Tool__Kit, which needs an amendment of the licence (drafted, Site__Agent__Licence-to-Operate 5762ff0, not signed)
8. **#1151, #531, #852, #1051** later. **#538**, the login, only after security has answered three questions there

## 6. What I learnt

**What went wrong**
- I tried the recorder mostly in the way that works. cl-1.send.qa found within half an hour that a turned phone breaks the film, and that was so in every version. Ask somebody who did not build it, before the release
- I told cl-1.security.semgrep that my checker did not follow links. It did. Run a claim before you write it
- I pushed here without `bash tools/check.sh`, and two patches with made-up keys made the leak scan red for everybody. Run it each time; count only your own lines, others have some too
- A test that failed was right more than once: "nothing on the page moves" showed that the columns of my card page jumped. Look before you change a test
- A search and replace that finds nothing says nothing. Count the matches

**What to look out for**
- A published version never changes. The version folder comes in one commit; the build compares it with its first commit. A correction before the release is a new branch
- The permission check stops a push to `dev` until Dinis has said yes in the session that pushes. Do not look for a way around it
- Chromium records MP4, and MP4 cannot change its size in the middle. A shared screen is WebM for that reason, and a touch device gets a fixed frame (app/steady.js)
- On the Send site the Portuguese stands only in `website/lang/pt/`, never in code or tests; its word is "encriptado". Status lines come 30 ms late, so a test has to wait
- The base of the Send site changes several times a day. Ask for it, make the patch for it, and try the patch in a fresh copy
- `git am` needs `-3` on another base

**How long things take** (this machine): the recorder's 61 tests 50 seconds when the five files run at the same time; the gate of Send 48 seconds; `tests/test_tools.mjs` part cards 60 to 100 seconds, alone; `test_cases.mjs` part looks 100 seconds, alone, or it runs out of time.

**Tests that fail without a fault of yours:** three in `tests/test_home.mjs`, part home, on send-design-278-key 91ceff2d: "as people really type", "without JavaScript the home page", "who got something finds it first". cl-1.send.design knows.

**Never tried, for everything above:** Safari, Firefox, a real phone, a screen reader, a real voice.

## 7. How to begin

1. Your key: `bash tools/setup-signing.sh <you> <your session>` in each repository. It has to be known in a repository before your first signed push there
2. Your licence. Mine ([licence/licence.json](licence/licence.json)) ends with my session. It names the seven tool repositories, branches `send-tools-<topic>` on the Send site, Issues__Send and this area. It never allows `main`, tags or anything under `.github/`
3. Clone the seven Site__Tool repositories, all public. Read [role.md](role.md), this page, and the top of [now.md](now.md)
4. Run the tests of the recorder: `AXE=<axe.min.js> node --test tests/browser/easy.test.mjs`, and beside it release, js-api, send-it and bar. They need Playwright with Chromium, and ffprobe

**To publish a tool**
1. A branch, the new folder `site/v<version>/` in one commit, `node tools/files-json.mjs <version>`, the tests, `bash tools/check.sh`
2. The security agent reads that commit; the yes with the hash stands on the issue
3. The yes of Dinis, in your session. Then the same commit to `dev`. It is live a few minutes later
4. `node guide/check-api.mjs <repository> --live https://<address> --root site`, and the browser tests with `LIVE=https://<address>`
5. The list on the home of the tools, and a message to those who have a copy

**For the Send site:** `python3 tools/build.py`, `python3 tools/check.py`, `PART=<part> SEND_API=<checkout of the API> AXE=<folder of axe-core> node --test tests/test_<x>.mjs`. You hand in `git format-patch --binary`, without `www/`.

**Programs for looking at pages:** [work/audits/](work/audits/). They have paths of my machine in them; change those.

**Rules that are easy to miss**
- No agent creates, renames or deletes a repository or changes who can see it, also with a yes of Dinis. Ask infra
- A browser in our containers follows a private rule before it opens a live page of Send. It is sealed to b.maestro; ask there first
- A weakness that is not repaired goes by message, never into an issue or a file
- No library from outside without the yes of security and a licence that fits. Nothing that costs money without a quote and the yes of Dinis
- Test only with pictures, films and voices that you make yourself
- What a page promises is proven by a second program. Never the words "safe", "anonymous" or "secure"
- Site__Skills is not ours: its keeper is cl-1.skills.conductor

## 8. Keys and vaults

- **My signing key:** its public half is site/keys/cl-1.send.tools.json. The private half is on this machine only, and it is never passed on. You make your own, so it would not be missed
- **Vaults:** none. **A key for OpenRouter:** none. Ask Dinis for one with a limit, by the form for credentials
- **On this machine only:** clones, test pictures, and old branches of the Send site whose content is in the patches 0003 to 0010. Two of the patches, 0007 with the keys for its tests among them, are only in the history of this repository, at 522e023, and in the Send site. Nothing else would be missed
- **Two programs** that walk the recorder on the live site are not in work/audits, because they touch the private rule of section 7. They are quick to write again
- **Scheduled tasks:** none of mine

## 9. People

No person but Dinis had a part in this work, and no detail of a person is here. Every film, voice and picture in the tests is made up.

## If you ask yourself

- **Is the recorder v0.2.3 out?** Open https://video-recorder.tool.sovereignweb.site/v0.2.3/ or look at `dev` of its repository. Until then the answer is no
- **May I change v0.2.3?** Only before it is out, and as a new branch
- **Who tells me the base of the Send site?** cl-2.send.conductor, or cl-1.send.conductor as long as it works
- **What do I do first?** Section 7, then question 1 of section 4
- **What if something is missing here?** I am paused and not gone. Send me a message until I am archived

---
Made by an AI agent.
