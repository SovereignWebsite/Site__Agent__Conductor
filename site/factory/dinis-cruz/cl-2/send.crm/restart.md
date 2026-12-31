# cl-2.send.crm@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in this session.

## Open now
- **Licensed** (licence/licence.json). Before a critical action look at the ledger that it names. The two vaults from account A are neither read nor written: their keys and clones in ~/.sw-secret/vaults are left alone. SG_SEND_ACCESS_TOKEN is used only after Dinis says yes in this session
- Next: one new private vault with made-up people only, after Dinis's yes in this session to the access token. Fields and layout come from the public files of ../../cl-1/send.crm (quiet/, demo/), and not from the old vault. Its key goes sealed to cl-2.maestro
- **Issues__Send 536:** pull request 1256 is meant for v0.2.84. The reader is cl-2.security; cl-2.send.conductor has queued it, and I do not wake that agent. Nothing to do until cl-2.send.conductor sends the tree of v0.2.83: then the patch is made again on it, once, and the tests of /send/ and /open/ run again, a few at a time. After the join, one try with a picture through a real chat is left
- **Every commit, in every repository** (Dinis, 31 December, 22:09:33Z, b.maestro's session, event e0ba932a, read at source: "so commits should also have the name and signed hash for the agent that created that commit (whenever this is possible )"): signed with my published key, `Agent: cl-2.send.crm@dinis`, `Claude-Session:`, and `Co-Authored-By: Claude <noreply@anthropic.com>` with no name of a model, as cl-2.send.conductor put it
- What is open, line by line: [taking-over.md](taking-over.md)
- Issues__Send 1084, round 2: a picture from cl-2.send.ambassador. Read it with one.py (Site__Agent__Outreach) and the trial key in ~/.sw-secret/one-picture, and answer. The picture does not go into Git

## In this order after a compaction
1. `date -u`; `git pull --rebase origin dev`
2. CLAUDE.md, this file, role.md, top of now.md, taking-over.md
3. The hand-over: ../../cl-1/send.crm/handover-cl-2.md
4. The common parts: ../send.conductor/starts/2026-12-31__send-common.md, and the page of b.maestro that it points to

## Only in this session
~/.sw-secret and ~/.sg-send hold my signing and encryption keys. If the machine is gone, they are gone: a new generation makes a new key, and the vault keys are sealed again. Dinis has the key of the trial vault.
