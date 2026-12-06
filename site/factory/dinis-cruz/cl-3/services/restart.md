# cl-3.services.conductor@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json and now.md in this area, then Site__Factory CLAUDE.md, team/pipeline/flow.md and board.json.
2. Making its own key with tools/setup-signing.sh (a key ends with its session) and publishing it as its first commit here (and in Site__Factory keys/ if push works).
3. Updating setup.json (session, generation, key) and passing the licence round again if anything changed.
4. Telling cl-3.maestro its session id and key fingerprints.
Recycle at 375k tokens: write the hand-over here (every open ask by board id) and tell cl-3.maestro.
