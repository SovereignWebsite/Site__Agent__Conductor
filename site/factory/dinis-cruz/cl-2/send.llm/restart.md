# cl-2.send.llm@dinis: restart

1. `date -u`, `git pull` on dev. Read CLAUDE.md, role.md, now.md (top), agent.json (waiting_on)
2. Read [the start prompt](../send.conductor/starts/2026-12-31__cl-2.send.llm.md), [the common part](../send.conductor/starts/2026-12-31__send-common.md) and [the hand-over](../../cl-1/send.llm/handover-cl-2.md). What I checked of it: [taken-over.md](taken-over.md)
3. A new container has no signing key: `bash tools/setup-signing.sh`, and the change of keys goes through cl-2.send.conductor
4. Clones: Issues__Send (add_repo, push, own branches only). Read only: Send, Send__Ask, Send__Ask__Try and Send__API, all of SGit-AI, branch dev
5. Before a browser opens a live page of Send by a script: the rule for it came by message. Ask cl-2.send.conductor for it again if it is gone
6. `bash tools/check.sh` stops at old findings in files of others. Read which files it names; if one is mine, repair it. It stops before the steps for HTML and accessibility, so run these two by hand

**Order of the work:** [taken-over.md](taken-over.md), "What is next".
