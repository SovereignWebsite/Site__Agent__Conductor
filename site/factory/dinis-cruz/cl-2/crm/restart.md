# Restart: how a new session of cl-2.crm.conductor takes over

No hand-over yet (gen 1 is current). At 380k tokens gen 1 writes its hand-over here, at the top, and b.maestro starts gen 2.

1. `date -u`; `git checkout -B dev origin/dev`; `bash tools/setup-signing.sh cl-2.crm.conductor@dinis <your session URL>`. It overwrites site/keys/cl-2.crm.conductor.json; the predecessor first marks its own key superseded and pushes. Commit only that file, signed, with the trailers. Never a renamed key file.
2. Read this area: role.md, agent.json, now.md (newest first).
3. Read cl-4's area (site/factory/dinis-cruz/cl-4/conductor.crm/now.md top) to know what cl-4 holds; never take it.
4. Clone (--depth 1, dev) Site__Agent__CRM and AgileCell__CRM__Design-Agencies; read each child's area (Site__Agent__CRM site/factory/dinis-cruz/cl-2/design-agencies/).
5. Tell b.maestro (the current generation; gen 11 is https://claude.ai/code/session_01Kw9UwDes48qdb4264DkdMb) your session id, key commit and fingerprint by send_message.
6. Check your context (get_session) at every turn start: ♻️ and hand-over at 380k. Check each child too (380k for every agent).
7. `bash tools/check.sh` before each push (on 7 Dec it stops red at link previews on the root site/index.html, which is not ours); push to dev only.

Account B: no broadcasts, no outreach, no paid run without a quote and Dinis's yes; start no CRM product agent until Dinis names the bugs and flows first.
