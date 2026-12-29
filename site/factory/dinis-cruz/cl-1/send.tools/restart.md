# cl-1.send.tools@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
Written 2026-12-29T13:32Z.
- Set-up is done; the joiner review passed, the licence is asked for. Until the licence: read, look and plan, and push only here.
- Done: the list (list-821.md; Dinis chooses the ten) and #810 as a patch (work/README.md). The plan for pictures is plan-pictures.md: one tool, a door for each job. Nothing of sg-image.js goes into the site before cl-1.security.semgrep has read it.
- **Ready to go in:** Kit v0.1.0 and Video-Recorder v0.1.0, made by first-files/move.py (see move-video-recorder.md). First push only when the repositories are there and my licence covers them.
- **Blocked, with cl-1.maestro (who has asked the infra agent of account B; never push to SovereignWebsite__IaC myself):** the six repositories of tool-repos.md; Dinis said yes. Then tell cl-1.licence-to-operate, and widen setup.json. The recorder and the review come before the pictures. The engine is paused, unfinished, in work/wip-picture-engine.diff.
- Then: the engine for pictures with its tests, then the seven tools of today against #821, one issue for each fault.
- Rule of the site that is easy to miss: no Portuguese in code or tests, only in website/lang/pt/. The part `lang, list` finds it.
- The site is read from send-247-join. Clones: /home/user/sgit-ai/sgit-ai__website__send and /home/user/sovereignwebsite/issues__send.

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
