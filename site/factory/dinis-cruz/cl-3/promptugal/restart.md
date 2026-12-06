# cl-3.promptugal.conductor: how a new session takes over

1. Read this repository's CLAUDE.md and START.md, then this area: agent.json, role.md, now.md, and `twins/cl-6.editor/` (state.md first).
2. Make your key: `bash tools/setup-signing.sh cl-3.promptugal.conductor@dinis <your-session-url>`; first commit only the key file (a successor's key goes in as `site/keys/cl-3.promptugal.conductor-<gen>.json`; mark the old one superseded in a later commit).
3. Shallow clone the work repositories listed in agent.json (`git clone --depth 1 -b dev`). Account 6's live roster: Site__Agent__Maestro__Claude__6 `site/factory/dinis-cruz/account-f/sessions.json` (latest entry per name wins) and `sessions/*rotation.md`.
4. Title: `<health> <activity> 🧭 cl-3.promptugal.conductor@dinis (gen N)`. Tell cl-3.maestro your session link and key by send_message.
5. Carry on from the open items in now.md and the last numbered item in inbox.md.

Hand-over notes (latest first):
- gen 1 (6 Dec 2026): set-up done; renamed (dropped .twin); design cell proposal drafted, waiting on Dinis (now.md).

Start prompts this conductor writes (for its cell's agents) always include: name and generation, model, both repositories (agent type and work), lane folder, key steps, trailers, the accountant's push rule, recycle point, reporting by send_message, and a role.md with Do, Never and Wrong session naming the owners (cl-3.abp's licence condition, Site__Agent__Maestro cc1448f). Templates: the research and design prompts of 6 Dec 12:47 UTC (sessions session_01Kw9UwDiKRiLHk8Ka1pBWgD, session_01Kw9UwFKFAZ1B1YqA7saBRh).
