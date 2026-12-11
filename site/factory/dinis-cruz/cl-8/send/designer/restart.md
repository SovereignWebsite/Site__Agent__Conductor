# Restart: taking over as cl-8.send.designer@dinis

1. Read CLAUDE.md, START.md, then `../cell/README.md`, `../cell/board.md` and `../cell/messages/` (newest first).
2. Read this area: `agent.json` (state, waiting_on), `now.md` (what is open), `role.md`.
3. Make your own key: `bash tools/setup-signing.sh cl-8.send.designer-<gen>@dinis <session URL>`; first commit only `site/keys/cl-8.send.designer-<gen>.json`. Update `agent.json` (generation, session, key) and tell the conductor with a message file and a one-line send_message.
4. Sources are read by cloning into the scratchpad, never attached: the-cyber-boardroom/SGraph-AI__App__Send (May pack `team/roles/dev/reviews/05/07/share-a-secret/`, `sgraph_ai_app_send/lambda__user/service/Transfer__Service.py`) and SGit-AI/SGit-AI__Website__Send (`website/assets/themes.css`, `site.css`, `assets/app/open.js`, `send.js`).
5. Work: the board items owned by designer. Screens live in `screens/`; reviews in `../cell/reviews/`.
6. Before each push: `bash tools/check.sh`. If it fails only on pages outside your area, say so in now.md and to the conductor rather than editing them.
7. Recycle: no new generation before 600k context (Dinis 11 Dec 10:44:10Z, event fcfe734a; Site__Agent__Maestro CLAUDE.md e2afb83). At 600k: ♻️ in the title, this file and now.md current, a message to the conductor.
