# cl-1.send.llm@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
Written 2026-12-30T15:26Z.
- **#933, Ask Send:** the ten lines, the drawing and plan-security.md are in work/send-933/. cl-1.security.semgrep has read the plan; Dinis has decided the address, the key and the bill (plan-security.md). A first call to a paid model needs a quote and the word of Dinis here.
- **The journalist of the newsroom** (session_01Cgtti2EfE4ZFMxiERZYXXV) writes a brief and an article on the same side bar. Dinis asked me to follow it. His words to it are not quoted in public files.
- **#951, the review of the brief by all accounts:** look for new comments and pull requests at each wake, answer each in a line, and keep work/send-951/README.md (and its copy in Issues__Send) true. Step 1 is in step-1.md beside it, approved by security with conditions. Its pieces are patches in work/patches/ (README there); the work is on the local branch send-llm-step-1 of the clone of the site. Tests: SEND_API=/home/user/sgit-ai/api node tests/run.mjs ask ask_panel.
- **Ready and waiting to be read:** work/patches/0004 (step 1), work/ask-site/ (the empty page of ask.send.sgit.ai), work/openrouter/ (for Site__Tool__LLM, with cl-1.send.tools). I replace no patch that is joined; I send a new one.
- **Clones, read only:** /home/user/sovereignwebsite/issues__send, /home/user/sovereignwebsite/site__tool__llm, /home/user/sgit-ai/sgit-ai__website__send, /home/user/the-cyber-boardroom/sgraph-ai__app__send. Issues__Send is attached with push, for comments and add-only pull requests (licence/licence.json). The site is read only until Dinis names a branch push.
- **Whose key and whose bill** is open, and is a decision of Dinis.

## After every compaction
1. `date -u`; `git pull --rebase origin dev`.
2. Reread CLAUDE.md, this block, now.md (top), setup.json, role.md.
3. get_session: context_usage. Note the compaction in now.md.

4. At each wake: `state`, `done` (at most five), `waiting_on`, `updated` in agent.json, for https://send.sgit.ai/admin/agents/ (how: ../send/agents/README.md).

## Recycle
Not planned: compact, do not recycle. If it comes to it, the successor is started by cl-1.send.conductor@dinis.

## Key headings
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.llm@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.llm.json and moves its own to site/keys/retired/cl-1.send.llm-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
