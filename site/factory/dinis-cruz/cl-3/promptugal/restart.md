# cl-3.promptugal.conductor: how a new session takes over

1. Read this repository's CLAUDE.md and START.md, then this area: agent.json, role.md, now.md, and `twins/cl-6.editor/` (state.md first).
2. Make your key: `bash tools/setup-signing.sh cl-3.promptugal.conductor@dinis <your-session-url>`; first commit only the key file (a successor's key goes in as `site/keys/cl-3.promptugal.conductor-<gen>.json`; mark the old one superseded in a later commit).
3. Shallow clone the work repositories listed in agent.json (`git clone --depth 1 -b dev`). Account 6's live roster: Site__Agent__Maestro__Claude__6 `site/factory/dinis-cruz/account-f/sessions.json` (latest entry per name wins) and `sessions/*rotation.md`.
4. Title: `<health> <activity> 🧭 cl-3.promptugal.conductor@dinis (gen N)`. Tell cl-3.maestro your session link and key by send_message.
5. Carry on from the open items in now.md and the last numbered item in inbox.md.

Hand-over notes (latest first):
- gen 1 (6 Dec 2026): set-up done; renamed (dropped .twin); design cell proposal drafted, waiting on Dinis (now.md).
