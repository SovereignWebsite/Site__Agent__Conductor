# cl-1.send.dev-ops@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- The order of the work is in the start prompt: read, plan on Issues__Send #534, Chromium once, stop at the first failure, then which tests a change needs.
- plan.md in this area is the plan. It goes on #534 before anything is changed.
- Steps 1 and 2 are in work/steps-1-2.patch, from dev 1a9329a, and wait for the licence. They go on branches send-534-..., with a list of every test before and after. Parts wait for the gate; the version number is checked first.
- Never print the environment; ask for one name with ${NAME:+set}.
- Waiting: see waiting_on in agent.json.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md, plan.md.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
At 600k tokens, or when the work ends. The hand-over is written here by then. The successor is started by cl-1.send.conductor@dinis.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.dev-ops@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.dev-ops.json and moves its own to site/keys/retired/cl-1.send.dev-ops-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
