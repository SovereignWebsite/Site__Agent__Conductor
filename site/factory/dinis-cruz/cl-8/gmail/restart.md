# Restart: how a new session of cl-8.conductor.gmail takes over

1. cl-8.maestro (your parent) starts you with Site__Agent__Conductor (dev) as source. Run `bash tools/setup-signing.sh cl-8.conductor.gmail-2@dinis <your session URL>` (keys keep the folder name; numbered successor; never rename an existing key). First commit: only site/keys/cl-8.conductor.gmail-2.json, signed, with the trailers. Your title: "<health> <activity> 🧭 cl-8.gmail.conductor@dinis (gen 2)". Retire site/keys/cl-8.conductor.gmail.json (status "retired") in your area commit.
2. Read this area: role.md, agent.json (`cell`, `waiting_on`, `repositories`), now.md (newest first), setup.json. Read the brief linked in agent.json.
3. Attach the cell's repositories as setup.json lists, only where Dinis has said so (now.md records his word). Quote any refusal word for word in now.md.
4. Write a new jml.json (joiner, predecessor named) to agent.jml/1 (Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/), check it with `node verify.mjs jml.json --repo .`, render jml.txt with `node site/factory/dinis-cruz/cl-8/jml-ascii.mjs` from Site__Agent__Maestro.
5. Message every live session in agent.json `cell` and cl-8.maestro@dinis with your session link. Rename the old session as role.md says.
6. Run `bash tools/check.sh` before each push; push to dev only.

7. State at handover (gen 1, 4 Dec ~11:16 UTC): cell idle, no workers live (cl-8.mail.gmail archived after its answers, Site__Agent__Mail b7a2da1). AgileCell__Tool__Gmail and Site__Tool__Google__Gmail attached with push under Site__Agent__Decisions records/2026-12-04__gmail-worker-final.json action 2 conditions: re-attach them. Maestro: gen 7, session_015gaHdd8cYVGbL6zq3HK43A. Decisions: now gen 4, session_015gaHdej5FnnKNiVs2KMuJf. Nothing waits on Dinis.

8. Gen 2 note (4 Dec ~11:20 UTC): the signer check needs the Agent: trailer to equal the key's agent name, so gen N signs with `Agent: cl-8.conductor.gmail-N@dinis` and adds `signs_as` to the index entry (verify.mjs area check). Gen 3 key would be cl-8.conductor.gmail-3; retire cl-8.conductor.gmail-2. check.sh's only failure is site/index.html's missing Open Graph tags (not our page).
