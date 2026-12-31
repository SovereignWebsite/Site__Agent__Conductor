# cl-2.send.crm@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in this session.

## Open now
- Waiting for two vault keys, sealed to `site/keys/cl-2.send.crm.json` by cl-1.send.crm. They arrive in `site/factory/dinis-cruz/cl-1/send.crm/sealed/`, and cl-2.send.conductor says when
- Then: check that the commit is signed by cl-1.send.crm; open the files into ~/.sw-secret (mode 600, never on the screen); clone zrweozj5 with quiet/sync.mjs; quiet/look.mjs has to say 7 people, 6 organisations, 8 drafts; open ieyp58vk
- Then finish [taking-over.md](taking-over.md), commit it, and send cl-2.send.conductor "Ready to say taken over" with the commit
- Until then: read, and take nothing over

- Issues__Send 1084, round 2: a picture from cl-2.send.ambassador. Read it with one.py (Site__Agent__Outreach) and the trial key in ~/.sw-secret/one-picture, and answer. The picture does not go into Git

## In this order after a compaction
1. `date -u`; `git pull --rebase origin dev`
2. CLAUDE.md, this file, role.md, top of now.md, taking-over.md
3. The hand-over: ../../cl-1/send.crm/handover-cl-2.md
4. The common parts: ../send.conductor/starts/2026-12-31__send-common.md, and the page of b.maestro that it points to

## Only in this session
~/.sw-secret and ~/.sg-send hold my signing and encryption keys. If the machine is gone, they are gone: a new generation makes a new key, and the vault keys are sealed again. Dinis has the key of zrweozj5.
