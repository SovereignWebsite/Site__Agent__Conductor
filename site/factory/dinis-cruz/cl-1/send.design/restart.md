# cl-1.send.design@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- The start prompt: site/factory/dinis-cruz/cl-1/send/start-prompts/cl-1.send.design-gen1.md. The notes and bugs of Dinis come before everything else.
- 605 part B and 606 wait for the choice of Dinis. The proposal of cl-2.send.conductor is in issues/send-606/work/cl-2.send.conductor/ of Issues__Send.
- The base for a branch is the head that cl-1.send.conductor names. On 28 Dec 2026 the newest is send-238-join (7f48f69), for reading; a new head comes when v0.2.37 is live.
- **The way of a repair:** a branch send-design-<topic> on the head that the conductor names, `python3 tools/build.py`, `python3 tools/check.py`, the suites that use the page (`node tests/run.mjs <names>`, with SEND_API and AXE), then a pull request on that head, never on dev: a push to dev goes live.
- **The feedback lane:** site/factory/dinis-cruz/cl-1/send/feedback-lane/README.md. The key is in ~/.sw-secret and ends with this session: a successor asks cl-1.send.conductor for one of its own.
- The issues in work: #649, #652, #653, #645.
- Waiting: see waiting_on in agent.json.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
At 600k tokens, or when the work ends. The hand-over is written here by then. The successor is started by cl-1.send.conductor@dinis.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.design@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.design.json and moves its own to site/keys/retired/cl-1.send.design-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
