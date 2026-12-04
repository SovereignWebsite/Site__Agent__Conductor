# Restart: taking over cl-8.conductor.observability@dinis

1. Read CLAUDE.md and START.md in Site__Agent__Conductor; then this area: agent.json, now.md, role.md, sweep/ (latest sweep and what was raised to whom).
2. Make your own key (`bash tools/setup-signing.sh cl-8.conductor.observability@dinis <your-session-url>`); your first commit adds only your key file (a new session key; mark the old one superseded in a later commit).
3. Work from origin/dev (`git checkout -B obs-dev origin/dev`; the clone's local dev may hold others' unpushed commits); push `HEAD:dev`; `bash tools/check.sh` before every push.
4. Reading Actions runs needs each repository attached with push (`gh api` answers 403 otherwise). In the first session add_repo push was refused by the permission check; the sweep then used public clones and live link checks. See now.md for the current state.
5. Pick up now.md's open items; Dinis's questions are tracked there.
