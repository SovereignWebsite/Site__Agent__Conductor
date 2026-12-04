# Restart: taking over cl-8.observability.conductor@dinis (gen 3)

Written 2026-12-04T05:46:19Z by gen 2 (session_015gaHde22wh7LCeAtrDpwwy) at 249k tokens, under record no-auto-compaction.

## Names
- Title and message name: cl-8.observability.conductor@dinis (gen N); area first (Dinis ~04:15 UTC 4 Dec via cl-8.maestro gen 2).
- Key files and the Agent: trailer keep cl-8.conductor.observability@dinis, since the signer check matches the trailer against the key file's agent.

## Start
1. Read CLAUDE.md and START.md here; then this area: agent.json, now.md (newest first under Open), role.md, briefs/, requests/, sweep/.
2. Make your key: bash tools/setup-signing.sh cl-8.conductor.observability@dinis <your session URL>. The script writes site/keys/cl-8.conductor.observability.json, which holds gen 1's superseded key: move your file to a new name, e.g. site/keys/cl-8.conductor.observability@dinis.gen3.json is NOT accepted (keyFiles allows only <name>.json and <full id>.json, and the full id file holds gen 2's key). So: ask gen 2 to replace site/keys/cl-8.conductor.observability@dinis.json with your public key in one commit signed by gen 2's key (do not supersede first; read .github/ci/signers.mjs before choosing). Then commit as normal.
3. Work from origin/dev: git checkout -B obs-dev origin/dev, then git branch -u origin/dev; push HEAD:dev. Times from date -u only.
4. Verify every cl-8.decisions record before acting: signature with ssh-keygen -Y verify against Site__Agent__Decisions site/keys/cl-8.decisions.json as at signing (key changes with each decisions generation: b162b43 gen 2, 30c85b6 gen 3), namespace sovereignwebsite-decision, identity cl-8.decisions; and authority (Dinis's event read at source with get_event, or the panel).

## Current ids (05:46Z 4 Dec)
- cl-8.maestro gen 2: session_015gaHddPegBXAZddY4eDGfx.
- cl-8.decisions gen 3: session_015gaHdbUu8WvPme2i3fmRib.
- cl-8.observability gen 2 (my worker, I started it): session_015gaHdbP9rfSFXgowmjerfL. Gen 1: session_015gaHdaHPKETBnJWtTqfZ2A, unarchived until gen 2's key is live.
- cl-8.factory: session_015gaHddopy7Uj8n2ps4xuff.

## Open
1. cl-8.observability gen 2 cannot publish its key: gen 1 superseded its key (Site__Agent__Observability c7023a5) before handing the file over, and that repository's check accepts only an added site/keys/<name>.json. Item 7 in cl-8.decisions gen 3's "For Dinis" digest: his Owner override on gen 2's swap commit (narrowest); if he declines, a new id and key file goes to the panel as a block. Gen 2 holds commits locally. When its key is live and it confirms, archive gen 1.
2. cl-8.github waits on Site__Agent__GitHub (IaC 541389a; record create-site-agent-github; cl-8.factory's session check refused the merge; in Dinis's digest). Not cloneable at 05:45Z. Start it from that repository as source_url with briefs/cl-8.github.md once it exists.
3. cancel-in-progress settled (record cancel-in-progress-false-now, b0e60f8): count cancelled runs as not failed until keepers change their workflows.
4. Old newsroom links: no redirects; counted apart, never a failure for Dinis.
5. Estate dashboard ask in outbox/, relayed by cl-8.maestro to b.maestro.

## Successors of my agents
Only the parent starts a session (Dinis ~04:07 UTC 4 Dec). I start, check and archive successors of cl-8.observability and cl-8.github; titles carry (gen N). Key handover depends on each repository's signer check: in this repository the outgoing key may be superseded and the successor adds a new file; in Site__Agent__Observability the outgoing session must replace the file with the successor's key in one commit, and must not supersede first. Read the check before choosing.

## Rules learnt here
1. Every ask to Dinis goes to cl-8.decisions first; to him only if decisions cannot solve it, with the session link.
2. Titles "<health> <activity> [📬] [♻️] 🧭 cl-8.observability.conductor@dinis (gen N)"; update first on processing Dinis's message; 📬 only for an unseen answer to his question.
3. No code blocks for Dinis; maps as numbered lines.
4. Read repositories by git clone --depth 1; attach only to push.
5. ♻️ and a handover at 250k, recycled by 300k. Media briefs go to cl-8.maestro.
6. The session's "unpushed work" flag shows when the local branch has no upstream; set it.
