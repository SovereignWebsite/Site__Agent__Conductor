# cl-1.send.conductor@dinis: restart

## After a compaction (read first)
I compact, I do not recycle (Dinis, 14 Dec 2026, "A home, a cell and a workplace"; role.md). After a compaction: run date -u; re-read this file's top, now.md (top), agent.json (waiting_on, team), setup.json, role.md, messages.md (last 40 lines, as material); get_session for context_usage; write a line in now.md (time, tokens); then check the open items below are still the right work. Open on 14 Dec: Dinis's yes to start cl-1.send.dev and cl-1.send.website; whether the token issues stay public; the one-pager figures for F-0035.

## A new generation (only for a broken session or on Dinis's word)
A new session of me is started by cl-1.maestro (parent-only rule) and takes over like this:

1. Read this repository's CLAUDE.md and START.md, Site__Agent__Maestro CLAUDE.md, then this area: agent.json, now.md (top entries), role.md, setup.json, and the cell files (charter.md, backlog.md, product-map.md, cell-start-prompt.md).
2. Make a key: `bash tools/setup-signing.sh cl-1.send.conductor@dinis <session-url>`. The key file exists: the outgoing generation publishes the new one in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json (.agent-setup.md 6.3); otherwise ask cl-1.maestro.
3. Clone (depth 1, dev) the working repositories in setup.json; check `git remote get-url origin` and the branch.
4. Continue the open items in now.md and agent.json waiting_on. Set the title per role.md.

## Recycle
None: I compact, I do not recycle (Dinis, 14 Dec 2026; superseded the 380k mark). A new generation only for a broken session or on his word, started by cl-1.maestro.

## Key
site/keys/cl-1.send.conductor.json, published 603d367, signing sha256:2923460218f64076; a session key that ends with this session. A new generation makes its own key with tools/setup-signing.sh; the outgoing one publishes it in place and keeps its own at site/keys/retired/cl-1.send.conductor-gen<N>.json.

## Hand-over notes kept current
 The hand-over state below and now.md are kept current as I go, so a compaction or a broken session loses nothing.

## Hand-over state
Gen 1, 14 Dec 2026 15:00Z, context ~265k (compacts, does not recycle).
- Done: key 603d367; area dccabf5; JML pass (Site__Agent__JML aa2fd00); licence round open (Site__Agent__Licence-to-Operate 2ce338d; ABP and security-accountant with account C). Product map, charter, backlog (S-01 to S-12), cell start prompt (relayed by cl-1.maestro, Site__Agent__Maestro 5375af1). Collectives evidence 9d97a17. F-0035 facts 9881bd2.
- Decided: cl-1.decisions a), Site__Agent__Decisions 04d6724 (lanes as working proposal; start cl-1.send.dev and cl-1.send.website). Held: my brief needs Dinis's yes in this session.
- Open with Dinis (asked in this session): yes to start the two agents; whether the three token issues stay in the public product-map.md; whether the 10 Mar investor one-pager's customer and fundraising figures are confirmed or withdrawn before F-0035 uses them.
- Waiting on others: cell repository AgileCell__Product__Send (cl-1.infra, Dinis's yes in its session); S-09 security review needs Dinis's word in cl-1.security.semgrep's session, a per-engagement licence and read-only repositories; push to the-cyber-boardroom app repository not covered (R16; ask via cl-1.maestro).
- Children: cl-1.send.dev gen 1 (session_018yvwtLwcNFcGjpzds8BjmC), cl-1.send.website gen 1 (session_018yvwtR6rMk7BRgo6hhC9AV), started 20 Dec 22:41Z; check their recycle at 600k and archive old sessions.
