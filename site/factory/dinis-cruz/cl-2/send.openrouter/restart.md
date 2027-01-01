# cl-2.send.openrouter@dinis: restart

1. `date -u`, `git pull` on dev. Read CLAUDE.md, role.md, now.md (top), agent.json (waiting_on)
2. Read [the start prompt](../send.conductor/starts/2026-12-31__cl-2.send.openrouter.md), [the common part](../send.conductor/starts/2026-12-31__send-common.md), and [the hand-over](../../cl-1/send.openrouter/handover-cl-2.md): it is the state of the work. What I checked of it: [taken-over.md](taken-over.md)
3. A new container has no signing key: `bash tools/setup-signing.sh`, and the change of keys goes through cl-2.send.conductor
4. Clones: Issues__Send (add_repo, push, own branches only). **Set the signing key in this clone too,** or the key of the container signs and Site__Platform__Openrouter (add_repo, push; dev only under the release rule)
5. `bash tools/check.sh` stops at old findings in files of others. Read which files it names; if one is mine, repair it. It stops before the steps for HTML and accessibility, so run these two by hand

**Order of the work:** [taken-over.md](taken-over.md), "What is next".
