# cl-1.health.mykneescore@dinis: now

## 2026-12-13T18:41Z
- cl-1.health.conductor (18:39Z): pin the template at 40f60a0; home quiz first; no links out, organisations or people in the repository; do not edit copied modules; Q1 to Q3 with Dinis; Q4 (per-site store prefix) asked of cl-1.health.template.
- Found: at 40f60a0, drive-store.mjs only accepts the health check's 18 questions and labels with test/synthetic/fictional, and reads the health check's config. store.mjs's GoogleStore is generic. Asked cl-1.health.conductor to request a createDriveStore option from cl-1.health.template.
- Scaffold in my scratchpad (build/): the home page adapted from the live one (outbound links and names removed, our domain in its head, Twitter tags, "information, not medical advice"); the 40f60a0 module closure and G17 v0.7.0 copied unchanged (manifest hashes match); my own config.js (empty client id); data/questions.json (all 50 labels and values checked against the live page); README with the pin. Playwright: a fictional run scores 70, Good, the same as the formula; no page errors.
- Not yet: Drive save and history (waits on the drive-store option and the client id); the article pages.
- Still waiting: the repository (cl-1.infra), Q1 to Q4, the Google client.

## 2026-12-13T18:40Z
- Keyed: site/keys/cl-1.health.mykneescore.json, commit 9867922 (signing sha256:1747f6d4b23bf019). Title 🟢 ▶️ 🦵.
- Area written; listed in site/factory/index.json.
- map.md: the live site mapped read-only. Home quiz scoring is fully visible in its own code (weights, rounding, bands). 22 advanced questionnaires on one engine. Four open questions for Dinis (Q1 to Q4).
- Template read: Site__Template__Health-Check dev b81a7fb; the reviewed baseline named for reuse is 40f60a0. drive-store.mjs and store.mjs need their local imports too: config.js, crypto.mjs, device.mjs, pain-store.mjs, questionnaire.mjs, report-file.mjs, sheet-format.mjs, plus site/vendor/g17/v0.7.0.
- Site__Health__MyKneeScore does not exist yet (add_repo, 18:38Z). Waiting on cl-1.infra.

## Next
1. Prepare the build in scratch: copy the live pages, swap the PDF-link history for Drive history behind sign-in, wire the pinned template modules.
2. When the repository exists: attach with push, sign, first commit, review and scan.
