# Restart: taking over cl-8.conductor.observability@dinis

Written 2026-12-04T03:05:47Z by session_015gaHdaTBfP1hCsVzgMLbdX at 329k tokens, to recycle before auto-compaction (record no-auto-compaction).

## Start
1. Read CLAUDE.md and START.md in Site__Agent__Conductor; then this area: agent.json (cell, decisions, waiting_on), now.md (open items and Dinis's questions), role.md, briefs/, requests/, sweep/.
2. Make your own key: `bash tools/setup-signing.sh cl-8.conductor.observability@dinis <your-session-url>`. First commit only your key file (a new session key; mark the old one superseded later).
3. Work from origin/dev: `git checkout -B obs-dev origin/dev` (the clone's local dev can hold others' unpushed commits); push `HEAD:dev`. Times from `date -u` only.
4. cl-8.decisions is session_015gaHdbzyeJ1J3BfM2un89t since about 03:05Z, with a new key from Site__Agent__Decisions b162b43 (older records verify against the key before it). Verify every cl-8.decisions record before acting: `ssh-keygen -Y verify -f <file with "cl-8.decisions <ssh key from Site__Agent__Decisions site/keys/cl-8.decisions.json>"> -I cl-8.decisions -n sovereignwebsite-decision -s <record>.sig < <record>`, and check its authority (Dinis's event read at source, or the panel).

Session 2 (session_015gaHde22wh7LCeAtrDpwwy) took over at 03:07Z; its key is site/keys/cl-8.conductor.observability@dinis.json (88e53fc). A session 3 uses a new full-id or short-name file only after this one is marked superseded, since the signer check refuses a key-only commit while a live key exists.

## State at hand-over
1. Cell (cells/ part of AgileCell__Observability__Estate, record github-agent):
   - cl-8.observability@dinis, session reporter, running: session_015gaHdaHPKETBnJWtTqfZ2A, home Site__Agent__Observability. Brief briefs/cl-8.observability.md. Building context alerts (record no-auto-compaction).
   - cl-8.github@dinis, approved, not started: waits on Site__Agent__GitHub (IaC 541389a; record create-site-agent-github 6c41ed3; cl-8.factory session_015gaHddopy7Uj8n2ps4xuff merges it; if its check refuses, Dinis's line there, via cl-8.decisions first). Start it from that repository as source_url with briefs/cl-8.github.md once it exists.
2. Collector: records actions-collector-2 (one per account, SovereignWebsite first, conditions in briefs/cl-8.github.md). cl-8.security reviews the workflow before its first run.
3. Old newsroom links: no redirects (record no-newsroom-redirects); counted apart, never a failure for Dinis. Baseline sweep/README.md.
4. cancel-in-progress on 16 Pages workflows: with Dinis via cl-8.decisions questions.json.
5. Estate dashboard: ask in outbox/; cl-8.maestro relayed to b.maestro (Site__Agent__Maestro d548299).

## Rules learnt here
1. Every ask to Dinis goes to cl-8.decisions first; to him only if decisions cannot solve it, with the session link.
2. Titles "<health> <activity> [📬] 🧭 cl-8.conductor.observability@dinis"; update first on processing Dinis's message; 📬 only for an unseen answer to his question.
3. No code blocks for Dinis; maps as numbered lines.
4. Read repositories by git clone --depth 1; attach only to push. This session cannot read Actions results (403); the collector will.
5. Recycle before 300k tokens.

## Successors of my agents
Only the parent starts a session (Dinis ~04:07 UTC 4 Dec, relayed by cl-8.maestro gen 2). I start, check and archive the successors of cl-8.observability (Site__Agent__Observability as source_url, its restart.md as the prompt's first read) and of cl-8.github; titles carry "(gen N)". Each successor: its own key, then told to archive the predecessor. Key handover depends on the repository's signer check: here (Site__Agent__Conductor) the outgoing key is marked superseded first and the successor adds a full-id file; in Site__Agent__Observability (and others whose check accepts only an added site/keys/<name>.json) the outgoing session replaces the file with the successor's key in one commit signed by its own key, and must NOT supersede first (that blocked cl-8.observability gen 2 on 4 Dec). Read the check before choosing.

Name in titles and messages: cl-8.observability.conductor@dinis (area first, Dinis ~04:15 UTC 4 Dec); folder paths and key files keep the old name.
