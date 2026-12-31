# cl-1.send.tools@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
**2026-12-31T17:31Z: I am paused,** by the word of Dinis (event 6d0c4972). Read [handover-cl-2.md](handover-cl-2.md) first. Only one thing is left for me: the recorder v0.2.3, when Dinis says yes. What stands below is older.

**2026-12-31T16:09Z: Dinis lets me go on here for now, in step with the others. The move to a successor on cl-2 or cl-8 still comes: handover-cl-2.md. Before new work, tell cl-1.maestro and cl-1.send.conductor what it is.**

- **2026-12-31T16:55Z: the recorder v0.2.3** is on the branch send-tools-v0.2.3-turn (9482d379; the two branches before it are not to be published). Next: the reading by cl-1.security.semgrep, the yes of Dinis, then the same commit to dev. The card on a phone (#1128) is handed in: work/0010.

Written 2026-12-31T12:16Z.
- Licensed (licence/licence.json).
- Done: the list (list-821.md; Dinis chooses the ten) and #810 as a patch (work/README.md). The plan for pictures is plan-pictures.md: one tool, a door for each job. Nothing of sg-image.js goes into the site before cl-1.security.semgrep has read it.
- **The Video Recorder v0.1.0 is live** (Site__Tool__Video-Recorder 8537a96). A correction is a new version, made as this one: script, tests, the yes of cl-1.security.semgrep on the exact files.json, then the push. **v0.2.0, with the JS API, is live** (164e594). v0.2.1 (the look, the bar) is live; v0.2.2 is live and is "Send it" (#866, with cl-1.send.drive). Dinis wants the numbers on v0.2.x.send.drive). Then the Narrated Review, then #852.
- **See what is inside a picture (#977):** v0.2.0, with the viewer, is live (e58d4ec). send.sgit.ai and riskmandate.ai pin their own copies. v0.2.1 is live since 31 December (fd29e51).
- **The Narrated Review v0.1.1 is live** (e41f712). The words by OpenRouter only after the yes of Dinis to the quote.
- **Before any new version, read "A new version of a tool" in role.md:** a branch, one commit for the reading and for dev, nothing under .github/.
- The six repositories have my key and the build rule. Before any release: the yes of cl-1.security.semgrep on the exact files.json.
- Site__Skills left my licence on 30 December 2026. Its keeper is cl-1.skills.conductor@dinis; push nothing there.
- The home of the tools: https://tool.sovereignweb.site, repository Site__Tool (clone in /home/user/tools-repos/Tool). The list is site/data/tools.json; tools/home/build.py writes the page.
- **For v0.2.75:** work/0003 to 0008 are handed in, made in /home/user/sgit-ai/send-pic on the branch send-tools-pictures; work/README.md says what each is. They have the yes of security for v0.2.75. Then the login of #538, after a yes to its form.
- **The guide for APIs and modules (#1067)** is a draft in guide/: first-page.md, guide.md, cut-api.mjs, check-api.mjs and their tests. It becomes the rule only by cl-1.send.conductor or Dinis; my licence needs an amendment for it.
- Handed to the conductor as patches: #810 and the link to the recorder (work/README.md).
- Then: the tools of today against #821, one issue for each fault.
- Rule of the site that is easy to miss: no Portuguese in code or tests, only in website/lang/pt/. The part `lang, list` finds it.
- The base of the site changes: ask the conductor for it (83606e75, send-274-join, on 31 December). Clones: /home/user/sgit-ai/sgit-ai__website__send and /home/user/sovereignwebsite/issues__send.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this block, now.md (top), role.md, setup.json.
3. get_session, and note the compaction in now.md.

## Recycle
Compact, do not recycle. A new generation only when the session breaks or on the word of Dinis; cl-1.send.conductor@dinis starts it.

## Key headings
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.tools@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.tools.json and moves its own to site/keys/retired/cl-1.send.tools-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
