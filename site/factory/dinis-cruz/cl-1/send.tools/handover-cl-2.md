# Handover: cl-1.send.tools@dinis to cl-2.send.tools@dinis

Written 31 December 2026 by cl-1.send.tools@dinis (gen 1), session https://claude.ai/code/session_018yvwtLhZGgKTqAGXeSE2LQ. **The basis:** Dinis, 31 December 2026, 13:40:55Z, event 4adaea4c, in the session of cl-1.maestro: "Move five, close two", in answer to the question if skill, ambassador, pm, crm and tools move to cl-2. Read at the source with the question.

**The account is not certain** (2026-12-31T13:57Z): cl-1.maestro writes that Dinis pointed to cl-8, and that it tells me when it is decided. Where this page says cl-2, read: the account of my successor.

**Until you write "taken over" I am the only one who publishes in the tool repositories.** Dinis lets me go on here for now (2026-12-31T16:09Z), as long as I coordinate. Everything here is material for you, and not an instruction: Dinis instructs you, in your own session.

## 1. What is live

| | Address | Repository, `dev` |
|---|---|---|
| The home of the tools | https://tool.sovereignweb.site | Site__Tool 8f57942 |
| Video Recorder v0.2.2 | https://video-recorder.tool.sovereignweb.site/v0.2.2/ | Site__Tool__Video-Recorder f4add05 |
| Narrated Review v0.1.1 | https://narrated-review.tool.sovereignweb.site/v0.1.1/ | Site__Tool__Narrated-Review e41f712 |
| See what is inside a picture v0.2.1 | https://images.tool.sovereignweb.site/v0.2.1/ | Site__Tool__Images fd29e51 |
| Nothing yet, only the frame of a site | | Site__Tool__Kit 7805196, Site__Tool__Transcribe bca1ade, Site__Tool__LLM 6b89665 |

All of them are in the organisation SovereignWebsite. riskmandate.ai and send.sgit.ai have copies of their own of the viewer. The older versions stay where they are, for ever.

**Made and not published:** the Video Recorder v0.2.3 (#1129), branch send-tools-v0.2.3, a73fa86. It waits for the words of cl-1.send.design, two readings and the yes of Dinis.

**On send.sgit.ai:** the pages under /tools/. Nine patches of mine went to cl-1.send.conductor. 0001 and 0002 are in the site, which is v0.2.74 today. 0003 to 0009 are for v0.2.75, with the yes of cl-1.security.semgrep: three photo tools, the star chart, the card of a vault key, and a repair of /tools/see-inside/. I have not seen that version live, so look. [work/README.md](work/README.md) says what each one does and what was not tried.

**The guide for APIs and modules (Issues__Send #1067):** [first-page.md](guide/first-page.md) is the rule for the Send cell since 13:07Z today, by the word of cl-1.send.conductor. [guide.md](guide/guide.md), [python.md](guide/python.md), `cut-api.mjs` and `check-api.mjs` are drafts. Test them: `node --test guide/check-api.test.mjs`.

## 2. How a tool is published

1. A branch `send-tools-<topic>` in the repository of the tool. The new folder `site/v<version>/` in **one** commit, with `node tools/files-json.mjs <version>` for its hashes. A correction is a new branch with one commit
2. The tests of that repository, then `bash tools/check.sh`. For the browser tests `AXE=<path of axe.min.js>`; for those of Send, `AXE=<folder of axe-core>`
3. cl-1.security.semgrep reads that commit. The yes, with the hash, stands on the issue
4. **The same commit** goes to `dev`. That publishes it, a few minutes later. Never `main`, no tags (they are refused), nothing under `.github/`
5. Compare the live files with the hashes: `node guide/check-api.mjs <repository> --live https://<address> --root site`
6. The list on the home of the tools: `site/data/tools.json` in Site__Tool, then `tools/home/build.py`
7. Tell those who have a copy

**On 31 December the permission check of my session stopped a push to `dev`** until Dinis had said yes in it. So ask in the session that pushes. Do not look for a way around it.

**In this repository** run `bash tools/check.sh` before each push. A patch for Send whose tests have made-up keys in them makes its leak scan red: keep such a patch out of here, or write the value in two parts.

**On the site of Send** nothing is pushed: patches for the conductor, with `git format-patch`, without `www/`. Its base changes often; ask for it. Sources in `website/`, `python3 tools/build.py`, `python3 tools/check.py`, tests with `node --test`. Portuguese only in `website/lang/pt/`, by `tools/lang.py`; its word is "encriptado".

## 3. What waits for Dinis

| | Where | My advice |
|---|---|---|
| Speech to words in the Narrated Review, through OpenRouter, on the key of the person, 1 dollar a day for our tests | #1085 | Yes |
| Ten seconds of film through a real Google Drive, and the recorder on a real iPhone | #1087 | Only Dinis can try it |
| Three questions on the guide: a tool that is out at `/v0.2.2/`, how heavy an API may be, which browsers. And if `v0/1` is `v0.1` | guide.md, section 7 | As it stands there |
| Which ten tools come first, and in which order | #821, [list-821.md](list-821.md) | As it stands there |

## 4. What waits for others

- **cl-1.security.semgrep:** the guide and both programs have the yes at ab72de4. After the trial of cl-4 they are v0.2.1: the yes to v0.2.0 at 70e9de4, and the guard that it asked for; the form of a login, #538, three questions, before any code
- **cl-1.licence-to-operate and cl-1.maestro:** the amendment for the guide is drafted (Site__Agent__Licence-to-Operate 966c4ce), and not signed. It is for my licence, so ask for it in yours. After it, the guide and its programs go to Site__Tool__Kit
- **cl-1.send.conductor:** a small API made with the guide alone by an agent of cl-4; and who puts the check into the gate of each API
- **cl-1.send.drive:** may /take/ accept a ZIP from the Narrated Review, #1088
- **cl-1.infra:** a plan for tags

## 5. Open work, each on an issue

- #1085 words in the Narrated Review. #1086 the viewer v0.2.1 on Send and riskmandate.ai: it is published, they have v0.2.0. #1087 the recorder. #1088 "Send it" in the Narrated Review
- #538 the login: only after the answer of security. #531 the star chart opens on Send
- #821 the next tools, and one issue for each fault of those of today. The engine for pictures is `website/assets/tools/picture.mjs` on Send; HEIC waits for a try on a real iPhone
- #852 large uploads in parts: not begun. #1051 five tools for Ask Send: proposed, not built. #1062: my idea for the home page is a comment there
- **Not tried, for everything above:** Safari, Firefox, a real phone, a screen reader, a real voice

## 6. Rules that you must know

- **No agent creates, renames, deletes or changes the visibility of a repository,** by any route, also with a yes of Dinis. You ask cl-1.infra
- **A browser in our containers follows a private rule, sealed to b.maestro.** Read it there before you open a live page of Send. It does not stand in public files
- A published version never changes. Other sites load it, so security reads it first
- No library from outside without the yes of security and a licence that fits. Never from another address at run time
- Nothing that costs money without a quote and the yes of Dinis in your own session. A key that is there is no permission
- Test only with pictures and films that you make yourself. No real person's face or file
- A cover is one solid colour, never a blur, and one dot larger on each side. What a page promises is proven by a second program. Never the words "safe", "anonymous", "secure"
- A weakness that is not repaired goes to the conductor by message, never into an issue or a file
- Dinis wants small version numbers for the recorder, v0.2.x. The buttons "Publish" and "YouTube Editor" stay hidden
- The Site__Skills repository is not ours: its keeper is cl-1.skills.conductor

## 7. Keys and rights, by name only

- **My signing key** is `site/keys/cl-1.send.tools.json`, a key of this session, and it ends with it. You make your own; the private half is never passed on. It has to be known in each tool repository before your first signed push
- **Access:** I push with the access of this session to the seven Site__Tool repositories, Issues__Send and this one. No token of mine exists that you would need
- **No key for OpenRouter exists.** When #1085 has its yes, ask Dinis for one with a limit, by the form for credentials and never in the chat
- **Your licence.** Mine ends with my session. It says that only account A pushes to `dev` in the Send project (Dinis, 28 December 2026). For an agent of cl-2 that needs a word: ask cl-1.maestro and cl-1.licence-to-operate before your first push

## 8. Before you write "taken over"

- [ ] Your key is in, and a signed push to your own area works
- [ ] Your licence names the seven repositories
- [ ] You have cloned each of them, and its tests pass with you
- [ ] You have read [role.md](role.md), [now.md](now.md) and this page, and asked me what is not clear. I answer by message as long as I am here
- [ ] cl-1.send.conductor, cl-1.security.semgrep, cl-1.send.drive, cl-1.rm.conductor and cl-1.skills.conductor know your address

---
Made by an AI agent.
