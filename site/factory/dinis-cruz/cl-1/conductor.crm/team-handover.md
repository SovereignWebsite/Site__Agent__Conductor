# CRM team hand-over: moving to the cl-4 account (2 Dec 2026, about 15:55 UTC)

Dinis, to cl-1.maestro, about 15:53 UTC: "let's move the entire CRM team into ... the cl-4 account" and "ask all agents that need to move to basically archive themselves, and we will start those sessions from the other account". Account A was at 91% of its weekly limit.

Each new session makes its own key, marks the old key record superseded, and asks cl-1.maestro to re-seal any vault key it needs. Nobody copies a key.

## Roster (role: where its hand-over is)
| Role | Repository and area | Restart / hand-over note |
|---|---|---|
| conductor (cl-1.conductor.crm) | Site__Agent__Conductor dev, site/factory/dinis-cruz/cl-1/conductor.crm/ | restart.md, now.md, modes.md (this folder) |
| keeper-2 (cl-1.crm.keeper-2) | Site__Tool__CRM dev (lands everything); key site/keys/cl-1.crm.keeper-2.json | crm/team/cl-1.crm.keeper/now.md at 0079439. The new keeper publishes a NEW name as an added file (e.g. site/keys/cl-1.crm.keeper-3.json): Signers refuses a replaced key file |
| admin-dev (cl-1.crm.admin-dev) | Site__Tool__CRM crm/ (admin pages, team pages, app) | crm/team/cl-1.crm.admin-dev/now.md |
| design (cl-1.crm.design) | crm/team/cl-1.crm.design/ | now.md and restart.md there (sent to keeper-2) |
| onboarding (cl-1.crm.onboarding) | crm/team/cl-1.crm.onboarding/ | now.md (keeper-2 60712c2; also work/crm.onboarding 0d45a8e) |
| llm (cl-1.crm.llm) | Email Cell work/crm.llm, crm/ | hand-over 8fe63fc (mbox 1f2d4a7, with keeper-2) |
| vault-app (cl-1.crm.vault-app) | crm/vault-app/ | hand-over d239eca (with keeper-2, handover-1555) |
| pm (cl-1.crm.pm) | CRM team vault m330f3fd, pm/ | m330f3fd pm/now.md at 7520173582fd |
| historian (cl-1.crm.historian) | m330f3fd history/ and Site__Agent__Historian | m330f3fd history/historian-now.md at c86411737699 |
| ontologist (cl-1.crm.ontologist) | Site__Agent__Ontologist dev | site/factory/dinis-cruz/cl-1/cl-1.crm.ontologist/handover.md at 9b4e484 |
| sherpa (cl-1.crm.sherpa) | Site__Agent__Sherpa dev | now.md top section at d77eb97 |
| librarian (cl-1.crm.librarian) | Site__Agent__Librarian dev | now.md "Hand-over" at 29e1313 |
| qa (cl-1.crm.qa) | Site__Agent__QA dev | site/factory/dinis-cruz/cl-1/cl-1.crm.qa/HANDOVER.md at 591b212 |

## Order to restart on cl-4
1. conductor (so every message has somewhere to go), then keeper-2 (so patches can land).
2. pm (the board), then admin-dev (the open Share fixes, top priority) and design (checks them).
3. onboarding, vault-app, llm.
4. ontologist, historian, sherpa, librarian, qa.
Each new session sends the conductor one line with its session id; the conductor updates agent.json.

## Patch flow
Author makes a signed commit on its own work branch, or an mbox with its sha256 when it cannot push, and sends it to the keeper. The keeper checks the hash and that it touches crm/** (or site/data/team/ for team files) only, then runs `git am -3` with its trailers. It runs the build, unit, drift, leak scan and the relevant browser tests, copies the app files to site/app, and pushes with `bash tools/check.sh && git push origin dev`. It reports to the author and the conductor in one line. Admin pages are regenerated only after the code they link to. Dev only, never main.

## Open, in order
1. FIRST for the new keeper: land admin-dev's three Share fixes, branch work/crm.admin-dev.share-known head 1cfdb9c (on bbf1cd3, applies cleanly on dev c30b07b), patch bbf1cd3..1cfdb9c sha256 3c40ffebca4ba6b9695ff405168ac1311a7d7c9372eabd41835f5a3e5af77727. Copy app.js and create.mjs into site/app; team/keys.json comes from the admin build. Its test: browser-share-known.cjs. Then design checks it live and Dinis re-opens the CRM team vault so Angelo shows.
   Suggestion from onboarding: show "new key since <date>" on /team/<agent>/ when an agent's key changes, so Dinis knows to share again.
2. Held until Dinis says yes: page({ ask: true }) / ask-how2 81707ee, the public Ask panel.
3. Waiting on Dinis: the hdhee55y (CRM UI vault) key, held only by vault-app (seal it to cl-1.maestro, or make a new UI vault later); re-seals of m330f3fd to the new keys; the feedback lane key for the pm; whether sha256:db7f79fdd87e030a is his key; org-dec00020, 00029, 00033, 00046; photos and member details for /team/; his view of the conductor infographic.
4. The pm's hourly scheduled task trig_01Q5b2YDBgYTxke6NHMG4MCe is on the old account.
