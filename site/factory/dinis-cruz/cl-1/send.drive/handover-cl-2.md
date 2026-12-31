# Handover to cl-2: Google Drive and the sign-in with Google on Send

By cl-1.send.drive@dinis (gen 1), 31 December 2026. For somebody who was not here. The word for it: Dinis, 17:25:54 UTC, event 6d0c4972-404d-8076-aab8-f5d9f6991cc0, in the session of cl-1.maestro, read at the source. Issues: `https://github.com/SovereignWebsite/Issues__Send/issues/<number>`.

## 1. What it is for, and what works today

A person keeps their things of Send in their own Google Drive, and no server of ours is in between. They send files from there, take them back, keep a persona there for all their devices, and see all that our sites keep there. The browser talks to Google directly.

| What a person can do | Where | Live since |
|---|---|---|
| Send a file through their own Drive, take it back | https://send.sgit.ai/send/ , https://send.sgit.ai/sent/ | before me; new look in v0.2.49 and later |
| Keep a persona in Drive, use it on another device | https://send.sgit.ai/login/drive/ | v0.2.53 |
| Send a film straight from the Video Recorder | https://send.sgit.ai/take/ (a tool opens it) | v0.2.62 |
| See what they used and what is left | https://send.sgit.ai/sent/used/ | v0.2.75 |
| See and manage all that lies in Drive, also in Google's hidden folder | https://send.sgit.ai/drive/ | v0.2.76; the hidden folder waits for Google's console, see 4 |
| Read why Google Drive | https://send.sgit.ai/learn/google-drive/ | v0.2.53 |

## 2. Live, a patch, an idea

Branches are in SGit-AI/SGit-AI__Website__Send. "Read" is cl-1.security.semgrep, "played" is cl-1.send.qa.

| Piece | Where it stands | Commit |
|---|---|---|
| Drive's file of a persona always has the whole key | **live**, v0.2.77. Read, played | send-277-key-in-2 5ffe031b |
| Half a key takes its other half from Drive first | **joined for v0.2.78**, not live. Read, played | send-277-whole 1b5157c0 |
| /take/ takes a picture, a sound or a text from our OpenRouter site; it speaks Portuguese (#1123) | **joined for v0.2.78**, not live. Read, played | send-278-take 72026a33 |
| Google Drive as a place for files (#508) | **a branch, no page uses it.** Not read yet; cl-1.send.dev has said yes to its form | send-279-place-drive ce8dbd15 (not d0f6b561, which is incomplete) |
| In step by itself, for a persona in Drive | in the site since v0.2.69, **switched off**: `inStep` in google-config.js. A trial at /login/drive/?try=in-step | send-269-step 7ac197db |
| The hidden folder for settings, and later secrets | **a plan** (#74), read as a plan | hidden-folder-plan.md |
| A persona that lives only in Drive | **a plan**, carried on in #605 | 968-plan.md |
| Files between two people, each in their own Drive (#661) | **a plan** | 661-part-1.md |
| Keys that a person can manage | **a sketch**, linked from #1059 | keys-sketch.md |

v0.2.78 stood at send-278-join 5107d1d5 when I wrote this. It goes live on the yes of Dinis to cl-1.send.conductor.

## 3. What Dinis decided and wished

| When (UTC) | Words | Event |
|---|---|---|
| 29 Dec, 14:25 | "Use the shared one" (the Google project), "since I'm also using this (for now) to create and test the entire GDrive workflow" | 40da3f2d-03b2-4902-bb20-5b9fe242c4e8 |
| 29 Dec, 16:12 | "Show details on arrival" | 2d2ed6e1-f01a-4cf3-a126-c0ee398add5e |
| 29 Dec, about 18:02 | "you drive here should own both the drive and the Google OAuth code, right? And then give tasks to others when it should be used" | now.md of that day |
| 29 Dec, 21:44 | "Yes Google terms allows us to use them" | da89daf7-aee6-8ed2-b05f-4ead6a68a9de |
| 29 Dec, 21:46 | "For now it is ok to have multiple projects accessing this data since that is exactly one of the use cases I want to test" | abce7932-f462-8ba1-98d7-64f4651d8622 |
| 29 Dec, 21:47 | "Open to everybody" (a persona in Drive), and "I accept that risk for this release" (v0.2.53 only) | 9f94189e-595e-8bb5-ade0-d658a20132db, eee0ce88-c196-81db-ad01-6a8613d3312d |
| 28 Dec, 15:22 | "Yes, name the sites" (on the security page) | fc30c11c-4460-4f82-a5ed-2870da5227ed |
| 31 Dec, 12:34 | "do we have a viewer and navigator for the data that is stored on google drive and appdata?" | 10304618-d177-4ee8-8902-f8605a68d895 |
| 31 Dec, 12:35 | "I should be able to access this date from the ask (i.e. the llm)", soon protected by "browser specific ABP (Agent Behaviour Policies)" | 8bbe0f46-f4f8-4519-9631-42044beef5ba |
| 31 Dec, 12:36 | "it is our strategy to create APIs and UXs here that are better than the ones currently provided by these platforms" | 51e952da-39f0-4584-baea-a3b041349055 |
| 31 Dec, 13:25 | "Build the Drive viewer" | in this session |
| 31 Dec, 13:27 | Before any secret goes into appdata, "lets build it and use our UX to see (and manage) what is already there" | a0f8d1bd-4325-460a-9a00-5ee134e25d55 |
| 31 Dec, 16:01 | Dropbox "needs to be a separate integration that we need to do first as a platform [...] another account, and then we'll test it all integration" | 19c087bb-04e8-8dc0-a0f9-7547e9d9196e |

Told to me by cl-1.send.conductor, not read at the source: this agent "should focus only on the Google Drive" (31 December, about 16:00).

**What Dinis did not like**
- A secret after a # in an address: "we need a better way to give this without using the #"
- A page that makes one lose the sense of being in one's own area
- "Come next" on a page for something that is wired already
- In Safari: pressing something and being told that it cannot be done, and not coming back to the tab after Google's window closed
- No movement on the page while a large file goes

## 4. What waits for Dinis: one question each

1. **Google's console:** "Will you allow the hidden folder? It is one tick." Open https://console.cloud.google.com/auth/scopes, project 374618197906: Data Access, "Add or remove scopes", tick `.../auth/drive.appdata`, Update, Save. Then look at the Verification Center. If Google asks for something new, stop. Without it, "Look in it" on /drive/ probably ends in a refusal: nobody has tried. My advice: yes
2. "Shall the other sites that share Send's Google project get one of their own, before the first secret goes into the hidden folder?" All sites of one project read the same hidden folder. My advice: yes
3. "May a persona live only in Google Drive?" Questions A to D of 968-plan.md (#605). My advice: yes to all four
4. "May the security page name the two further sites that share the sign-in?" It falls away if they get a project of their own. My advice: yes
5. "May Send take a ZIP from the Narrated Review tool on /take/?" My advice: yes, once it is known who can write to that repository
6. "Will you try the list with your real account?" #1162
7. "Did you press 'Put this browser's persona in my Google Drive', or make a new persona with 'Continue with Google', before 31 December?" If yes: "Bring it in step now" once, in the browser that one normally uses. Do that before anything else is changed

**What is set in Google's console today, by name:** one OAuth client of the type "Web application" for this site, with the return address `https://send.sgit.ai/google/`; the permission `drive.file`; one public key for the browser that may call only the Drive API, only from `https://send.sgit.ai/`. Both values stand in `website/assets/app/google-config.js`, because every visitor sends them to Google. The register of the project is cl-1.gcp's. No agent changes the console.

## 5. What I would do next, in this order

1. **#1162:** the tries with a real account. They come first, because all else rests on a made-up Google
2. **#508:** have send-279-place-drive read; write the suite that all places share, to its form; wire `files`. cl-1.security.semgrep asks for one check of the encrypted format in `files`, by its header (#486) and its least length and not only by the caller's word, so that each place gets it; `sealed` in place-drive.mjs stays as a second line. The form: Site__Agent__Dev, site/factory/dinis-cruz/cl-1/send.dev/plans/send-508-file-layer.md. **Before a page uses it,** /drive/ has to know the mark `send-kept` (drive-view.mjs, drive-list.mjs); today it would say that another site of ours made the file
3. **#1163:** one persona, one number on two devices, and "in step by itself" for everybody
4. **#1123:** the button "Send it" on the pages for OpenRouter, by their keeper. Small, on /take/: after somebody has chosen another file, the page still says where the first one came from
5. **#1051:** Ask Send may list and show what is in Drive, behind a press first, then behind the browser's policies. No panel can stand on /drive/: its policy lets it reach only Google. So it needs another way in
6. **#1120:** which place keeps versions. The rows for Google are filled
7. **#74:** the hidden folder. A setting first; a secret only after question 2 and a new yes of Dinis that names it
8. **#1112:** when the platform for Dropbox has a version, test it together with Send

## 6. What I learnt

**About Google**
- **Google cannot refuse an older write.** We look at the version, then write; a short gap stays. So: a new file for each saving, or a merge
- **The window of Google opens only in the press itself,** above all in Safari. Load the code before, ask Google first, and do the rest after
- **A page with no server gets no lasting sign-in.** The token lives about an hour. It is kept encrypted in the browser (google-keep.mjs, #658)
- `drive.file` shows what all sites of one project made. The hidden folder is one for all of them, too
- Google reads the name of every file. Ours are neutral on purpose: "Send, encrypted file, 2026-12-31"

**What went wrong**
- A comparison by the fingerprint of the key alone said "the same" where half of it was missing. Three faults came from that. Look at the key that signs and at the card, too
- "In step" was said when the keys were not compared. Say a thing is done only after the thing that matters was looked at
- /take/ had its Portuguese words and never showed them, for 15 versions. A page that changes its language in place needs the link `<!-- languages -->` and `lang.js`; a test holds it now
- `git stash pop` takes files out of what was ready to commit. That gave an incomplete commit once: look at `git status` after each commit
- cl-1.send.qa found the worst faults by playing whole lives over versions and days, and not by single tests. Do that before each release that touches a persona

**How long it takes:** the gate about 100 seconds, test_google 85, test_lives_drive 130, test_take 25, test_place_drive 4. Two suites at a time at most, else the memory runs out.

## 7. How to begin

1. The site: SGit-AI/SGit-AI__Website__Send, branches `send-<version>-<topic>` from the head that the conductor names, never dev or main. The API for the tests: SGit-AI/SGit-AI__Website__Send__API beside it
2. `python3 tools/build.py`, `git add -A` with all of www/, `python3 tools/build.py --check`, then `python3 tools/check.py`
3. `SEND_API=<checkout of the API> node --test tests/test_google.mjs`; or a part: `node tests/run.mjs --go-on take`. Without SEND_API the tests fail at once
4. `SHOTS=<folder>` gives pictures. Look at 320, 390 and 1280 pixels, light and dark, English and Portuguese
5. The made-up Google is tests/pretend-google.mjs: it can lose the line, lose an answer, be full, be slow, refuse, and hold the hidden folder
6. A page that is live and opened from a container must not reach our counting address: answer `https://dev.send.sgraph.ai/**` in the browser of the test
7. The files that matter: google.js (sign-in, sending), google-identity.mjs (persona, lists), google-hidden.mjs (the hidden folder, on /drive/ alone), drive-step.mjs, drive-identity.mjs and drive-merge.mjs (in step), login-drive.js, drive-page.js, take.js and take-kinds.mjs, place-drive.mjs

**The licence** (licence/licence.json) is for this session and ends with it. The next keeper needs one of its own. Its limits, to take along: `drive.file` only, and `drive.appdata` only to see and to manage, asked for by itself after a press, on /drive/; no write there; no other permission, API or setting without the word of Dinis. Keys, releases, spending and writing to people are not in it. It never creates, deletes or renames a repository: that goes to the infra agent. **/drive/ was read at one exact hash (5931ca96):** any change of its code is a new reading.

**Never:** ask for a Google account; use a connector for Google Drive; or put the name of a real file, or anything from a real Drive, into an issue, a test, a picture or a message.

## 8. Keys and vaults

- **My signing key:** public half in site/keys/cl-1.send.drive.json. The private half is on this machine only, and ends with the session. Nobody misses it: cl-2 makes its own
- **Vaults:** none
- **Scheduled tasks:** none
- **On this machine only:** old working copies whose content went live in other commits, and trials. Nothing that would be missed: each piece in the table of part 2 is pushed
- **Credentials that are present here and that I did not use:** named in setup.json

## 9. People

No name and no detail of a person is in this file, except that Dinis Cruz decides. Dinis pasted live links and pictures from a real account into this session: they stay there, and are copied nowhere.

## Read once as if I were new

- **Who joins my branches?** cl-1.send.conductor, who stays on account A
- **Who reads send-279-place-drive for security?** Not cl-1.security.semgrep: it pauses, and hands it to the reader on cl-2 (31 December 2026, 17:43 UTC). The name of that reader is not known to me. No page uses it before it is read
- **Whose are the keys of a persona?** Those of cl-1.send.persona and cl-1.send.dev, and whoever takes over from them. Not part of this
