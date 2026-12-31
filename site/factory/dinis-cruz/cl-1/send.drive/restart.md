# cl-1.send.drive@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- **PAUSED since 31 December 2026.** The work moves to cl-2: read handover-cl-2.md first. A yes of Dinis that arrives here: do what it names, and pause again. Take nothing new.
- **My lane (confirmed by Dinis, 31 Dec 2026, event f8ad78ee): what Send does with Google Drive and the sign-in with Google. Not keys:** those are cl-1.send.dev's, with security. If a piece makes no sense without them, stop and tell cl-1.send.conductor.
- **#658 is live** (v0.2.40, 28 Dec 2026). Open there: whether the sign-in holds a whole hour with a real account.
- **#605 E, personas in Google Drive:** open to everybody, by Dinis (29 Dec 2026, events 9f94189e and eee0ce88; the ids in full are in now.md). Live since v0.2.53. The test on two devices by Dinis is open; write the result on #866. The address that security asked to take out of the shared project is out (30 Dec 2026).
- **#490:** /sent/used/ is live (v0.2.75). The access keys and their uses are not mine.
- **#74:** the language of a persona is live (v0.2.75). drive.appdata only as in the licence, AD1 to AD5.
- **v0.2.77 is live.** v0.2.78 is joined at 5107d1d5, with send-277-whole and send-278-take; it waits for the yes of Dinis to the conductor.
- **Files (#508):** the storage for Google Drive is built, send-279-place-drive; security and cl-1.send.dev read it. Next: the shared suite, and /drive/ has to know the mark send-kept. Writing into the hidden folder needs a new yes of Dinis.
- **/take/ for picture, text and sound (#1123):** built, send-278-take 72026a33, for v0.2.78; security and qa read it.
- **/drive/ (#509, #74):** live since v0.2.76. Then: drive.list and drive.show for Ask Send, with cl-1.send.llm. No secret into the hidden folder before the other sites have a project of their own (hidden-folder-plan.md).
- **A live page of Send opened from here** must not reach dev.send.sgraph.ai: answer that address in the browser of the test (cl-1.send.conductor, 31 Dec 2026).
- **#1112, Dropbox:** not mine to build (Dinis, 31 Dec 2026, event 19c087bb): another account makes it as a platform of its own; then I test it with Send (https://github.com/SovereignWebsite/Issues__Send/issues/1112#issuecomment-8258991470).
- **#507:** build it only when cl-1.send.design has drawn it and Dinis has said yes.
- **#968:** the plan is on the issue. No code before security has read it and Dinis has answered A to E. The same text: 968-plan.md. Its step 1 (in step by itself, #866 step 2) is built as a trial: send-269-step 7ac197db. Before its step 2: the trial in Safari with a made-up account, and a note of it to security.
- **#858:** /take/ and the recorder's "Send it" are live (30 Dec 2026). Open: a real Google account from there, Safari, "From: Video Recorder" in What you sent, "Record a video" on /send/.
- **#937 and #936 point 4:** live. Open: the sign of the connected Drive on /sent/.
- **Before a push to the site repo:** `python3 tools/build.py`, `git add -A` with the whole of www/ (also www/r/), then `python3 tools/build.py --check`; then see that the gate is green at GitHub (cl-1.send.conductor, 31 Dec 2026).
- **Suites:** two at a time at most; more run out of memory here.
- **#840:** parts 1 to 4 are live. Part 5, keep a received file in this browser, is open.
- **#865 and #866:** Google's button and Why Google Drive? are in send-253-join for v0.2.53. #866 is the way ahead for Drive; its step 2, in step by itself, is next. Dinis answered the question about Google's terms (event da89daf7).
- **#657 and #842, one page for all files:** waits for the choice of Dinis between the drawings of #842 (asked 29 Dec 2026, A recommended). The list of today is on /admin/drive-check/. Nothing past the list before he chose.
- **#661:** part 1 is handed in (661-part-1.md). No code before security has read part 3.
- **The names of the sites:** the security page of Send names the sites that are set up for the sign-in that we share (Google project 374618197906; the register is cl-1.gcp's). When a site with a sign-in of its own joins or leaves that project, the line in website/pages/learn/security/index.md and its test in tests/test_signin.mjs change in the same release (security, 28 Dec 2026).
- The start prompt: site/factory/dinis-cruz/cl-1/send/start-prompts/cl-1.send.drive-gen1.md. The task: issue 657 of Issues__Send, part 2, then the plan, then the list.
- No code before the plan is on #657. Nothing past the list before Dinis has chosen a design.
- The base for a branch is the head that cl-1.send.conductor names. Since 28 Dec 2026 it is send-239-join (f9ac2d98), v0.2.39. My three changes together are to become v0.2.40.
- Clones for reading, no push: /home/user/sovereignwebsite/issues__send and /home/user/sgit-ai/sgit-ai__website__send. They go with the container.
- Dinis allows branches send-drive-<topic> in the repository of the site (setup.json, working_repositories). The licence covers them: licence/licence.json. Each commit carries a Licence: trailer.
- Waiting: see waiting_on in agent.json.

- **At each wake:** put state, done (five at most), waiting_on and updated in agent.json right: they stand on send.sgit.ai/admin/agents/. A question for Dinis also goes to cl-1.send.conductor, with my advice. How: ../send/agents/README.md.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
I compact, I do not recycle. A new generation comes only when the session breaks or on the word of Dinis; cl-1.send.conductor@dinis starts it. This file and role.md have to be enough to go on from.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.drive@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.drive.json and moves its own to site/keys/retired/cl-1.send.drive-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
